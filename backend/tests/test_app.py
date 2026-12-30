from itsdangerous import URLSafeTimedSerializer

from app.config import settings


def test_health(client):
    res = client.get("/api/v1/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_security_headers(client):
    res = client.get("/api/v1/health")
    assert res.headers["X-Content-Type-Options"] == "nosniff"
    assert res.headers["X-Frame-Options"] == "DENY"
    assert res.headers["Referrer-Policy"] == "no-referrer"


def test_register_returns_token(client):
    res = client.post(
        "/api/v1/auth/register",
        json={"email": "a@test.com", "password": "testpass123", "full_name": "A"},
    )
    assert res.status_code == 201
    assert "access_token" in res.json()


def test_register_duplicate_email_conflicts(client):
    payload = {"email": "dup@test.com", "password": "testpass123", "full_name": "D"}
    assert client.post("/api/v1/auth/register", json=payload).status_code == 201
    assert client.post("/api/v1/auth/register", json=payload).status_code == 409


def test_login_wrong_password(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "p@test.com", "password": "testpass123", "full_name": "P"},
    )
    res = client.post(
        "/api/v1/auth/login",
        data={"username": "p@test.com", "password": "wrongpass"},
    )
    assert res.status_code == 401


def test_me_requires_auth(client):
    assert client.get("/api/v1/auth/me").status_code == 401


def test_verify_email_flow(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "v@test.com", "password": "testpass123", "full_name": "V"},
    )
    ser = URLSafeTimedSerializer(settings.jwt_secret, salt="coreremedy-email")
    token = ser.dumps({"email": "v@test.com", "purpose": "verify-email"})
    res = client.post("/api/v1/auth/verify-email", json={"token": token})
    assert res.status_code == 200
    assert "verified" in res.json()["message"].lower()


def test_verify_email_invalid_token(client):
    res = client.post("/api/v1/auth/verify-email", json={"token": "garbage"})
    assert res.status_code == 400


def test_request_reset_unknown_email_does_not_enumerate(client):
    res = client.post("/api/v1/auth/request-reset", json={"email": "ghost@test.com"})
    assert res.status_code == 200
    assert "exists" in res.json()["message"]


def test_reset_password_flow(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "r@test.com", "password": "testpass123", "full_name": "R"},
    )
    ser = URLSafeTimedSerializer(settings.jwt_secret, salt="coreremedy-email")
    token = ser.dumps({"email": "r@test.com", "purpose": "reset-password"})
    res = client.post(
        "/api/v1/auth/reset-password",
        json={"token": token, "new_password": "newpass456"},
    )
    assert res.status_code == 200
    # Old password no longer works, new one does.
    assert (
        client.post(
            "/api/v1/auth/login",
            data={"username": "r@test.com", "password": "testpass123"},
        ).status_code
        == 401
    )
    assert (
        client.post(
            "/api/v1/auth/login",
            data={"username": "r@test.com", "password": "newpass456"},
        ).status_code
        == 200
    )


def test_assessment_sets_member_and_recommendations(client, auth_headers):
    answers = {k: 3 for k in ["health", "finance", "truth", "link", "time", "skill", "safety"]}
    res = client.post("/api/v1/assessment/", json={"answers": answers}, headers=auth_headers)
    assert res.status_code == 201
    body = res.json()
    # No BRS items given -> BRS defaults to mean 3.0 -> 50/100; blended with root 60 -> 55.0
    assert body["resilience_index"] == 55.0
    assert body["scores"]["resilience_brs"] == 3.0
    assert set(body["recommendations"].keys()) == set(answers.keys())
    me = client.get("/api/v1/auth/me", headers=auth_headers).json()
    assert me["is_member"] is True


def test_assessment_brs_validated_scale(client, auth_headers):
    # All-high BRS answers (reverse score handled): every item maps to 5.
    answers = {"brs1": 5, "brs2": 1, "brs3": 5, "brs4": 1, "brs5": 5, "brs6": 1}
    res = client.post("/api/v1/assessment/", json={"answers": answers}, headers=auth_headers)
    assert res.status_code == 201
    body = res.json()
    assert body["scores"]["resilience_brs"] == 5.0
    assert body["scores"]["resilience_band"] == "high"
    # BRS maps to 100/100; absent root answers default to 60 -> blended index = (100+60)/2
    assert body["resilience_index"] == 80.0


def test_health_triage_urgent(client, auth_headers):
    res = client.post(
        "/api/v1/health/check",
        json={"symptoms": "I have chest pain and difficulty breathing"},
        headers=auth_headers,
    )
    assert res.status_code == 200
    assert res.json()["level"] == "urgent"
    assert res.json()["matched"]
    assert res.json()["source"]
    assert "not a diagnosis" in res.json()["disclaimer"]


def test_fact_check_includes_sources_and_limits(client, auth_headers):
    res = client.post(
        "/api/v1/truth/fact-check",
        json={"claim": "Is the malaria vaccine safe?"},
        headers=auth_headers,
    )
    assert res.status_code == 201
    body = res.json()
    assert body["sources"]
    assert body["limits"]


def test_account_export_and_delete(client, auth_headers):
    export = client.get("/api/v1/account/export", headers=auth_headers)
    assert export.status_code == 200
    assert "user" in export.json()

    res = client.delete("/api/v1/account", headers=auth_headers)
    assert res.status_code == 200
    # Token is now invalid because the user is gone.
    assert client.get("/api/v1/auth/me", headers=auth_headers).status_code == 401


def test_feedback_requires_auth(client):
    assert client.post("/api/v1/feedback", json={"message": "hi"}).status_code in (401, 403)


def test_feedback_submission(client, auth_headers):
    res = client.post(
        "/api/v1/feedback",
        json={"category": "general", "rating": 5, "message": "love it"},
        headers=auth_headers,
    )
    assert res.status_code == 201


def test_partner_apply(client):
    res = client.post(
        "/api/v1/partners/apply",
        json={
            "organization": "Test Org",
            "contact_name": "Jane",
            "email": "jane@test.org",
            "interest": "partnership",
        },
    )
    assert res.status_code == 201


def test_waitlist_rate_limited(client):
    for i in range(6):
        res = client.post(
            "/api/v1/waitlist",
            json={"name": "RL", "email": f"rl{i}@test.com"},
        )
    # 6th request (over 5/minute) is rejected.
    assert res.status_code == 429
