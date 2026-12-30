import os

os.environ["DATABASE_URL"] = "sqlite:///./test_coreremedy.db"
os.environ["ENFORCE_PASSWORD_BREACH"] = "false"
os.environ["EMAIL_PROVIDER"] = "dev"
os.environ["ENVIRONMENT"] = "test"

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.database import Base, engine


@pytest.fixture(autouse=True)
def clean_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    # Reset in-memory rate-limit counters between tests so limits don't accumulate.
    storage = app.state.limiter._storage
    if hasattr(storage, "reset"):
        storage.reset()
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def auth_headers(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "user@test.com", "password": "testpass123", "full_name": "Test User"},
    )
    res = client.post(
        "/api/v1/auth/login",
        data={"username": "user@test.com", "password": "testpass123"},
    )
    token = res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}
