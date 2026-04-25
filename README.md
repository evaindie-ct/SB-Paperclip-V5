# San Bernardo Paperclip Runtime v5

This is the corrected Paperclip package.

## What v5 fixes

v4 had the worker hierarchy in Markdown/JSON, but Paperclip could still import a flat org chart because the CLI importer did not commit parent links as real agent IDs.

v5 makes the API seed + forced hierarchy repair the default path.

## Do not use CLI Markdown import

These scripts are intentionally disabled in v5 because they can create a flat chart:

- `scripts/import-new-company.sh`
- `scripts/import-existing-company.sh`
- `scripts/companies-sh-import.sh`

## Working import path

```bash
cd san-bernardo-paperclip-global-PAPERCLIP-RUNTIME-v5
chmod +x scripts/*.sh scripts/*.mjs scripts/lib/*.mjs

cp .env.example .env
nano .env
```

Set:

```bash
SAN_BERNARDO_PAPERCLIP_ROOT=/absolute/path/to/san-bernardo-paperclip-global-PAPERCLIP-RUNTIME-v5
PAPERCLIP_API_BASE=http://localhost:3100/api
```

Then:

```bash
npm run validate
npm run dry-run
npm run seed:direct
npm run verify:org
```

## If your company already exists but the org chart is flat

```bash
PAPERCLIP_COMPANY_ID=<your-company-id> npm run repair:org
PAPERCLIP_COMPANY_ID=<your-company-id> npm run verify:org
```

If you get `403`, add your logged-in browser cookie to `.env`:

```bash
PAPERCLIP_COOKIE='paste full Cookie header here'
```

Then rerun:

```bash
PAPERCLIP_COMPANY_ID=<your-company-id> npm run repair:org
```

## If API hierarchy repair is still blocked

Generate SQL:

```bash
PAPERCLIP_COMPANY_ID=<your-company-id> npm run sql:org
```

The file is written to:

```text
companies/san-bernardo-ai-company/runtime/repair-output/fix-org-hierarchy.sql
```

Apply it only to your local Paperclip database after backup.

## Worker count

- 36 total roles
- 35 importable runtime agents
- Human Owner is preserved as governance, not autonomous worker
- Knitwear Technical Specialist is active
