#!/usr/bin/env bash
set -euo pipefail
cat <<'EOF'
STOP: this CLI Markdown import path is disabled in v5.

Reason:
Paperclip imported the workers but left the org chart flat because Markdown/frontmatter reporting links were not committed as real parent IDs.

Use the working path instead:

  npm run dry-run
  npm run seed:direct
  npm run verify:org

For an already-flat company:

  PAPERCLIP_COMPANY_ID=<id> npm run repair:org
  npm run verify:org

If API repair is blocked by board/admin auth, set PAPERCLIP_COOKIE in .env or use the generated SQL file:
  companies/san-bernardo-ai-company/runtime/repair-output/fix-org-hierarchy.sql
EOF
exit 2
