import pytest

from app.main import app


@pytest.fixture
def client():
    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client


def test_home(client):
    response = client.get("/")

    assert response.status_code == 200
    assert response.json["application"] == "DataPulse"


def test_health(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json["status"] == "healthy"


def test_validate_endpoint(client):
    records = [
        {"id": 1, "name": "Arun"},
        {"id": 1, "name": "Arun"},
        {"id": 2, "name": None}
    ]

    response = client.post("/validate", json=records)

    assert response.status_code == 200
    assert response.json["total_records"] == 3
    assert response.json["valid_records"] == 1
    assert response.json["duplicate_records"] == 1
    assert response.json["null_records"] == 1


def test_invalid_input(client):
    response = client.post(
        "/validate",
        json={"id": 1}
    )

    assert response.status_code == 400


def test_invalid_record(client):
    response = client.post(
        "/validate",
        json=[123]
    )

    assert response.status_code == 400
def test_dashboard(client):
    response = client.get("/dashboard")

    assert response.status_code == 200
    assert b"DataPulse" in response.data
    assert b"Run validation" in response.data


def test_dashboard_css(client):
    response = client.get("/static/style.css")

    assert response.status_code == 200
    assert response.mimetype == "text/css"


def test_dashboard_javascript(client):
    response = client.get("/static/script.js")

    assert response.status_code == 200
    assert b"validateDataset" in response.data