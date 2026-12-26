from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_get_cities():
    response = client.get("/api/v1/transportation/cities")
    assert response.status_code == 200
    data = response.json()
    assert "cities" in data
    assert data["total"] == len(data["cities"])
    assert "Bengaluru" in data["cities"]


def test_get_all_records():
    response = client.get("/api/v1/transportation/records")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 1


def test_filter_records_by_city_and_locality():
    response = client.get("/api/v1/transportation/records?city=Bengaluru&locality=Indiranagar")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["city"] == "Bengaluru"
    assert data[0]["locality"] == "Indiranagar"


def test_get_airports_by_city():
    response = client.get("/api/v1/transportation/airports?city=Delhi")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["code"] == "DEL"


def test_get_guidance_with_category():
    response = client.get("/api/v1/transportation/guidance?city=Bengaluru&category=daily_commute")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 1
    assert data[0]["city"] == "Bengaluru"
