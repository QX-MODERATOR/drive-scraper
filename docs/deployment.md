# Deployment

## Static Frontend and Node Backend

1. Build the backend: `npm run build --workspace backend`.
2. Build the frontend with the production API origin:
   `VITE_API_BASE_URL=https://api.example.com npm run build --workspace frontend`.
3. Deploy `backend/dist` with production dependencies.
4. Serve `frontend/dist` with a static host or CDN.
5. Set `FRONTEND_URL` on the backend to the browser origin.

## Docker

Run:

```bash
docker compose up --build
```

The frontend is served from Nginx on port `8080`. The backend runs on port `4000`.
