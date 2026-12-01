# Admin Web — Offline Package Monitoring

Route: `/offline-packages` under **Content**.

The Backend worker automatically discovers eligible POIs and narration content,
builds or rebuilds packages by Region + Language, and publishes releases.
Categories are derived from package items and used for filtering, not manual
scope creation. The Web module is read-only: no create, register, build or publish
action is exposed.

## Backend API

- `GET /api/v1/admin/offline/packages` (Bearer token, all pages): package
  versions, status, region/language IDs, included_category_ids and checksums.
- `GET /api/v1/admin/offline/packages/{package_id}/items` (Bearer token):
  membership POI/content/audio, displayed in the details sheet.
- `GET /api/v1/catalog/regions`, `/languages`, `/categories`:
  labels for filters and details.

## Local checks

```bash
npm ci
npm run typecheck
npm run lint
npm run dev
```

After login, visit `http://localhost:3000/offline-packages`.
Set `BACKEND_API_URL=http://localhost:8000/api/v1` or the reachable API origin.

Verify that Refresh, summary cards, search, region/language/category/status filters,
pagination and package details work; expired tokens and API failures are shown;
no create button or scope form is present and no scope-registration POST is sent.
Check both English and Vietnamese labels.
