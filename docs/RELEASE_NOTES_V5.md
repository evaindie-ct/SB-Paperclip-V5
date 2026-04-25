# v5 Release Notes

## Reason for v5

v4 could still produce a flat Paperclip org chart because Paperclip's company/Markdown importer did not reliably commit `reports_to` parent links.

## Fix

- Added forced org hierarchy repair through API parent-ID patching.
- Added existing-company org repair.
- Added hierarchy verification.
- Disabled risky CLI Markdown import scripts.
- Added SQL fallback generator for local DB repair.
- Made `npm run seed:direct` the correct default path.

## Main command

```bash
npm run seed:direct
npm run verify:org
```

## Existing flat company

```bash
PAPERCLIP_COMPANY_ID=<id> npm run repair:org
```
