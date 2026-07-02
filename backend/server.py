from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr, field_validator
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Emergent Email (managed Resend)
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "TRUVYNEX PRIVATE LIMITED")
LEAD_EMAIL = os.environ.get("LEAD_NOTIFICATION_EMAIL", "truvynex@gmail.com")
WHATSAPP_NUMBER = os.environ.get("WHATSAPP_NUMBER", "919977770033")
META_PIXEL_ID = os.environ.get("META_PIXEL_ID", "YOUR_PIXEL_ID")
META_CONVERSION_API_TOKEN = os.environ.get("META_CONVERSION_API_TOKEN", "YOUR_CAPI_TOKEN")

app = FastAPI(title="TRUVYNEX Landing API")
api_router = APIRouter(prefix="/api")


# ------------------ Models ------------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class LeadCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    phone: str = Field(..., min_length=6, max_length=25)
    email: Optional[EmailStr] = None
    city: str = Field(..., min_length=2, max_length=120)
    address: Optional[str] = Field(default="", max_length=500)
    profession: Optional[str] = Field(default="", max_length=120)
    occupation: Optional[str] = Field(default="", max_length=60)
    company: Optional[str] = Field(default="", max_length=200)
    investment: str = Field(..., min_length=1, max_length=50)
    planning: Optional[str] = Field(default="", max_length=60)
    interest: Optional[str] = Field(default="", max_length=120)
    message: Optional[str] = Field(default="", max_length=2000)
    agreement: bool = True
    source: Optional[str] = Field(default="landing")

    @field_validator("email", mode="before")
    @classmethod
    def _empty_email_to_none(cls, v):
        if v is None:
            return None
        if isinstance(v, str) and v.strip() == "":
            return None
        return v


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    city: str
    address: str = ""
    profession: str = ""
    occupation: str = ""
    company: str = ""
    investment: str
    planning: str = ""
    interest: str = ""
    message: str = ""
    agreement: bool = True
    source: str = "landing"
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ------------------ Email helper ------------------
def _build_lead_email_html(lead: Lead) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background:#F8F9FA; padding:24px;">
      <tr><td align="center">
        <table width="640" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,0.06);">
          <tr><td style="background:#0A192F; padding:24px; color:#fff; text-align:center;">
            <div style="font-size:12px; letter-spacing:3px; color:#D4AF37; text-transform:uppercase;">Strategic Partner Enquiry</div>
            <div style="font-size:22px; margin-top:6px;">TRUVYNEX PRIVATE LIMITED</div>
          </td></tr>
          <tr><td style="padding:28px; color:#111827;">
            <p style="margin:0 0 16px 0; font-size:15px; color:#4B5563;">A new strategic partner enquiry has been received.</p>
            <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; font-size:14px;">
              <tr><td style="width:38%; color:#6B7280;">Name</td><td style="color:#111827; font-weight:600;">{lead.name}</td></tr>
              <tr><td style="color:#6B7280;">Mobile</td><td style="color:#111827; font-weight:600;">{lead.phone}</td></tr>
              <tr><td style="color:#6B7280;">Email</td><td style="color:#111827; font-weight:600;">{lead.email or '—'}</td></tr>
              <tr><td style="color:#6B7280;">City</td><td style="color:#111827; font-weight:600;">{lead.city}</td></tr>
              <tr><td style="color:#6B7280;">Address</td><td style="color:#111827;">{lead.address or '—'}</td></tr>
              <tr><td style="color:#6B7280;">Occupation</td><td style="color:#111827;">{lead.occupation or lead.profession or '—'}</td></tr>
              <tr><td style="color:#6B7280;">Company</td><td style="color:#111827;">{lead.company or '—'}</td></tr>
              <tr><td style="color:#6B7280;">Investment</td><td style="color:#D4AF37; font-weight:700;">{lead.investment}</td></tr>
              <tr><td style="color:#6B7280;">Planning</td><td style="color:#111827;">{lead.planning or '—'}</td></tr>
              <tr><td style="color:#6B7280;">Interested In</td><td style="color:#111827; font-weight:600;">{lead.interest or '—'}</td></tr>
              <tr><td style="color:#6B7280;">Source</td><td style="color:#111827;">{lead.source}</td></tr>
              <tr><td style="color:#6B7280; vertical-align:top;">Message</td><td style="color:#111827;">{lead.message or '—'}</td></tr>
              <tr><td style="color:#6B7280;">Received</td><td style="color:#111827;">{lead.created_at.strftime('%d %b %Y, %H:%M UTC')}</td></tr>
            </table>
          </td></tr>
          <tr><td style="padding:16px; background:#F8F9FA; text-align:center; font-size:12px; color:#6B7280;">
            TRUVYNEX PRIVATE LIMITED · Khargone, MP · CIN U86900MP2025PTC079176
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


