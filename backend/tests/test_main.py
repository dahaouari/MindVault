# backend/tests/test_main.py

def test_get_root(client):
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"app": "MindVault", "status": "ok"}

def test_cors_origen_permes(client):
    response = client.get("/", headers={"Origin": "http://localhost:5173"})
    assert response.headers.get("access-control-allow-origin") == "http://localhost:5173"

def test_cors_origen_no_permes(client):
    response = client.get("/", headers={"Origin": "http://web-malvada.example"})
    assert "access-control-allow-origin" not in response.headers