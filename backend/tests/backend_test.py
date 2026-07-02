"""TRUVYNEX Backend + Static Asset Tests - Iteration 4 (Final Production Sweep)"""
import os
import re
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


# ------------ Leads ------------
class TestLeads:
    def test_create_lead_full_payload_with_occupation(self, api_client):
        payload = {
            "name": "TEST_Iter4 Full Lead",
            "phone": "9876543210",
            "email": "test.iter4@example.com",
            "city": "Indore",
            "address": "12 MG Road, Indore MP",
            "occupation": "Doctor",
            "company": "TEST Clinic",
            "investment": "\u20b97 Lakhs",
            "planning": "Within 30 Days",
            "interest": "General Enquiry",
            "message": "Iter4 test message",
            "agreement": True,
            "source": "iter4-test",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "success"
        assert isinstance(data["id"], str) and len(data["id"]) >= 8
        assert data["whatsapp_url"].startswith("https://wa.me/919977770033?text=")
        decoded = unquote(data["whatsapp_url"])
        assert "NEW STRATEGIC PARTNER ENQUIRY" in decoded
        assert "Doctor" in decoded

    def test_create_lead_empty_email_regression(self, api_client):
        """Iteration 3 CRITICAL bug fix regression: empty string email must
        be coerced to None by backend pre-validator and return success."""
        payload = {
            "name": "TEST_Iter4 EmptyEmail",
            "phone": "9977001122",
            "email": "",
            "city": "Khargone",
            "address": "Some address here",
            "investment": "\u20b95 Lakhs",
            "agreement": True,
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["status"] == "success"
        assert "919977770033" in data["whatsapp_url"]

    def test_create_lead_invalid_email_returns_422(self, api_client):
        payload = {
            "name": "TEST_Iter4 BadEmail",
            "phone": "9977001122",
            "email": "not-an-email",
            "city": "Khargone",
            "investment": "\u20b95 Lakhs",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_create_lead_required_only(self, api_client):
        payload = {
            "name": "TEST_Iter4 ReqOnly",
            "phone": "9123456780",
            "city": "Khargone",
            "investment": "\u20b93 Lakhs",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        assert r.json()["whatsapp_url"].startswith("https://wa.me/919977770033?text=")

    def test_missing_name_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"phone": "9999999999", "city": "Bhopal", "investment": "\u20b95 Lakhs"})
        assert r.status_code == 422

    def test_missing_phone_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"name": "TEST_NoPhone", "city": "Bhopal", "investment": "\u20b95 Lakhs"})
        assert r.status_code == 422

    def test_missing_city_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"name": "TEST_NoCity", "phone": "9999999999", "investment": "\u20b95 Lakhs"})
        assert r.status_code == 422

    def test_missing_investment_422(self, api_client):
        r = api_client.post(f"{API}/leads", json={"name": "TEST_NoInv", "phone": "9999999999", "city": "Bhopal"})
        assert r.status_code == 422

    def test_list_leads_contains_recent(self, api_client):
        r = api_client.get(f"{API}/leads")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data.get("leads"), list)
        assert data["count"] >= 2
        names = [l.get("name") for l in data["leads"]]
        assert any(n and n.startswith("TEST_Iter4") for n in names)


# ------------ Static Assets ------------
class TestStaticAssets:
    def test_root_index(self, api_client):
        r = api_client.get(f"{BASE_URL}/", allow_redirects=True)
        assert r.status_code == 200

    def test_robots_txt(self, api_client):
        r = api_client.get(f"{BASE_URL}/robots.txt")
        assert r.status_code == 200
        assert "Sitemap: https://truvynex.com/sitemap.xml" in r.text

    def test_sitemap_xml(self, api_client):
        r = api_client.get(f"{BASE_URL}/sitemap.xml")
        assert r.status_code == 200
        # Basic XML validation
        assert "<urlset" in r.text or "<sitemapindex" in r.text
        assert "<?xml" in r.text

    def test_favicon_svg(self, api_client):
        r = api_client.get(f"{BASE_URL}/favicon.svg")
        assert r.status_code == 200

    def test_manifest_json(self, api_client):
        r = api_client.get(f"{BASE_URL}/manifest.json")
        assert r.status_code == 200

    def test_founder_photo(self, api_client):
        r = api_client.get(f"{BASE_URL}/founder-photo.jpg")
        assert r.status_code == 200

    def test_company_profile_pdf(self, api_client):
        r = api_client.get(f"{BASE_URL}/truvynex-company-profile.pdf", allow_redirects=True)
        assert r.status_code == 200
        assert "pdf" in r.headers.get("content-type", "").lower()


# ------------ SEO / Schema.org ------------
class TestSEO:
    @pytest.fixture(scope="class")
    def html(self):
        r = requests.get(f"{BASE_URL}/", allow_redirects=True, timeout=30)
        assert r.status_code == 200
        return r.text

    def test_schema_org_organization(self, html):
        assert "U86900MP2025PTC079176" in html  # CIN
        assert "23AAMCT3123E1ZP" in html  # GSTIN
        assert "AAMCT3123E" in html  # PAN
        assert "BPLT04710G" in html  # TAN
        assert "DIPP233112" in html  # DPIIT

    def test_open_graph(self, html):
        assert re.search(r'property=["\']og:type["\']', html)
        assert re.search(r'property=["\']og:title["\']', html)
        assert re.search(r'property=["\']og:image["\']', html)

    def test_twitter_card(self, html):
        assert re.search(r'name=["\']twitter:card["\'][^>]*content=["\']summary_large_image["\']', html)

    def test_canonical_and_robots(self, html):
        assert re.search(r'<link[^>]*rel=["\']canonical["\']', html)
        assert re.search(r'name=["\']robots["\'][^>]*content=["\']index,\s*follow', html)

    def test_pixel_ga_not_hardcoded(self, html):
        """Analytics env still placeholder — the fbq/gtag scripts must NOT
        be baked into index.html. They are conditionally loaded by Analytics.jsx."""
        assert "connect.facebook.net" not in html
        assert "googletagmanager.com/gtag/js" not in html

    def test_whatsapp_number_not_in_html(self, html):
        assert "919977770033" not in html
