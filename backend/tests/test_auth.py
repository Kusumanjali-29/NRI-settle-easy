"""Authentication and user model tests."""

from fastapi.testclient import TestClient

from tests.conftest import register_and_login

REGISTER_URL = "/api/v1/auth/register"
LOGIN_URL = "/api/v1/auth/login"
ME_URL = "/api/v1/auth/me"


def test_register_login_and_me(client: TestClient):
    created = client.post(
        REGISTER_URL,
        json={
            "full_name": "Asha Nair",
            "email": "asha@example.com",
            "password": "strong-password",
        },
    )
    assert created.status_code == 201
    user = created.json()
    assert isinstance(user["id"], int) and user["id"] > 0
    assert user["email"] == "asha@example.com"
    assert "password" not in user and "password_hash" not in user

    login = client.post(
        LOGIN_URL, data={"username": "asha@example.com", "password": "strong-password"}
    )
    assert login.status_code == 200
    token = login.json()
    assert token["token_type"] == "bearer" and token["access_token"]

    me = client.get(ME_URL, headers={"Authorization": f"Bearer {token['access_token']}"})
    assert me.status_code == 200
    assert me.json()["id"] == user["id"]


def test_duplicate_email_rejected(client: TestClient):
    payload = {"full_name": "Asha", "email": "asha@example.com", "password": "password123"}
    assert client.post(REGISTER_URL, json=payload).status_code == 201
    assert client.post(REGISTER_URL, json=payload).status_code == 409


def test_invalid_login_and_missing_token(client: TestClient):
    register_and_login(client)
    assert client.post(
        LOGIN_URL, data={"username": "nri@example.com", "password": "wrong"}
    ).status_code == 401
    assert client.get(ME_URL).status_code == 401
    assert client.get(ME_URL, headers={"Authorization": "Bearer bogus"}).status_code == 401