async def _send_lead_email(lead: Lead) -> bool:
    if not EMAIL_KEY:
        logging.warning("EMERGENT_EMAIL_KEY not set - skipping email notification")
        return False
    payload = {
        "to": [LEAD_EMAIL],
        "subject": f"New Strategic Partner Enquiry — {lead.name} ({lead.investment})",
        "html": _build_lead_email_html(lead),
        "from_name": EMAIL_FROM_NAME,
    }
    if lead.email:
        payload["contact_email"] = lead.email
    try:
        async with httpx.AsyncClient(timeout=30) as client_http:
            resp = await client_http.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return True
    except httpx.HTTPStatusError as e:
        logging.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        return False
    except Exception as e:
        logging.error(f"Email send error: {e}")
        return False


async def _send_meta_capi_lead(lead: Lead) -> bool:
    """Send a server-side Meta Conversion API 'Lead' event. Requires
    META_PIXEL_ID + META_CONVERSION_API_TOKEN. Silently no-ops if either
    is still the placeholder value."""
    if not META_PIXEL_ID or META_PIXEL_ID == "YOUR_PIXEL_ID":
        return False
    if not META_CONVERSION_API_TOKEN or META_CONVERSION_API_TOKEN == "YOUR_CAPI_TOKEN":
        return False
    import hashlib
    def _sha(v: str) -> str:
        return hashlib.sha256(v.strip().lower().encode()).hexdigest()
    payload = {
        "data": [{
            "event_name": "Lead",
            "event_time": int(lead.created_at.timestamp()),
            "action_source": "website",
            "event_source_url": "https://truvynex.com/",
            "user_data": {
                "ph": [_sha(lead.phone)] if lead.phone else [],
                "em": [_sha(lead.email)] if lead.email else [],
                "ct": [_sha(lead.city)] if lead.city else [],
                "country": [_sha("in")],
            },
            "custom_data": {
                "content_name": "Strategic Partner Enquiry",
                "value": 1,
                "currency": "INR",
                "investment": lead.investment,
                "interest": lead.interest,
                "occupation": lead.occupation or lead.profession,
            },
        }],
    }
    try:
        async with httpx.AsyncClient(timeout=15) as c:
            r = await c.post(
                f"https://graph.facebook.com/v20.0/{META_PIXEL_ID}/events",
                params={"access_token": META_CONVERSION_API_TOKEN},
                json=payload,
            )
        r.raise_for_status()
        return True
    except Exception as e:
        logging.error(f"Meta CAPI send error: {e}")
        return False


def _build_whatsapp_url(lead: Lead) -> str:
    from urllib.parse import quote
    text = (
        "*NEW STRATEGIC PARTNER ENQUIRY*\n\n"
        f"Name:\n{lead.name}\n\n"
        f"Mobile:\n{lead.phone}\n\n"
        f"Email:\n{lead.email or '—'}\n\n"
        f"City:\n{lead.city}\n\n"
        f"Address:\n{lead.address or '—'}\n\n"
        f"Occupation:\n{lead.occupation or lead.profession or '—'}\n\n"
        f"Company:\n{lead.company or '—'}\n\n"
        f"Investment:\n{lead.investment}\n\n"
        f"Planning:\n{lead.planning or '—'}\n\n"
        f"Interested In:\n{lead.interest or '—'}\n\n"
        f"Message:\n{lead.message or '—'}\n\n"
        "Submitted From:\nOfficial TRUVYNEX Website"
    )
    return f"https://wa.me/{WHATSAPP_NUMBER}?text={quote(text)}"


# ------------------ Routes ------------------
@api_router.get("/")
async def root():
    return {"message": "TRUVYNEX API", "status": "ok"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check.get('timestamp'), str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/leads")
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)

    sent = await _send_lead_email(lead)
    if sent:
        await db.leads.update_one({"id": lead.id}, {"$set": {"email_sent": True}})
        lead.email_sent = True

    # Fire Meta Conversion API (server-side) — non-blocking on failure
    try:
        await _send_meta_capi_lead(lead)
    except Exception:
        pass

    return {
        "status": "success",
        "id": lead.id,
        "email_sent": lead.email_sent,
        "whatsapp_url": _build_whatsapp_url(lead),
        "message": "Thanks! Our partnership team will reach out within 24 hours.",
    }


@api_router.get("/leads")
async def list_leads(limit: int = 100):
    leads = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return {"count": len(leads), "leads": leads}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
