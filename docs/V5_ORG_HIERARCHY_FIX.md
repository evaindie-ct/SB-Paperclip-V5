# v5 Org Hierarchy Fix

## Problem

Paperclip CLI/company import can create all agents but leave the org chart flat because Markdown reporting links are not committed as actual parent IDs in the database.

## v5 solution

v5 uses API seed + forced post-creation hierarchy repair:

1. Create company.
2. Create agents in topological order.
3. Patch every child with its real parent agent ID.
4. Verify the hierarchy.
5. If API blocks the update, generate SQL to update `agents.reports_to` directly.

## Correct hierarchy root

`Human Owner` is governance only.

The importable root agent is:

```text
Hermes Agent
```

## Main commands

```bash
npm run seed:direct
npm run verify:org
```

For existing flat company:

```bash
PAPERCLIP_COMPANY_ID=<id> npm run repair:org
```

If blocked:

```bash
PAPERCLIP_COOKIE='...' PAPERCLIP_COMPANY_ID=<id> npm run repair:org
```

Fallback:

```bash
PAPERCLIP_COMPANY_ID=<id> npm run sql:org
```
