"""Tests for root/frontend serving in the FastAPI app."""

from fastapi.testclient import TestClient

import app.main as main


def test_root_without_frontend_build(tmp_path, monkeypatch):
    monkeypatch.setattr(main, "DIST_DIR", tmp_path / "missing_dist")
    with TestClient(main.app) as client:
        response = client.get("/")
        assert response.status_code == 200
        assert response.json()["docs"] == "/docs"
        assert response.json()["plans"] == "/api/v1/relocation/plans"
        assert client.get("/api/v1/unknown").status_code == 404


def test_root_with_frontend_build(tmp_path, monkeypatch):
    dist = tmp_path / "dist"
    (dist / "assets").mkdir(parents=True)
    (dist / "index.html").write_text("<html>NRI Settle Easy</html>", encoding="utf-8")
    (dist / "favicon.svg").write_text("<svg/>", encoding="utf-8")
    (dist / "assets" / "app.js").write_text("console.log('ok')", encoding="utf-8")
    monkeypatch.setattr(main, "DIST_DIR", dist)

    with TestClient(main.app) as client:
        assert client.get("/").text == "<html>NRI Settle Easy</html>"
        assert client.get("/assets/app.js").text == "console.log('ok')"
        assert client.get("/dashboard").text == "<html>NRI Settle Easy</html>"
        favicon = client.get("/favicon.ico", follow_redirects=False)
        assert favicon.status_code == 307
        assert favicon.headers["location"] == "/favicon.svg"
        assert client.get("/api/v1/unknown").status_code == 404
