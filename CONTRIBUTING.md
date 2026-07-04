# Contributing

Thanks for helping improve Drive Scraper.

## Development Setup

```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run dev
```

## Pull Requests

- Keep changes focused and easy to review.
- Run `npm run lint` and `npm run build` before opening a pull request.
- Update documentation when behavior, configuration, or deployment steps change.
- Do not commit secrets, service account files, `.env` files, or generated dependency folders.

## Commit Style

Use concise conventional-style messages such as:

- `feat: add export endpoint`
- `fix: handle empty folder response`
- `docs: clarify docker setup`
- `chore: update ci workflow`
