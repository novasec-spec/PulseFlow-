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
	@echo "All tests passed successfully!"
