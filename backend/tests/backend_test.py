"""TRUVYNEX Backend API Tests - Iteration 3 (Leads w/ occupation + WhatsApp URL)"""
import os
import pytest
import requests
from urllib.parse import unquote

BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ------------ Health ------------
class TestHealth:
    def test_root(self, api_client):
        r = api_client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("message") == "TRUVYNEX API"
        assert data.get("status") == "ok"


# ------------ Leads (Iteration 3) ------------
class TestLeads:
    def test_create_lead_full_payload_with_occupation(self, api_client):
        payload = {
            "name": "TEST_Iter3 Full Lead",
            "phone": "9876543210",
            "email": "test.iter3@example.com",
            "city": "Indore",
            "address": "12 MG Road, Indore MP",
            "occupation": "Doctor",
            "company": "TEST Clinic",
            "investment": "\u20b97 Lakhs",
            "planning": "Within 30 Days",
            "interest": "General Enquiry",
            "message": "Iter3 test message",
            "agreement": True,
            "source": "iter3-test",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "success"
        assert isinstance(data["id"], str) and len(data["id"]) >= 8
        assert "whatsapp_url" in data
        assert data["whatsapp_url"].startswith("https://wa.me/919977770033?text=")
        decoded = unquote(data["whatsapp_url"])
        assert "NEW STRATEGIC PARTNER ENQUIRY" in decoded
        assert "Doctor" in decoded  # occupation label
        assert "Occupation" in decoded
        pytest.iter3_lead_id = data["id"]

    def test_create_lead_required_only_default_agreement(self, api_client):
        # Only required fields - name, phone, city, investment. agreement defaults True.
        payload = {
            "name": "TEST_Iter3 ReqOnly",
            "phone": "9123456780",
            "city": "Khargone",
            "investment": "\u20b93 Lakhs",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "success"
        assert data["whatsapp_url"].startswith("https://wa.me/919977770033?text=")

    def test_create_lead_missing_name_returns_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"phone": "9999999999", "city": "Bhopal", "investment": "\u20b95 Lakhs"})
        assert r.status_code == 422

    def test_create_lead_missing_phone_returns_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"name": "TEST_NoPhone", "city": "Bhopal", "investment": "\u20b95 Lakhs"})
        assert r.status_code == 422

    def test_create_lead_missing_city_returns_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"name": "TEST_NoCity", "phone": "9999999999", "investment": "\u20b95 Lakhs"})
        assert r.status_code == 422

    def test_create_lead_missing_investment_returns_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"name": "TEST_NoInv", "phone": "9999999999", "city": "Bhopal"})
        assert r.status_code == 422

    def test_list_leads_contains_new_lead_with_occupation(self, api_client):
        r = api_client.get(f"{API}/leads")
        assert r.status_code == 200
        data = r.json()
        assert "leads" in data and isinstance(data["leads"], list)
        assert data["count"] >= 2
        test_lead = next((l for l in data["leads"] if l.get("name") == "TEST_Iter3 Full Lead"), None)
        assert test_lead is not None, "Iter3 full lead not persisted"
        assert "occupation" in test_lead
        assert test_lead["occupation"] == "Doctor"
        assert test_lead["planning"] == "Within 30 Days"
        assert test_lead["interest"] == "General Enquiry"


# ------------ Static PDF ------------
class TestStaticPdf:
    def test_pdf_endpoint_reachable(self, api_client):
        # Frontend serves static /truvynex-company-profile.pdf; check via public base url
        r = api_client.get(f"{BASE_URL}/truvynex-company-profile.pdf", allow_redirects=True)
        assert r.status_code == 200, f"PDF endpoint returned {r.status_code}"
