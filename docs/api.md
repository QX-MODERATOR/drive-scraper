# API Reference

Base URL is configured with `VITE_API_BASE_URL` in the frontend.

## `GET /api/health`

Returns service health.

```json
{
  "status": "ok"
}
```

## `POST /api/extract`

Request:

```json
{
  "folderUrl": "https://drive.google.com/drive/folders/example"
}
```

Response:

```json
{
  "folderId": "example",
  "source": "public",
  "files": [
    {
      "id": "file-id",
      "name": "Example.pdf",
      "mimeType": "application/pdf",
      "viewUrl": "https://drive.google.com/file/d/file-id/view",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=file-id"
    }
  ]
}
```

## `POST /api/export`

Accepts a `files` array using the same shape returned by `/api/extract` and returns an `.xlsx` file.
