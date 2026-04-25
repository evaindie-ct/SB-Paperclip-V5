#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

paperclipai company import \
  --from ./companies/san-bernardo-ai-company \
  --target new \
  --new-company-name "San Bernardo AI Company" \
  --include company,agents,skills,projects,tasks \
  --dry-run
