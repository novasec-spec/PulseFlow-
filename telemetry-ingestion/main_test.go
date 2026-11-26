package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHealthHandler(t *testing.T) {
	req, err := http.NewRequest("GET", "/health", nil)
	if err != nil {
		t.Fatal(err)
	}

	rr := httptest.NewRecorder()
	handler := http.HandlerFunc(healthHandler)
	handler.ServeHTTP(rr, req)

	if status := rr.Code; status != http.StatusOK {
		t.Errorf("handler returned wrong status code: got %v want %v", status, http.StatusOK)
	}

	var result map[string]interface{}
	json.NewDecoder(rr.Body).Decode(&result)
	if result["status"] != "healthy" {
		t.Errorf("expected status healthy, got %v", result["status"])
	}
}

func TestIngestHandler(t *testing.T) {
	event := TelemetryEvent{
		SensorID:  "sensor-001",
		Latitude:  37.7749,
		Longitude: -122.4194,
		TempC:     22.5,
	}
	body, _ := json.Marshal(event)

	req, err := http.NewRequest("POST", "/ingest", bytes.NewBuffer(body))
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Content-Type", "application/json")

	rr := httptest.NewRecorder()
	handler := http.HandlerFunc(ingestHandler)
	handler.ServeHTTP(rr, req)

	if status := rr.Code; status != http.StatusAccepted {
		t.Errorf("handler returned wrong status code: got %v want %v", status, http.StatusAccepted)
	}

	var result map[string]interface{}
	json.NewDecoder(rr.Body).Decode(&result)
	if result["status"] != "received" {
		t.Errorf("expected status received, got %v", result["status"])
	}
}
