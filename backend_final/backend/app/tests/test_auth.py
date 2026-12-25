import os

import pytest
from fastapi.testclient import TestClient

@pytest.fixture(scope="module")
def client(tmp_path_factory):
    folder = tmp_path_factory.mktemp("auth")
    old_url = os.environ.get("AUTH_DATABASE_URL")
    os.environ["AUTH_DATABASE_URL"] = "sqlite:///" + (folder / "test.db").as_posix()
    try:
        from app.api.v1.endpoints.auth import app
        with TestClient(app) as test_client:
            yield test_client
    finally:
        if old_url is None:
            os.environ.pop("AUTH_DATABASE_URL", None)
        else:
            os.environ["AUTH_DATABASE_URL"] = old_url


def test_authentication_flow(client):
    user = {"full_name": "Test User", "email": "TEST@example.com",
            "phone": "9876543210", "password": "sample-password"}
    assert client.post("/api/v1/auth/register", json={**user, "email": "invalid"}).status_code == 422
    registration = client.post("/api/v1/auth/register", json=user)
    assert registration.status_code == 201
    assert registration.json()["email"] == "test@example.com"
    assert "hashed_password" not in registration.json()
    assert client.post("/api/v1/auth/register", json=user).status_code == 409

    login = {"email": "test@example.com", "password": "sample-password"}
    assert client.post("/api/v1/auth/login", json={**login, "password": "wrong-password"}).status_code == 401
    response = client.post("/api/v1/auth/login", json=login)
    assert response.status_code == 200
    headers = {"Authorization": "Bearer " + response.json()["access_token"]}
    assert client.get("/api/v1/auth/me").status_code == 401
    assert client.get("/api/v1/auth/me", headers=headers).status_code == 200
    assert client.post("/api/v1/auth/logout", headers=headers).status_code == 204
    assert client.get("/api/v1/auth/me", headers=headers).status_code == 401
