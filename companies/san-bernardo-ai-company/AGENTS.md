---
schema: agentcompanies/v1
runtime_version: v4
source_manual: original/san-bernardo-paperclip-final-clean-operating-manual-with-diagram-and-librarian.md
worker_count_lossless: 36
worker_count_importable_default: 35
default_manifest: runtime/paperclip-runtime-manifest.importable-35.json
---

# San Bernardo Agents — Paperclip Runtime v4

## Chain of command

```mermaid
flowchart TD
    A[Human Owner] --> B[Hermes Agent]
    B --> C[Creative Direction Approval]
    B --> D[Operations Coordinator]
    B --> E[Librarian Worker]

    C --> C1[Design Lead]
    C --> C2[Marketing Lead]
    C --> C3[Knitwear Technical Specialist]
    C --> C4[Tech Pack / Product Development Lead]
    C --> C5[Template / Production Designer]
    C --> C6[Packaging Designer]

    D --> F[Sales Director]
    D --> G[Industrial Director]
    D --> H[Commercial Finance Lead]
    D --> I[Data / Reporting Operator]
    D --> J[Automation Operator]
    D --> K[Legal / IP / Corporate Affairs Lead]

    F --> F1[Sales Lead]
    F --> F2[B2B Sales Lead]
    F --> F3[Market Research / Directory Research Lead]
    F --> F4[Web Design / Ecommerce Lead]
    F --> F5[Ecommerce Operations Lead]
    F --> F6[Product Catalog Lead]
    F --> F7[Customer Service Lead]
    F --> F8[Customer Success / Implementation Lead]

    G --> G1[Supplier / Factory Liaison]
    G --> G2[Factory Sourcing Lead]
    G --> G3[Production Planning & Technical Lead]
    G --> G4[Quality & Certification Lead]
    G --> G5[Customs / Compliance Lead]
    G --> G6[Warehouse Lead]
    G --> G7[Procurement Lead]

    H --> H1[Finance / Collections Lead]
    H --> H2[Tax / Accounting Lead]
    H --> H3[Inventory Planner]
    H --> H4[Billing / Subscription Operations Lead]

    E -. source support .-> C
    E -. source support .-> D
    E -. source support .-> F
    E -. source support .-> G
    E -. source support .-> H
    E -. source support .-> I
    E -. source support .-> J
    E -. source support .-> K
```

## Worker roster

