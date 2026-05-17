.PHONY: help install db-up db-down db-status redis-up redis-down redis-status infra-up infra-down infra-status dev build start typecheck

DB_CONTAINER_NAME ?= postgres-dev-platform
DB_IMAGE ?= docker.io/library/postgres:16-alpine
DB_PORT ?= 5432
DB_VOLUME ?= postgres-dev-platform
DB_USER ?= postgres
DB_PASSWORD ?= postgres
DB_NAME ?= developer_platform

REDIS_CONTAINER_NAME ?= redis-dev-platform
REDIS_IMAGE ?= docker.io/library/redis:7-alpine
REDIS_PORT ?= 6379

help:
	@echo "Available targets:"
	@echo "  install    Install dependencies"
	@echo "  db-up      Ensure local Postgres container is running"
	@echo "  db-down    Stop local Postgres container"
	@echo "  db-status  Show local Postgres container status"
	@echo "  redis-up   Ensure local Redis container is running"
	@echo "  redis-down Stop local Redis container"
	@echo "  redis-status Show local Redis container status"
	@echo "  infra-up   Ensure both Postgres and Redis are running"
	@echo "  infra-down Stop both Postgres and Redis"
	@echo "  infra-status Show Postgres and Redis container status"
	@echo "  dev        Run NestJS in watch mode"
	@echo "  build      Build application"
	@echo "  start      Start compiled application"
	@echo "  typecheck  Run TypeScript typecheck"

install:
	npm install

db-up:
	@command -v podman >/dev/null 2>&1 || (echo "podman is required but not found" && exit 1)
	@if podman ps --format '{{.Names}}' | grep -qx '$(DB_CONTAINER_NAME)'; then \
		echo "Postgres container '$(DB_CONTAINER_NAME)' is already running"; \
	elif podman ps -a --format '{{.Names}}' | grep -qx '$(DB_CONTAINER_NAME)'; then \
		echo "Starting existing Postgres container '$(DB_CONTAINER_NAME)'"; \
		podman start $(DB_CONTAINER_NAME) >/dev/null; \
	else \
		echo "Creating Postgres container '$(DB_CONTAINER_NAME)'"; \
		podman pull $(DB_IMAGE) >/dev/null; \
		podman run -d \
			--name $(DB_CONTAINER_NAME) \
			-e POSTGRES_USER=$(DB_USER) \
			-e POSTGRES_PASSWORD=$(DB_PASSWORD) \
			-e POSTGRES_DB=$(DB_NAME) \
			-p $(DB_PORT):5432 \
			-v $(DB_VOLUME):/var/lib/postgresql/data \
			$(DB_IMAGE) >/dev/null; \
	fi
	@podman exec $(DB_CONTAINER_NAME) pg_isready -U $(DB_USER) -d $(DB_NAME) >/dev/null
	@echo "Postgres is ready on localhost:$(DB_PORT)"

db-down:
	@podman stop $(DB_CONTAINER_NAME)

db-status:
	@podman ps -a --filter name=$(DB_CONTAINER_NAME) --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'

redis-up:
	@command -v podman >/dev/null 2>&1 || (echo "podman is required but not found" && exit 1)
	@if podman ps --format '{{.Names}}' | grep -qx '$(REDIS_CONTAINER_NAME)'; then \
		echo "Redis container '$(REDIS_CONTAINER_NAME)' is already running"; \
	elif podman ps -a --format '{{.Names}}' | grep -qx '$(REDIS_CONTAINER_NAME)'; then \
		echo "Starting existing Redis container '$(REDIS_CONTAINER_NAME)'"; \
		podman start $(REDIS_CONTAINER_NAME) >/dev/null; \
	else \
		echo "Creating Redis container '$(REDIS_CONTAINER_NAME)'"; \
		podman pull $(REDIS_IMAGE) >/dev/null; \
		podman run -d \
			--name $(REDIS_CONTAINER_NAME) \
			-p $(REDIS_PORT):6379 \
			$(REDIS_IMAGE) >/dev/null; \
	fi
	@podman exec $(REDIS_CONTAINER_NAME) redis-cli ping >/dev/null
	@echo "Redis is ready on localhost:$(REDIS_PORT)"

redis-down:
	@podman stop $(REDIS_CONTAINER_NAME)

redis-status:
	@podman ps -a --filter name=$(REDIS_CONTAINER_NAME) --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'

infra-up: db-up redis-up

infra-down:
	-@podman stop $(DB_CONTAINER_NAME)
	-@podman stop $(REDIS_CONTAINER_NAME)

infra-status:
	@podman ps -a --filter name=$(DB_CONTAINER_NAME) --filter name=$(REDIS_CONTAINER_NAME) --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'

dev: infra-up
	npm run dev

build:
	npm run build

start: infra-up
	npm run start

typecheck:
	npm run typecheck
