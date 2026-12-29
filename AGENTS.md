# Agent notes for Instituto Forest Portal

This repository is the public web portal. Catalog YAML and dataset manifests are published by `forest-open-data-pipelines`. The portal reads published JSON from Supabase Storage and must not hardcode dataset arrays.

## Catalog and downloads

- Catalog SSOT is `catalog/open_data_catalog.json` in the `open-data` bucket.
- Dataset pages and `/api/v1` read `manifest.json` for each catalog entry.
- Download links must use the official `source_url`. Legacy `public_url` is normalized to `source_url` in `src/lib/openData/fetch.ts`.
- A catalog entry can be listed before its manifest is published. Dataset pages must still render catalog metadata and the official source link instead of returning HTTP 500.

## Commit messages

Use a lowercase prefix, a colon, a space, and a short English phrase. Prefer `docs:` over `doc:`. Do not use uppercase letters in the commit message.

Examples: `dev: short phrase`, `docs: short phrase`, `merge: short phrase`.

## Checks

```bash
npm run lint
npx tsc --noEmit
```
