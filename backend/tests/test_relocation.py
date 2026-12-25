"""CRUD, ownership, and validation tests for the relocation plan API."""

from fastapi.testclient import TestClient

from tests.conftest import register_and_login

PLANS_URL = "/api/v1/relocation/plans"


def sample_plan(**overrides):
    payload = {
        "move_date": "2027-03-15",
        "family_size": 3,
        "origin_country": "United States",
        "destination_city": "Bengaluru",
        "destination_state": "Karnataka",
        "notes": "Prefer schools near Whitefield.",
    }
    payload.update(overrides)
    return payload


def test_plan_requires_authentication(client: TestClient):
    assert client.get(PLANS_URL).status_code == 401
    assert client.post(PLANS_URL, json=sample_plan()).status_code == 401
    assert client.put(PLANS_URL, json=sample_plan()).status_code == 401
    assert client.delete(PLANS_URL).status_code == 401


def test_create_get_update_delete_single_plan(client: TestClient):
    headers = register_and_login(client)
    user_id = client.get("/api/v1/auth/me", headers=headers).json()["id"]

    assert client.get(PLANS_URL, headers=headers).status_code == 404

    created = client.post(PLANS_URL, json=sample_plan(), headers=headers)
    assert created.status_code == 201
    plan = created.json()
    assert plan["user_id"] == user_id
    assert plan["move_date"] == "2027-03-15"
    assert plan["family_size"] == 3
    assert plan["created_at"] and plan["updated_at"]

    fetched = client.get(PLANS_URL, headers=headers)
    assert fetched.status_code == 200
    assert fetched.json() == plan

    # One plan per user: a second create is rejected.
    assert client.post(PLANS_URL, json=sample_plan(), headers=headers).status_code == 409

    updated = client.put(
        PLANS_URL,
        json={"move_date": "2027-05-10", "family_size": 4},
        headers=headers,
    )
    assert updated.status_code == 200
    assert updated.json()["move_date"] == "2027-05-10"
    assert updated.json()["family_size"] == 4
    assert updated.json()["destination_city"] == "Bengaluru"

    assert client.delete(PLANS_URL, headers=headers).status_code == 204
    assert client.get(PLANS_URL, headers=headers).status_code == 404
    assert client.delete(PLANS_URL, headers=headers).status_code == 404


def test_users_cannot_see_or_modify_each_others_plans(client: TestClient):
    first_headers = register_and_login(client, "first@example.com")
    assert client.post(PLANS_URL, json=sample_plan(), headers=first_headers).status_code == 201

    second_headers = register_and_login(client, "second@example.com")
    assert client.get(PLANS_URL, headers=second_headers).status_code == 404
    assert client.put(
        PLANS_URL, json={"notes": "Hijacked"}, headers=second_headers
    ).status_code == 404
    assert client.delete(PLANS_URL, headers=second_headers).status_code == 404


def test_validation_rejects_bad_fields(client: TestClient):
    headers = register_and_login(client)
    assert client.post(PLANS_URL, json=sample_plan(family_size=0), headers=headers).status_code == 422
    assert client.post(PLANS_URL, json=sample_plan(move_date="not-a-date"), headers=headers).status_code == 422
    # user_id is always derived from the token, never from client input.
    assert client.post(
        PLANS_URL, json=sample_plan(user_id=999), headers=headers
    ).status_code == 422
