# ☁️ Weather Forecast Application

This project is a multi-container application providing a weather forecast backend service, supported by a PostgreSQL database and the pgAdmin management tool, all orchestrated using Docker Compose.

---

## 🚀 Getting Started

### Prerequisites

You must have the following software installed on your machine:

- **Docker**
- **Docker Compose (v2)**

### Setup and Configuration

The project uses two separate `.env` files to manage configuration: one for the Docker environment and one for local development/Prisma CLI use.

1.  **Create the Root `.env` file (Docker):**
    Create a file named **`.env`** in the **project root directory** (next to `docker-compose.yml`). This file contains the variables used by Docker Compose for all services.

    ```env
    # --- DOCKER CONFIGURATION: Used by docker-compose.yml for all services ---

    # Application Ports
    PORT=3000

    # Database Credentials
    POSTGRES_USER=weatherapp
    POSTGRES_PASSWORD=secret123
    POSTGRES_DB=weatherdb
    # DATABASE_URL uses the internal Docker service name "postgres"
    DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB}?schema=public

    # External API Key
    AIMPULSE_API_KEY=yasuakikumazaki:ESVvbJAk8YrQWChMQArfp0RguSdAWTXM

    # PGADMIN Credentials
    PGADMIN_DEFAULT_EMAIL=admin@example.com
    PGADMIN_DEFAULT_PASSWORD=admin
    ```

2.  **Create the Local Backend `.env` file (Prisma/Node):**
    Create a file named **`.env`** inside the **`./backend`** directory. This is used by your local host tools (like the **Prisma CLI**) and connects to the database via `localhost`.

    **`backend/.env`**

    ```env
    # --- LOCAL DEV CONFIGURATION: Used by local Node/Prisma CLI ---

    PORT=3000
    # DATABASE_URL connects via localhost to the host-mapped port
    DATABASE_URL="postgresql://weatherapp:secret123@localhost:5432/weatherdb?schema=public"
    AIMPULSE_API_KEY=yasuakikumazaki:ESVvbJAk8YrQWChMQArfp0RguSdAWTXM
    ```

### Running the Application

1.  **Start the services:**
    Build the backend image and start all services using Docker Compose:

    ```bash
    docker compose up --build
    ```

2.  **Access the Services:**

| Service         | Access URL              | Default Port |
| :-------------- | :---------------------- | :----------- |
| **Backend API** | `http://localhost:3000` | 3000         |
| **pgAdmin**     | `http://localhost:8080` | 8080         |
| **PostgreSQL**  | `localhost:5432`        | 5432         |

---

## 🛠️ Development Tools

### Database Management with pgAdmin

1.  Navigate to **`http://localhost:8080`** and log in using the credentials defined in your **root `.env`** file.
2.  Add a new server connection using the **internal Docker service name**:
    - **Host name/address:** `postgres`
    - **Port:** `5432`
    - **Maintenance database:** `weatherdb`
    - **Username:** `weatherapp`
    - **Password:** `secret123`

### 📦 Prisma Commands (Local Development)

Run the following commands from the **project root directory**:

#### 🔧 Apply pending migrations

```bash
npx prisma migrate dev --schema=./backend/prisma/schema.prisma
```

#### 🌱 Seed the database

```bash
npx prisma db seed --schema=./backend/prisma/schema.prisma
```

#### 🛠 Generate Prisma Client

```bash
npx prisma generate --schema=./backend/prisma/schema.prisma
```

#### 🔍 Open Prisma Studio (Database UI)

```bash
npx prisma studio --schema=./backend/prisma/schema.prisma
```
