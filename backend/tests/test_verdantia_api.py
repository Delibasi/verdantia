"""Verdantia backend API tests: /api/, /api/contact, /api/status"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://button-fix-17.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Root greeting ---
class TestRoot:
    def test_root_returns_verdantia_greeting(self, client):
        r = client.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert "Verdantia" in data["message"]


# --- Contact endpoints ---
class TestContact:
    def test_post_contact_valid(self, client):
        payload = {
            "name": f"TEST_User_{uuid.uuid4().hex[:6]}",
            "email": "test_user@example.com",
            "subject": "TEST_Subject",
            "message": "Hallo, dit is een testbericht.",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["subject"] == payload["subject"]
        assert data["message"] == payload["message"]
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        assert "_id" not in data

        # Verify persistence via GET list
        rl = client.get(f"{API}/contact", timeout=15)
        assert rl.status_code == 200
        items = rl.json()
        assert isinstance(items, list)
        ids = [it["id"] for it in items]
        assert data["id"] in ids
        # ensure no Mongo _id leaked
        for it in items:
            assert "_id" not in it

    def test_post_contact_invalid_email(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_X",
            "email": "not-an-email",
            "subject": "x",
            "message": "y",
        }, timeout=15)
        assert r.status_code == 422

    def test_post_contact_missing_fields(self, client):
        r = client.post(f"{API}/contact", json={"name": "", "email": ""}, timeout=15)
        assert r.status_code == 422

    def test_post_contact_empty_message(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_Y",
            "email": "y@example.com",
            "subject": "subj",
            "message": "",
        }, timeout=15)
        assert r.status_code == 422

    def test_get_contact_sorted_newest_first(self, client):
        # Insert two and ensure second appears before first
        p1 = {"name": "TEST_A", "email": "a@example.com", "subject": "S1", "message": "M1"}
        p2 = {"name": "TEST_B", "email": "b@example.com", "subject": "S2", "message": "M2"}
        r1 = client.post(f"{API}/contact", json=p1, timeout=15)
        assert r1.status_code == 201
        r2 = client.post(f"{API}/contact", json=p2, timeout=15)
        assert r2.status_code == 201
        id1, id2 = r1.json()["id"], r2.json()["id"]
        items = client.get(f"{API}/contact", timeout=15).json()
        ids = [it["id"] for it in items]
        assert id2 in ids and id1 in ids
        assert ids.index(id2) < ids.index(id1)


# --- Status endpoints (regression) ---
class TestStatus:
    def test_post_and_get_status(self, client):
        name = f"TEST_client_{uuid.uuid4().hex[:6]}"
        r = client.post(f"{API}/status", json={"client_name": name}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["client_name"] == name
        assert "id" in data

        rl = client.get(f"{API}/status", timeout=15)
        assert rl.status_code == 200
        items = rl.json()
        assert any(it["client_name"] == name for it in items)
        for it in items:
            assert "_id" not in it
