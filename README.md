# PulseFlow: Autonomous Global Supply Chain & Logistics Intelligence Platform

PulseFlow is an enterprise-grade, event-driven platform that aggregates global shipping telemetry, customs data, and weather feeds in real time. It utilizes autonomous AI agents to predict supply chain bottlenecks, dynamically reroute shipments, optimize inventory levels across multi-cloud warehouses, and automatically settle payments and insurance claims using smart contracts and fiat gateways.

---

## 🏛️ Architecture & Microservices

PulseFlow follows a polyglot microservices architecture orchestrated via Docker Compose (and production-ready for Kubernetes/Istio):

```
pulseflow/
├── api-gateway/            # Node.js/Express API Gateway & Auth Proxy (Port 4000)
├── ai-engine/              # Python FastAPI Multi-Agent & RAG Worker (Port 8000)
├── payment-service/        # Node.js Stripe Escrow & Billing Service (Port 4001)
├── telemetry-ingestion/    # Go High-Throughput Kafka Consumer & Ingestion (Port 8080)
└── frontend/               # Next.js Real-time Dashboard & Telemetry Map (Port 3000)
```

### Core Infrastructure Stack
* **TimescaleDB / PostgreSQL:** Transactional records, invoices, and time-series cargo sensor telemetry.
* **Apache Kafka & Zookeeper:** High-throughput streaming backbone for IoT freight telemetry.
* **Qdrant Vector DB:** Semantic search over global trade agreements, tariffs, and customs manifests.
* **Redis:** Real-time caching, rate limiting, and session store.

---

## 🚀 Getting Started & Setup Guide

### Prerequisites
Ensure you have the following installed on your development machine:
- **Docker & Docker Compose** (v2.0+)
- **Node.js** (v18+)
- **Go** (v1.21+)
- **Python** (v3.10+)

---

### Step 1: Clone & Configure Environment

1. Clone or navigate to the repository workspace:
   ```bash
   cd pulseflow
   ```

2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and fill in your API keys (e.g., `OPENAI_API_KEY`, `STRIPE_SECRET_KEY`).

---

### Step 2: Running with Docker Compose (Recommended)

To spin up the entire infrastructure (Databases, Kafka, Redis, Qdrant, and all microservices):

```bash
make up
```

To view live service logs:
```bash
make logs
```

To stop all services:
```bash
make down
```

---

### Step 3: Local Development (Service by Service)

If you prefer running individual services locally for development:

1. **Start Infrastructure Dependencies (DB, Redis, Kafka, Qdrant):**
   ```bash
   docker compose up -d postgres redis zookeeper kafka qdrant
   ```

2. **API Gateway:**
   ```bash
   cd api-gateway
   npm install
   npm run dev
   ```

3. **AI Engine (Python FastAPI):**
   ```bash
   cd ai-engine
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```

4. **Payment Service:**
   ```bash
   cd payment-service
   npm install
   npm run dev
   ```

5. **Telemetry Ingestion (Go):**
   ```bash
   cd telemetry-ingestion
   go run main.go
   ```

6. **Frontend Dashboard (Next.js):**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 🧪 Testing & Validation

Run the test suite across microservices:
```bash
make test
```

---

## 🛡️ License & Enterprise Compliance
PulseFlow is proprietary software licensed under enterprise agreements. All rights reserved.
