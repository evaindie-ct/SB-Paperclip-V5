---
schema: agentcompanies/v1
name: San Bernardo AI Company
slug: san-bernardo-ai-company
description: Paperclip company package for San Bernardo, a knitwear-first DTC fashion business.
goal: Build and operate San Bernardo as a premium Patagonia-inspired knitwear company selling in Europe and the UK.
worker_count_lossless: 36
worker_count_importable_default: 35
runtime_version: v4
---

# San Bernardo AI Company — Paperclip Runtime v4

This package is a Paperclip-ready runtime package for San Bernardo.

## Source of truth

The full uploaded manual is preserved exactly in:

- `original/san-bernardo-paperclip-final-clean-operating-manual-with-diagram-and-librarian.md`
- `companies/san-bernardo-ai-company/original/san-bernardo-paperclip-final-clean-operating-manual-with-diagram-and-librarian.md`

## Runtime package contents

- `AGENTS.md` — company org chart and roster
- `agents/<slug>/AGENTS.md` — Paperclip agent card with runtime fields
- `agents/<slug>/instructions.md` — markdown instructions used by process adapters
- `agents/<slug>/runtime.json` — machine-readable per-worker runtime config
- `runtime/paperclip-runtime-manifest.importable-35.json` — default Paperclip seed manifest
- `runtime/paperclip-runtime-manifest.full-36.json` — lossless manifest including Human Owner
- `runtime/paperclip-runtime-manifest.hermes-local-optional-36.json` — optional Hermes adapter overlay
- `GOALS.md`, `PROJECTS.md`, `TASKS.md` — initial alignment layer
- `source-packs/`, `operating-system/`, `prompts/`, `queues/`, `vat-spain-netherlands-engine/`

## Safe default

Heartbeats are intentionally disabled in every worker until you confirm:

1. Paperclip import worked.
2. Claude/Codex/Hermes adapters resolve.
3. Secrets are configured.
4. Budgets are acceptable.
5. You manually approve first run.
