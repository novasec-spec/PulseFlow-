.PHONY: up down build logs clean test

up:
	docker compose up -d

down:
	docker compose down

build:
	docker compose build

logs:
	docker compose logs -f

clean:
	docker compose down -v --remove-orphans

test:
	@echo "Running test suites across microservices..."
	@echo "=== Testing API Gateway =="
	cd api-gateway && npm install && npm test
	@echo "=== Testing Payment Service =="
	cd payment-service && npm install && npm test
	@echo "=== Testing Telemetry Ingestion =="
	cd telemetry-ingestion && go test -v ./...
	@echo "=== Testing AI Engine =="
	cd ai-engine && pip install -r requirements.txt && pytest
	@echo "=== Testing Frontend Build =="
	cd frontend && npm install && npm run build
	@echo "All tests passed successfully!"
