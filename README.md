# Weather Forecast Integration Backend

> [!NOTE]
> Forecast and current-measurement endpoints are currently unavailable because the thesis-period Aimpulse API credentials have expired. Health and metadata endpoints are still live.

## Overview

This repository contains a backend service that provides a unified, machine-readable
API for accessing weather forecast and current measurement data. The service acts as
an integration layer between external weather data providers and client applications.

It is designed to be extensible, maintainable, and suitable for integration into
web applications, backend services, or automated systems.

---

## Key Concepts

- **Unified API**: Abstracts provider-specific APIs behind a consistent REST interface
- **Layered architecture**: Clear separation of concerns to support maintainability
- **Extensibility**: New weather providers or caching strategies can be added with
  minimal changes
- **Reproducibility**: Docker-based setup ensures consistent environments

---

## Features

- Weather forecast and current measurement endpoints
- Multiple location input methods (GPS, postal codes, administrative regions)
- Mandatory time range specification for forecast requests
- Centralized error handling with consistent JSON responses
- PostgreSQL-backed metadata caching with TTL
- Service-layer unit tests
- OpenAPI documentation via Swagger UI

---

## Architecture

The backend follows a layered architecture:

- **Routing layer**: Maps HTTP routes to controller endpoints
- **Controller layer**: Handles HTTP request parsing and response formatting
- **Service layer**: Implements core business logic and orchestration
- **Repository layer**: Encapsulates database access using Prisma ORM
- **API client layer**: Integrates external weather data providers

---

## Services & Default Ports

| Service         | Access URL                     | Default Port |
| --------------- | ------------------------------ | ------------ |
| **Backend API** | http://localhost:3000          | 3000         |
| **Swagger UI**  | http://localhost:3000/api/docs | 3000         |
| **pgAdmin**     | http://localhost:8080          | 8080         |
| **PostgreSQL**  | localhost:5432                 | 5432         |

Ports can be changed via environment variables or Docker configuration.

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Docker (recommended for full stack setup)

---

## Environment Configuration

This project uses **two environment files** for different execution contexts.

### 1. Root `.env` (Docker / Infrastructure)

Location:

```
/.env
```

Used by Docker Compose to configure infrastructure services.

```env
PORT=3000

POSTGRES_USER=weatherapp
POSTGRES_PASSWORD=secret123
POSTGRES_DB=weatherdb
DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB}?schema=public

AIMPULSE_API_KEY=your-api-key

PGADMIN_DEFAULT_EMAIL=admin@example.com
PGADMIN_DEFAULT_PASSWORD=admin
```

---

### 2. `backend/.env` (Local Backend Development)

Location:

```
backend/.env
```

Used for local Node.js execution and Prisma CLI commands.

```env
PORT=3000

DATABASE_URL=postgresql://weatherapp:secret123@localhost:5432/weatherdb?schema=public

AIMPULSE_API_KEY=your-api-key

GPS_BASE_URL=https://dwdweather.timeseries.data.aimpulse.com/api/v1
POSTAL_BASE_URL=https://dwdweather-postal.timeseries.data.aimpulse.com/api/v1
ADMIN_BASE_URL=https://dwdweather-admin.timeseries.data.aimpulse.com/api/v1
```

---

### Why two `.env` files?

- Docker containers and local processes require different database hosts
- Prisma CLI needs direct access via the host
- Separation keeps configuration explicit and simple

---

### Installation

```bash
npm install
```

---

### Running the Application

#### Run with Docker (recommended)

```bash
docker compose up --build
```

#### Run backend locally

```bash
cd backend
npm run dev
```

---

## API Documentation

The API is documented using OpenAPI and served via Swagger UI.

```
/api/docs
```

OpenAPI specification:

```
backend/docs/openapi.yaml
```

---

## Database & Prisma

The project uses **PostgreSQL** and **Prisma ORM**.

Common Prisma commands:

```bash
npx prisma generate
npx prisma migrate dev
npx prisma migrate deploy
npx prisma migrate reset
npx prisma studio
```

---

## Error Handling

Centralized error handling ensures consistent JSON responses.

Documentation:

```
docs/error-handling.md
```

---

## Caching

Metadata is cached in PostgreSQL using a TTL strategy.

Documentation:

```
docs/caching.md
```

---

## Testing

Testing focuses on the service layer with mocked dependencies.

Documentation:

```
docs/testing.md
```

Run tests:

```bash
npm test
```

---

## Demo Frontend (weather-demo)

This backend is accompanied by a lightweight frontend application (`weather-demo`)
used to demonstrate and manually validate the API functionality.

The frontend consumes the backend API to display weather forecasts and current
measurements and serves as a proof of concept for integration. The frontend is not
part of the core backend implementation and is documented separately.

---

### Run the frontend application

```bash
cd weather-demo
npm run dev
```

---

## Contributing

When contributing:

- Follow the layered architecture
- Keep logic in the service layer
- Update OpenAPI spec when changing endpoints
- Update tests when modifying service logic

---

## Project Structure (simplified)

```
backend/
  src/
    controllers/
    services/
    repositories/
    api-clients/
  docs/
    openapi.yaml
    error-handling.md
    caching.md
    testing.md
```

---

## Limitations & Future Work

- Single weather provider
- No authentication or rate limiting
- No distributed caching

---

## License

Developed as part of a bachelor thesis for academic use.
