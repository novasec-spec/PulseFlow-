import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "service": "ai-engine"}

def test_analyze_risk():
    response = client.post("/analyze-risk", json={"query": "Check route delay from Shanghai to LA"})
    assert response.status_code == 200
    data = response.json()
    assert data["risk_level"] == "LOW"
    assert "predicted_delay_hours" in data
    assert "recommended_action" in data
