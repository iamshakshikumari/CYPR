# CYPR — Local Development Edition

Standalone, Docker-based local development build of the **CYPR** security platform. All original production endpoints, credentials, CI/CD workflows, and cloud infrastructure dependencies have been removed.

## Architecture

| Service | Container | Host Port (localhost only) | Purpose |
| --- | --- | --- | --- |
| `frontend` | `cypr-frontend` | `http://127.0.0.1:3000` | Static HTML/CSS/JS UI served via Nginx with reverse proxy for `/api/` and `/ws-builds/` |
| `backend` | `cypr-backend` | `http://127.0.0.1:8080` | Spring Boot 3.3 (Java 17) REST + WebSocket API |
| `postgres` | `cypr-postgres` | `127.0.0.1:5432` | PostgreSQL 16 with persistent volume `cypr_postgres_data` |

## Quick Start

1. **Create your local environment file** (never commit `.env`):

   ```powershell
   Copy-Item .env.example .env
   ```

   Generate strong random values for `POSTGRES_PASSWORD`, `CYPR_JWT_SECRET`, and (optionally) `CYPR_SEED_ADMIN_PASSWORD`:

   ```powershell
   # PowerShell (run once per variable)
   -join ((1..32) | ForEach-Object { '{0:x2}' -f (Get-Random -Max 256) })
   ```

   ```bash
   # Linux / macOS / Git Bash
   openssl rand -hex 32
   ```

2. **Build and start all services**:

   ```bash
   docker compose up --build
   ```

3. **Verify health**:

   - Frontend: `http://localhost:3000`
   - Backend health: `http://localhost:8080/api/v1/system/actuator/health`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

4. **Stop services** (keeps database volume):

   ```bash
   docker compose down
   ```

   To wipe local database data as well:

   ```bash
   docker compose down -v
   ```

## Optional External Integrations

All external integrations are **disabled by default** so the application runs completely offline:

- **Email (Brevo)**: Leave `BREVO_API_KEY` blank to log verification and reset links directly to the backend container logs (`docker compose logs -f backend`).
- **Cloudflare Turnstile**: `TURNSTILE_ENABLED=false` by default.
- **Remote Phishing Feeds**: `PHISHING_LIST_REMOTE_ENABLED=false` by default.
- **VirusTotal URL Scanning**: Leave `VIRUSTOTAL_API_KEY` blank to use the local heuristic engine only.
- **OAuth 2.0 (Google / GitHub)**: Leave client IDs/secrets blank to disable OAuth redirects.

## Structure

```text
CYPR/
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── mvnw / mvnw.cmd / .mvn/
│   └── pom.xml
├── frontend/
│   ├── assets/
│   ├── *.html / notifications.js
│   ├── Dockerfile
│   ├── .dockerignore
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
└── README.md
```
