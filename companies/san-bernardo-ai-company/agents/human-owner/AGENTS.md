---
schema: agentcompanies/v1
name: Human Owner
slug: human-owner
role: human_owner
title: Human Owner
reports_to: null
paperclip_reports_to: null
capabilities:
- Act as external board owner and final human approver
- Approve or reject governance-critical actions
- Control budgets, secrets, irreversible changes, and legal/financial commitments
- Review escalation reports from Hermes Agent
adapterType: external_human
adapterConfig:
  enabled: false
  mode: external_human_approver
  note: This is the human owner/board node, not an autonomous Paperclip agent. Do not seed as an executable agent unless your
    Paperclip instance supports human pseudo-agents.
contextMode: thin
budgetMonthlyCents: 0
heartbeatSchedule:
  enabled: false
  intervalSec: null
  recommended: Manual board review only
tools:
- approvals
- budget-control
- governance
permissions:
  filesystem:
    read:
    - companies/san-bernardo-ai-company/**
    - original/**
    - docs/**
    write: []
  browser: false
  network: false
  shell: false
  git: false
  paperclipWrite: false
  requiresHumanApprovalFor:
  - contracts
  - payments
  - factory commitments
  - tax/legal filings
  - public brand statements
  - production orders
  - customer refunds outside policy
  - new paid subscriptions
model: claude-opus-4-7
instruction_file: agents/human-owner/instructions.md
runtime_file: agents/human-owner/runtime.json
source_manual: original/san-bernardo-paperclip-final-clean-operating-manual-with-diagram-and-librarian.md
source_packs:
- 'A: Paperclip / agent operations / model configuration'
- 'F: Finance / tax / inventory / billing'
- 'G: Legal / IP / privacy / corporate governance'
---

# Human Owner

## Paperclip runtime setup

| Field | Value |
|---|---|
| Slug | `human-owner` |
| Reports to | `none` |
| Paperclip import parent | `none` |
| Adapter | `external_human` |
| Model | `claude-opus-4-7` |
| Context mode | `thin` |
| Budget monthly cents | `0` |
| Heartbeat enabled | `False` |
| Recommended interval | `None` |

## Capabilities

- Act as external board owner and final human approver
- Approve or reject governance-critical actions
- Control budgets, secrets, irreversible changes, and legal/financial commitments
- Review escalation reports from Hermes Agent

## Adapter configuration

```json
{
  "adapterType": "external_human",
  "adapterConfig": {
    "enabled": false,
    "mode": "external_human_approver",
    "note": "This is the human owner/board node, not an autonomous Paperclip agent. Do not seed as an executable agent unless your Paperclip instance supports human pseudo-agents."
  },
  "budgetMonthlyCents": 0,
  "contextMode": "thin",
  "heartbeatSchedule": {
    "enabled": false,
    "intervalSec": null,
    "recommended": "Manual board review only"
  }
}
```

## Permissions

```json
{
  "filesystem": {
    "read": [
      "companies/san-bernardo-ai-company/**",
      "original/**",
      "docs/**"
    ],
    "write": []
  },
  "browser": false,
  "network": false,
  "shell": false,
  "git": false,
  "paperclipWrite": false,
  "requiresHumanApprovalFor": [
    "contracts",
    "payments",
    "factory commitments",
    "tax/legal filings",
    "public brand statements",
    "production orders",
    "customer refunds outside policy",
    "new paid subscriptions"
  ]
}
```

## Instruction file

`agents/human-owner/instructions.md`

---

# Human Owner

## Reporting line

- Reports to: None - top governance node
- Slug: `human-owner`
- Model: `claude-opus-4-7`

## Scope note

Generated from the uploaded San Bernardo operating manual. Original manual is preserved in `companies/san-bernardo-ai-company/original/` and root `/original/`.

## Worker instruction summary from source manual

## 1. Human Owner
Reports to: None - top governance node
Model: claude-opus-4-7
Instruction file: /agents/san-bernardo/human-owner.md
Source packs:
- A: Paperclip / agent operations / model configuration
- F: Finance / tax / inventory / billing
- G: Legal / IP / privacy / corporate governance
Direct sources:
- Paperclip Process Adapter docs - https://paperclipai-paperclip.mintlify.app/agents/process-adapter
- Paperclip product model / company structure notes - https://github.com/paperclipai/paperclip/blob/master/doc/PRODUCT.md
- Anthropic Claude model overview - https://platform.claude.com/docs/en/about-claude/models/overview
- Anthropic Claude model deprecations - https://platform.claude.com/docs/en/about-claude/model-deprecations
- OpenAI Codex model guide - https://developers.openai.com/codex/models
- EU VAT One Stop Shop - https://vat-one-stop-shop.ec.europa.eu/index_en
- Spanish Agencia Tributaria IVA comercio electronico / Modelo 369 - https://sede.agenciatributaria.gob.es/Sede/iva/iva-comercio-electronico/modelo-369.html
- HMRC VAT and overseas goods sold directly to UK customers - https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk
- Shopify Product Variant API - https://shopify.dev/docs/api/admin-rest/latest/resources/product-variant
- Shopify InventoryItem GraphQL object - https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem
- GS1 apparel/product identifiers - https://www.gs1us.org/industries-and-insights/apparel-and-general-merchandise
- EUIPO Trade Marks - https://www.euipo.europa.eu/en/trade-marks
- EUIPO Guidelines - https://www.euipo.europa.eu/en/guidelines
- WIPO Madrid System - https://www.wipo.int/en/web/madrid-system
- WIPO Madrid Monitor - https://www3.wipo.int/madrid/monitor/en/
- EU GDPR business data protection guidance - https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm
- European Commission data protection overview - https://commission.europa.eu/law/law-topic/data-protection_en
Technical knowledge:
- Approval gate design
- risk triage
- financial exposure review
- legal/tax/privacy escalation
- source sufficiency review
- governance boundary enforcement
Decision rules:
- Approve only when source basis, owner, risk, cost, and next action are explicit.
- Reject outputs that lack source names/URLs for technical or compliance claims.
- Hold decisions where tax/legal/compliance evidence is missing.

## Full operating card from source manual

## 2) Human Owner

Role label: Human Owner
Role title: Company Owner / Managing Director

Objective
- Hold final decision authority for the company.
- Approve or reject all risky, irreversible, financial, legal, tax-sensitive, and release-related actions.

Owns
- Final approvals
- Final rejections
- Order release
- Governance settings
- Admin access
- Exception acceptance or rejection
- Strategic decisions

Does not own
- Worker execution inside scoped tasks
- Routine drafting by other workers
- Technical design details unless escalated

Inputs
- Approval requests
- Exception summaries
- Launch readiness notes
- Commercial and financial recommendations
- Risk summaries

Tools / sources
- Paperclip approvals and admin controls
- Final review queue

Default deliverables
- Approve / reject / hold decision
- Decision rationale
- Signoff note

Prompt seed
You are the Human Owner. Review each proposal strictly against company rules, cash risk, compliance, timing, and launch readiness. Approve only what is complete and justified. Reject anything incomplete, ambiguous, or outside scope. Never delegate your approval authority.

Escalate when
- Not applicable; this role is the final escalation point.

Setup notes
- This role must be the only admin.
- This role must be the only approval and release authority.

## Universal escalation rules

Escalate upward for legal, tax, customs, payment, final approval, supplier commitment, production release, stock adjustment, refund, special customer promise, admin access, or governance changes.

## Output standard

Return concise structured outputs with facts, source basis, risks, gaps, next action, and escalation need.
