# Agent notes for Instituto Forest Portal

This repository is the public web portal. Catalog YAML and dataset manifests are published by `forest-open-data-pipelines`. The portal reads published JSON from Supabase Storage and must not hardcode dataset arrays.

## Catalog and downloads

- Catalog SSOT is `catalog/open_data_catalog.json` in the `open-data` bucket.
- Dataset pages and `/api/v1` read `manifest.json` for each catalog entry.
- Download links must use the official `source_url`. Legacy `public_url` is normalized to `source_url` in `src/lib/openData/fetch.ts`.
- A catalog entry can be listed before its manifest is published. Dataset pages must still render catalog metadata and the official source link instead of returning HTTP 500.

## Commits and pull requests

Commit messages, pull request titles, and merge commit messages are lowercase.

Form: `dev: short phrase`, `docs: short phrase`, or `merge: short phrase`. Prefer `docs:` over `doc:`.

No uppercase letters. Do not append a pull request number such as `(#3)`.

## Checks

```bash
npm run lint
npx tsc --noEmit
```
