# Drive Scraper

![Drive Scraper banner](assets/logo/readme-banner.svg)

[![CI](https://github.com/QX-MODERATOR/drive-scraper/actions/workflows/ci.yml/badge.svg)](https://github.com/QX-MODERATOR/drive-scraper/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](CHANGELOG.md)
[![Stars](https://img.shields.io/github/stars/QX-MODERATOR/drive-scraper?style=social)](https://github.com/QX-MODERATOR/drive-scraper/stargazers)
[![Forks](https://img.shields.io/github/forks/QX-MODERATOR/drive-scraper?style=social)](https://github.com/QX-MODERATOR/drive-scraper/network/members)
[![Issues](https://img.shields.io/github/issues/QX-MODERATOR/drive-scraper)](https://github.com/QX-MODERATOR/drive-scraper/issues)

Drive Scraper turns public Google Drive folder and file links into clean, exportable metadata. This repository is the production monorepo for the React frontend, Express backend, Docker setup, CI workflows, documentation, and project branding.

## Features

- Extract file names, IDs, MIME types, view links, and download links from public Drive folders.
- Supports public folder URLs, folder IDs, and direct file links.
- React + Vite frontend with a focused extraction workflow.
- Express + TypeScript backend with validation, CORS controls, rate limiting, and Excel export.
- Environment-driven configuration for local, Docker, and production deployments.
- Production Dockerfiles and root Docker Compose orchestration.
- GitHub Actions CI, Dependabot, issue templates, release workflow, and community files.

## Screenshots

| Main page | Results |
| --- | --- |
| ![Main page](assets/screenshots/main-page.svg) | ![Results](assets/screenshots/results.svg) |

| Dashboard | API example |
| --- | --- |
| ![Dashboard](assets/screenshots/dashboard.svg) | ![API example](assets/screenshots/api-example.svg) |

Additional placeholders live in `assets/screenshots/` and can be replaced with live captures before a public release.

## Architecture

```mermaid
flowchart LR
  User["Browser"] --> Frontend["React frontend"]
  Frontend -->|POST /api/extract| Backend["Express API"]
  Backend -->|authenticated request| AppsScript["Google Apps Script"]
  AppsScript --> Drive["Google Drive"]
  Backend -->|JSON metadata| Frontend
  Backend -->|XLSX file| Export["/api/export"]
```

The frontend never stores secrets. It only calls the backend API. The backend owns request validation, Google service account authentication, Apps Script integration, and export generation.

## Folder Structure

```text
.
├── assets/
│   ├── icons/
│   ├── logo/
│   └── screenshots/
├── backend/
│   ├── src/
│   ├── Dockerfile
│   └── .env.example
├── docs/
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .env.example
├── scripts/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── docker-compose.yml
├── package.json
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

## Requirements

- Node.js 20+
- npm 10+
- Docker Desktop, optional
- Google Apps Script web app URL
- Apps Script shared secret
- Google service account credentials

## Installation

```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit the environment files before running the app against real Google Drive data.

## Development

```bash
npm run dev
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- Health check: `http://localhost:4000/api/health`

Root commands:

```bash
npm run build
npm run lint
npm run test
npm run format
npm run clean
npm run docker:up
npm run docker:down
```

## Environment Variables

### Backend

| Name | Required | Description |
| --- | --- | --- |
| `NODE_ENV` | No | Use `production` in deployed environments. |
| `PORT` | No | Backend port. Defaults to `4000`. |
| `FRONTEND_URL` | No | Comma-separated allowed browser origins for CORS. |
| `APPS_SCRIPT_WEB_APP_URL` | Yes | Google Apps Script web app endpoint. |
| `APPS_SCRIPT_SECRET` | Yes | Shared secret sent to Apps Script. |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | One auth option required | Inline JSON service account credentials. |
| `GOOGLE_APPLICATION_CREDENTIALS` | One auth option required | Path to a service account JSON file. |

### Frontend

| Name | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Recommended | Backend origin, for example `http://localhost:4000`. Leave empty only when using the Vite dev proxy or same-origin production routing. |
| `VITE_BACKEND_PROXY_TARGET` | No | Dev-only proxy target. Defaults to `http://localhost:4000`. |

## Docker

Create `backend/.env`, then run:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:8080`
- Backend: `http://localhost:4000`

For production-like builds, set the browser-visible API origin before building:

```bash
VITE_API_BASE_URL=https://api.example.com docker compose up --build
```

## Production

1. Build the backend: `npm run build --workspace backend`.
2. Build the frontend with the production API origin:
   `VITE_API_BASE_URL=https://api.example.com npm run build --workspace frontend`.
3. Deploy `backend/dist` with production dependencies and backend environment variables.
4. Serve `frontend/dist` from a static host, CDN, or the included Nginx image.
5. Set `FRONTEND_URL` on the backend to the exact frontend origin.

## API

### `GET /api/health`

Returns:

```json
{
  "status": "ok"
}
```

### `POST /api/extract`

Request:

```json
{
  "folderUrl": "https://drive.google.com/drive/folders/..."
}
```

Success response:

```json
{
  "folderId": "...",
  "source": "public",
  "files": [
    {
      "id": "...",
      "name": "example.pdf",
      "mimeType": "application/pdf",
      "viewUrl": "https://drive.google.com/file/d/.../view",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=..."
    }
  ]
}
```

### `POST /api/export`

Accepts a `files` array and returns an `.xlsx` file.

More detail is available in [docs/api.md](docs/api.md).

## Frontend Overview

The frontend is a Vite React app in `frontend/`. It contains the Drive link form, extraction flow, result rendering, and browser-side export affordances.

## Backend Overview

The backend is an Express API in `backend/`. It validates Drive links, applies rate limits, calls the configured Apps Script endpoint with Google service account authentication, and returns normalized metadata.

## Technologies

- React 19
- Vite
- TypeScript
- Express
- Google APIs
- xlsx
- Docker
- GitHub Actions

## Configuration

- Keep secrets in `backend/.env` or your deployment secret manager.
- Keep frontend public configuration in `frontend/.env`.
- Do not commit `.env` files or Google service account JSON files.
- Use `FRONTEND_URL` to restrict browser origins in production.

## FAQ

**Does Drive Scraper bypass Google Drive permissions?**  
No. It works with publicly accessible files and folders that the configured backend integration can read.

**Can I deploy frontend and backend separately?**  
Yes. Set `VITE_API_BASE_URL` to the backend origin and `FRONTEND_URL` to the frontend origin.

**Why does extraction fail locally?**  
Most local failures are missing Apps Script or Google service account credentials. Check `backend/.env`.

## Troubleshooting

- Frontend cannot reach backend: verify `VITE_API_BASE_URL` and restart Vite.
- Browser CORS error: set `FRONTEND_URL` to the exact frontend origin.
- Backend startup/extraction error: verify `APPS_SCRIPT_WEB_APP_URL`, `APPS_SCRIPT_SECRET`, and one Google credential option.
- Docker frontend calls the wrong API: rebuild with the correct `VITE_API_BASE_URL`.
- CI install fails: run `npm install` locally and commit the root `package-lock.json`.

## Roadmap

- Add automated end-to-end tests for the extraction workflow.
- Add CSV and JSON export formats.
- Add saved extraction history for self-hosted deployments.
- Replace placeholder screenshots with release-quality captures.
- Add deployment examples for Render, Railway, Fly.io, and Vercel.

## Release Notes

See [CHANGELOG.md](CHANGELOG.md). The first monorepo release is prepared as `v1.0.0`.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup and pull request guidance.

## Security

Read [SECURITY.md](SECURITY.md) before reporting vulnerabilities. Never open public issues containing secrets.

## Credits

Created and maintained by QX-MODERATOR. The project combines the original Drive Scraper UI and backend repositories into one production-ready monorepo.

## License

MIT. See [LICENSE](LICENSE).
