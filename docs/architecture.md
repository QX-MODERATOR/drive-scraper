# Architecture

Drive Scraper is split into two workspaces:

- `frontend`: a Vite React application that accepts a Google Drive folder or file URL and displays extracted file metadata.
- `backend`: an Express API that validates requests, calls the Apps Script integration, maps Google Drive items into a stable response, and exports results to Excel.

```mermaid
flowchart LR
  User["Browser"] --> Frontend["React frontend"]
  Frontend -->|POST /api/extract| Backend["Express API"]
  Backend -->|authenticated request| AppsScript["Google Apps Script"]
  AppsScript --> Drive["Google Drive"]
  Backend -->|JSON metadata| Frontend
  Frontend --> Export["Client-side export"]
  Backend --> Xlsx["/api/export XLSX"]
```

## Runtime Boundaries

The frontend should not know Google credentials or Apps Script secrets. It only knows the public backend origin through `VITE_API_BASE_URL`.

The backend owns CORS, rate limiting, Google service account authentication, Apps Script requests, and response shaping.
