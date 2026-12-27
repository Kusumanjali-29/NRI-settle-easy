"""Tests for checklist items and the resources endpoint."""

from fastapi.testclient import TestClient

from app.models import Resource
from tests.conftest import register_and_login

PLANS_URL = "/api/v1/relocation/plans"
CHECKLIST_URL = "/api/v1/checklist"


def sample_plan(**overrides):
    payload = {
        "move_date": "2027-03-15",
        "family_size": 3,
        "origin_country": "United States",
        "destination_city": "Bengaluru",
        "destination_state": "Karnataka",
    }
    payload.update(overrides)
    return payload


def test_checklist_requires_authentication(client: TestClient):
    assert client.get(f"{CHECKLIST_URL}/plan/1").status_code == 401
    assert client.get(f"{CHECKLIST_URL}/plan/1/progress").status_code == 401
    assert client.get(f"{CHECKLIST_URL}/1").status_code == 401


def test_plan_creates_eight_default_items(client: TestClient):
    headers = register_and_login(client)
    plan = client.post(PLANS_URL, json=sample_plan(), headers=headers).json()

    items = client.get(f"{CHECKLIST_URL}/plan/{plan['id']}", headers=headers)
    assert items.status_code == 200
    data = items.json()
    assert len(data) == 8
    assert all(item["is_completed"] is False for item in data)
    assert all(item["relocation_plan_id"] == plan["id"] for item in data)

    progress = client.get(
        f"{CHECKLIST_URL}/plan/{plan['id']}/progress", headers=headers
    )
    assert progress.status_code == 200
    assert progress.json() == {
        "total": 8, "completed": 0, "pending": 8, "percentage": 0
    }


def test_update_and_delete_checklist_item(client: TestClient):
    headers = register_and_login(client)
    plan = client.post(PLANS_URL, json=sample_plan(), headers=headers).json()
    items = client.get(f"{CHECKLIST_URL}/plan/{plan['id']}", headers=headers).json()
    item_id = items[0]["id"]

    fetched = client.get(f"{CHECKLIST_URL}/{item_id}", headers=headers)
    assert fetched.status_code == 200
    assert fetched.json()["title"] == items[0]["title"]

    patched = client.patch(
        f"{CHECKLIST_URL}/{item_id}",
        json={"is_completed": True},
        headers=headers,
    )
    assert patched.status_code == 200
    assert patched.json()["is_completed"] is True

    progress = client.get(
        f"{CHECKLIST_URL}/plan/{plan['id']}/progress", headers=headers
    ).json()
    assert progress["completed"] == 1
    assert progress["percentage"] == 12.5

    assert client.delete(f"{CHECKLIST_URL}/{item_id}", headers=headers).status_code == 204
    assert client.get(f"{CHECKLIST_URL}/{item_id}", headers=headers).status_code == 404


def test_users_cannot_access_each_others_checklist(client: TestClient):
    first_headers = register_and_login(client, "first@example.com")
    plan = client.post(PLANS_URL, json=sample_plan(), headers=first_headers).json()
    items = client.get(
        f"{CHECKLIST_URL}/plan/{plan['id']}", headers=first_headers
    ).json()

    second_headers = register_and_login(client, "second@example.com")
    assert client.get(
        f"{CHECKLIST_URL}/plan/{plan['id']}", headers=second_headers
    ).status_code == 404
    assert client.get(
        f"{CHECKLIST_URL}/{items[0]['id']}", headers=second_headers
    ).status_code == 404
    assert client.patch(
        f"{CHECKLIST_URL}/{items[0]['id']}",
        json={"is_completed": True},
        headers=second_headers,
    ).status_code == 404
    assert client.delete(
        f"{CHECKLIST_URL}/{items[0]['id']}", headers=second_headers
    ).status_code == 404


def test_resources_list_and_category_filter(client: TestClient, db_session):
    db_session.add_all([
        Resource(
            category="housing",
            title="Rental agreement basics",
            description="Sample entry",
            source_url="https://example.com/housing",
        ),
        Resource(
            category="banking",
            title="NRI bank account basics",
            description="Sample entry",
            source_url="https://example.com/banking",
        ),
    ])
    db_session.commit()

    response = client.get("/api/v1/resources")
    assert response.status_code == 200
    assert len(response.json()) == 2

    filtered = client.get("/api/v1/resources?category=housing")
    assert filtered.status_code == 200
    assert [row["category"] for row in filtered.json()] == ["housing"]