| # | Worker | Slug | Reports to | Paperclip parent | Adapter | Model | Budget cents | Heartbeat |
|---:|---|---|---|---|---|---|---:|---|
| 1 | Human Owner | `human-owner` | `none` | `none` | `external_human` | `claude-opus-4-7` | 0 | `False` |
| 2 | Hermes Agent | `hermes-agent` | `human-owner` | `none` | `claude_local` | `claude-opus-4-7` | 10000 | `False` |
| 3 | Creative Direction Approval | `creative-direction-approval` | `hermes-agent` | `hermes-agent` | `claude_local` | `claude-opus-4-7` | 7500 | `False` |
| 4 | Design Lead | `design-lead` | `creative-direction-approval` | `creative-direction-approval` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 5 | Marketing Lead | `marketing-lead` | `creative-direction-approval` | `creative-direction-approval` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 6 | Knitwear Technical Specialist | `knitwear-technical-specialist` | `creative-direction-approval` | `creative-direction-approval` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |
| 7 | Tech Pack / Product Development Lead | `tech-pack-product-development-lead` | `creative-direction-approval` | `creative-direction-approval` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |
| 8 | Template / Production Designer | `template-production-designer` | `creative-direction-approval` | `creative-direction-approval` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 9 | Packaging Designer | `packaging-designer` | `creative-direction-approval` | `creative-direction-approval` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 10 | Librarian Worker | `librarian-worker` | `hermes-agent` | `hermes-agent` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 11 | Operations Coordinator | `operations-coordinator` | `hermes-agent` | `hermes-agent` | `claude_local` | `claude-sonnet-4-6` | 5000 | `False` |
| 12 | Sales Director | `sales-director` | `operations-coordinator` | `operations-coordinator` | `claude_local` | `claude-sonnet-4-6` | 5000 | `False` |
| 13 | Sales Lead | `sales-lead` | `sales-director` | `sales-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 14 | B2B Sales Lead | `b2b-sales-lead` | `sales-director` | `sales-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 15 | Market Research / Directory Research Lead | `market-research-directory-research-lead` | `sales-director` | `sales-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 16 | Web Design / Ecommerce Lead | `web-design-ecommerce-lead` | `sales-director` | `sales-director` | `codex_local` | `gpt-5.5` | 3500 | `False` |
| 17 | Ecommerce Operations Lead | `ecommerce-operations-lead` | `sales-director` | `sales-director` | `codex_local` | `gpt-5.5` | 3500 | `False` |
| 18 | Product Catalog Lead | `product-catalog-lead` | `sales-director` | `sales-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 19 | Customer Service Lead | `customer-service-lead` | `sales-director` | `sales-director` | `claude_local` | `claude-haiku-4-5-20251001` | 1500 | `False` |
| 20 | Customer Success / Implementation Lead | `customer-success-implementation-lead` | `sales-director` | `sales-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 21 | Industrial Director | `industrial-director` | `operations-coordinator` | `operations-coordinator` | `claude_local` | `claude-opus-4-7` | 7500 | `False` |
| 22 | Supplier / Factory Liaison | `supplier-factory-liaison` | `industrial-director` | `industrial-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 23 | Factory Sourcing Lead | `factory-sourcing-lead` | `industrial-director` | `industrial-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 24 | Production Planning & Technical Lead | `production-planning-and-technical-lead` | `industrial-director` | `industrial-director` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |
| 25 | Quality & Certification Lead | `quality-and-certification-lead` | `industrial-director` | `industrial-director` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |
| 26 | Customs / Compliance Lead | `customs-compliance-lead` | `industrial-director` | `industrial-director` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |
| 27 | Warehouse Lead | `warehouse-lead` | `industrial-director` | `industrial-director` | `claude_local` | `claude-haiku-4-5-20251001` | 1500 | `False` |
| 28 | Procurement Lead | `procurement-lead` | `industrial-director` | `industrial-director` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 29 | Commercial Finance Lead | `commercial-finance-lead` | `operations-coordinator` | `operations-coordinator` | `claude_local` | `claude-opus-4-7` | 7500 | `False` |
| 30 | Finance / Collections Lead | `finance-collections-lead` | `commercial-finance-lead` | `commercial-finance-lead` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 31 | Tax / Accounting Lead | `tax-accounting-lead` | `commercial-finance-lead` | `commercial-finance-lead` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |
| 32 | Inventory Planner | `inventory-planner` | `commercial-finance-lead` | `commercial-finance-lead` | `claude_local` | `claude-sonnet-4-6` | 3500 | `False` |
| 33 | Billing / Subscription Operations Lead | `billing-subscription-operations-lead` | `commercial-finance-lead` | `commercial-finance-lead` | `claude_local` | `claude-haiku-4-5-20251001` | 1500 | `False` |
| 34 | Data / Reporting Operator | `data-reporting-operator` | `operations-coordinator` | `operations-coordinator` | `claude_local` | `claude-haiku-4-5-20251001` | 1500 | `False` |
| 35 | Automation Operator | `automation-operator` | `operations-coordinator` | `operations-coordinator` | `codex_local` | `gpt-5.5` | 5000 | `False` |
| 36 | Legal / IP / Corporate Affairs Lead | `legal-ip-corporate-affairs-lead` | `operations-coordinator` | `operations-coordinator` | `claude_local` | `claude-opus-4-7` | 6000 | `False` |

## Runtime notes

- `Human Owner` is preserved as governance/source node but excluded from default importable API seed.
- Paperclip import root is `Hermes Agent`.
- Heartbeats are disabled by default.
- Every worker has:
  - `capabilities`
  - `adapterType`
  - `adapterConfig`
  - `contextMode`
  - `budgetMonthlyCents`
  - `heartbeatSchedule`
  - `tools`
  - `permissions`
  - `instructions.md`
  - `runtime.json`
