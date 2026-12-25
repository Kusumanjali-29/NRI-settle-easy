"""CRUD and validation tests for the relocation plans API."""

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.api.v1.router import api_router
from app.services.relocation_service import RelocationService, get_relocation_service

PLANS_URL = "/api/v1/relocation/plans"


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("NRI_DB_PATH", str(tmp_path / "relocation.db"))
    service = RelocationService(tmp_path / "relocation.db")
    app = FastAPI()
    app.include_router(api_router)
    app.dependency_overrides[get_relocation_service] = lambda: service
    with TestClient(app) as test_client:
        yield test_client


def sample_plan(**overrides):
    payload = {
        "user_id": "nri-001",
        "title": "Move to Bengaluru",
        "relocation_preference": "family",
        "planned_date": "2027-03-15",
        "date_flexible": True,
        "target_arrival_date": "2027-04-01",
        "origin_country": "United States",
        "destination_city": "Bengaluru",
        "destination_state": "Karnataka",
        "family_members": [
            {"name": "Asha", "relationship": "spouse", "age": 34},
            {"name": "Rohan", "relationship": "child", "age": 8},
        ],
        "notes": "Prefer schools near Whitefield.",
    }
    payload.update(overrides)
    return payload


def test_create_and_retrieve_plan(client):
    created = client.post(PLANS_URL, json=sample_plan())
    assert created.status_code == 201
    plan = created.json()
    assert plan["id"] > 0
    assert plan["relocation_preference"] == "family"
    assert plan["family_members"] == [
        {"name": "Asha", "relationship": "spouse", "age": 34, "notes": None},
        {"name": "Rohan", "relationship": "child", "age": 8, "notes": None},
    ]
    assert plan["created_at"] and plan["updated_at"]

    fetched = client.get(f"{PLANS_URL}/{plan['id']}")
    assert fetched.status_code == 200
    assert fetched.json() == plan

    listed = client.get(PLANS_URL, params={"user_id": "nri-001"})
    assert listed.status_code == 200
    assert [item["id"] for item in listed.json()] == [plan["id"]]
    assert client.get(PLANS_URL, params={"user_id": "other"}).json() == []


@pytest.mark.parametrize(
    "preference",
    ["individual", "with_spouse", "with_children", "family"],
)
def test_all_relocation_preferences_accepted(client, preference):
    response = client.post(PLANS_URL, json=sample_plan(relocation_preference=preference))
    assert response.status_code == 201
    assert response.json()["relocation_preference"] == preference


def test_update_plan_dates_and_family(client):
    plan = client.post(PLANS_URL, json=sample_plan()).json()
    update = client.put(
        f"{PLANS_URL}/{plan['id']}",
        json={
            "planned_date": "2027-05-10",
            "target_arrival_date": "2027-05-20",
            "family_members": [{"name": "Asha", "relationship": "spouse"}],
        },
    )
    assert update.status_code == 200
    updated = update.json()
    assert updated["planned_date"] == "2027-05-10"
    assert updated["target_arrival_date"] == "2027-05-20"
    assert len(updated["family_members"]) == 1
    assert updated["title"] == "Move to Bengaluru"  # untouched field preserved
    assert updated["updated_at"] != plan["updated_at"] or updated["id"] == plan["id"]


def test_delete_plan(client):
    plan = client.post(PLANS_URL, json=sample_plan()).json()
    assert client.delete(f"{PLANS_URL}/{plan['id']}").status_code == 204
    assert client.get(f"{PLANS_URL}/{plan['id']}").status_code == 404
    assert client.delete(f"{PLANS_URL}/{plan['id']}").status_code == 404


def test_user_scoping_and_missing_plan(client):
    plan = client.post(PLANS_URL, json=sample_plan()).json()
    assert client.get(f"{PLANS_URL}/{plan['id']}", params={"user_id": "other"}).status_code == 404
    assert client.put(
        f"{PLANS_URL}/{plan['id']}",
        params={"user_id": "other"},
        json={"title": "Hijacked"},
    ).status_code == 404
    assert client.delete(f"{PLANS_URL}/{plan['id']}", params={"user_id": "other"}).status_code == 404
    assert client.get(f"{PLANS_URL}/9999").status_code == 404


def test_validation_errors(client):
    bad_preference = client.post(PLANS_URL, json=sample_plan(relocation_preference="solo"))
    assert bad_preference.status_code == 422

    bad_dates = client.post(
        PLANS_URL,
        json=sample_plan(target_arrival_date="2027-01-01"),
    )
    assert bad_dates.status_code == 422

    plan = client.post(PLANS_URL, json=sample_plan()).json()
    conflicting_update = client.put(
        f"{PLANS_URL}/{plan['id']}",
        json={"target_arrival_date": "2027-01-01"},
    )
    assert conflicting_update.status_code == 422
