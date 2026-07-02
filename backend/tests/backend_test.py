"""TRUVYNEX Backend API Tests - Part 2 (Leads with expanded fields + WhatsApp URL)"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://strategic-venture-2.preview.emergentagent.com").rstrip("/")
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


# ------------ Leads ------------
class TestLeads:
    def test_create_lead_full_payload(self, api_client):
        payload = {
            "name": "TEST_Full Lead",
            "phone": "9876543210",
            "email": "test.full@example.com",
            "city": "Indore",
            "address": "12 MG Road, Indore MP",
            "profession": "Doctor",
            "company": "TEST Clinic",
            "investment": "₹5 Lakhs",
            "planning": "Immediately",
            "interest": "Strategic Partner",
            "message": "Test message full",
            "agreement": True,
            "source": "test-full",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "success"
        assert isinstance(data["id"], str) and len(data["id"]) >= 8
        assert "whatsapp_url" in data
        assert data["whatsapp_url"].startswith("https://wa.me/919977770033?text=")
        # persist id for later
        pytest.full_lead_id = data["id"]

    def test_create_lead_required_only_no_email(self, api_client):
        payload = {
            "name": "TEST_Req Only",
            "phone": "9123456780",
            "city": "Khargone",
            "address": "Test address",
            "profession": "Business Owner",
            "investment": "₹3 Lakhs",
            "planning": "Immediately",
            "interest": "Distributor",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "success"
        assert data["whatsapp_url"].startswith("https://wa.me/919977770033?text=")

    def test_create_lead_missing_required_returns_422(self, api_client):
        # Missing name, phone, city, investment
        r = api_client.post(f"{API}/leads", json={"email": "x@y.com"})
        assert r.status_code == 422

    def test_create_lead_missing_investment_returns_422(self, api_client):
        payload = {"name": "TEST_NoInv", "phone": "9999999999", "city": "Bhopal"}
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_list_leads_contains_new_fields(self, api_client):
        r = api_client.get(f"{API}/leads")
        assert r.status_code == 200
        data = r.json()
        assert "leads" in data and isinstance(data["leads"], list)
        assert data["count"] >= 2
        # find our TEST leads
        test_lead = next((l for l in data["leads"] if l.get("name", "").startswith("TEST_Full Lead")), None)
        assert test_lead is not None, "Full test lead not persisted"
        for key in ["address", "profession", "planning", "interest", "phone", "city", "investment"]:
            assert key in test_lead, f"Missing field {key}"
        assert test_lead["address"] == "12 MG Road, Indore MP"
        assert test_lead["profession"] == "Doctor"
        assert test_lead["planning"] == "Immediately"
        assert test_lead["interest"] == "Strategic Partner"
