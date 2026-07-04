# Changelog

All notable changes to this project will be documented in this file.

This project follows semantic versioning.

## v1.0.0 - Initial Monorepo Release

### Features

- Merged the frontend and backend into one npm workspace monorepo.
- Added root development, build, lint, clean, Docker, and preview commands.
- Added Dockerfiles and a root Docker Compose setup.
- Added GitHub Actions CI for install, lint, and build validation.
- Added environment examples for both services.
- Added health check endpoint for the backend.
- Added open-source community files, issue templates, and release metadata.
- Added a complete branding package under `assets/logo/`.

### Improvements

- Moved hardcoded deployment URLs into environment configuration.
- Removed duplicate READMEs, lockfiles, Vite sample assets, and nested Git repositories.
- Standardized package names under the `@drive-scraper/*` workspace scope.

### Breaking Changes

- The frontend and backend are now developed from the monorepo root.
- The root repository is the primary repository; the old standalone repositories are superseded.

### Known Issues

- Live Google Drive extraction requires valid Apps Script and Google service account credentials.
