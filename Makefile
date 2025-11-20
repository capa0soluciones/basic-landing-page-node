.PHONY: help build start down restart logs clean

# Default target
help:
	@echo "Landing Page - Makefile Commands"
	@echo "================================="
	@echo "make build   - Build Docker images"
	@echo "make start   - Start containers in detached mode"
	@echo "make down    - Stop and remove containers"
	@echo "make restart - Restart all containers"
	@echo "make logs    - View container logs"
	@echo "make clean   - Remove containers, images and volumes"

# Build Docker images
build:
	@echo "🔨 Building Docker images..."
	docker compose build --no-cache

# Start containers
start:
	@echo "🚀 Starting application..."
	docker compose up -d
	@echo "✅ Application running at http://localhost:3000"

# Stop containers
down:
	@echo "🛑 Stopping containers..."
	docker rm -f landing-page-app

# Restart containers
restart: down start

# View logs
logs:
	docker compose logs -f

# Clean everything
clean:
	@echo "🧹 Cleaning up..."
	docker compose down -v --rmi all
	@echo "✅ Cleanup complete"

bash:
	docker exec -it landing-page-app sh