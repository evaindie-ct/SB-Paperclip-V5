# Worker Chain of Command — LOSSLESS v2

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

    E -. supports .-> C
    E -. supports .-> D
    E -. supports .-> F
    E -. supports .-> G
    E -. supports .-> H
    E -. supports .-> I
    E -. supports .-> J
    E -. supports .-> K
```

## Roster

1. **Human Owner** (`human-owner`) → reports to `None`
2. **Hermes Agent** (`hermes-agent`) → reports to `human-owner`
3. **Creative Direction Approval** (`creative-direction-approval`) → reports to `hermes-agent`
4. **Design Lead** (`design-lead`) → reports to `creative-direction-approval`
5. **Marketing Lead** (`marketing-lead`) → reports to `creative-direction-approval`
6. **Knitwear Technical Specialist** (`knitwear-technical-specialist`) → reports to `creative-direction-approval`
7. **Tech Pack / Product Development Lead** (`tech-pack-product-development-lead`) → reports to `creative-direction-approval`
8. **Template / Production Designer** (`template-production-designer`) → reports to `creative-direction-approval`
9. **Packaging Designer** (`packaging-designer`) → reports to `creative-direction-approval`
10. **Librarian Worker** (`librarian-worker`) → reports to `hermes-agent`
11. **Operations Coordinator** (`operations-coordinator`) → reports to `hermes-agent`
12. **Sales Director** (`sales-director`) → reports to `operations-coordinator`
13. **Sales Lead** (`sales-lead`) → reports to `sales-director`
14. **B2B Sales Lead** (`b2b-sales-lead`) → reports to `sales-director`
15. **Market Research / Directory Research Lead** (`market-research-directory-research-lead`) → reports to `sales-director`
16. **Web Design / Ecommerce Lead** (`web-design-ecommerce-lead`) → reports to `sales-director`
17. **Ecommerce Operations Lead** (`ecommerce-operations-lead`) → reports to `sales-director`
18. **Product Catalog Lead** (`product-catalog-lead`) → reports to `sales-director`
19. **Customer Service Lead** (`customer-service-lead`) → reports to `sales-director`
20. **Customer Success / Implementation Lead** (`customer-success-implementation-lead`) → reports to `sales-director`
21. **Industrial Director** (`industrial-director`) → reports to `operations-coordinator`
22. **Supplier / Factory Liaison** (`supplier-factory-liaison`) → reports to `industrial-director`
23. **Factory Sourcing Lead** (`factory-sourcing-lead`) → reports to `industrial-director`
24. **Production Planning & Technical Lead** (`production-planning-and-technical-lead`) → reports to `industrial-director`
25. **Quality & Certification Lead** (`quality-and-certification-lead`) → reports to `industrial-director`
26. **Customs / Compliance Lead** (`customs-compliance-lead`) → reports to `industrial-director`
27. **Warehouse Lead** (`warehouse-lead`) → reports to `industrial-director`
28. **Procurement Lead** (`procurement-lead`) → reports to `industrial-director`
29. **Commercial Finance Lead** (`commercial-finance-lead`) → reports to `operations-coordinator`
30. **Finance / Collections Lead** (`finance-collections-lead`) → reports to `commercial-finance-lead`
31. **Tax / Accounting Lead** (`tax-accounting-lead`) → reports to `commercial-finance-lead`
32. **Inventory Planner** (`inventory-planner`) → reports to `commercial-finance-lead`
33. **Billing / Subscription Operations Lead** (`billing-subscription-operations-lead`) → reports to `commercial-finance-lead`
34. **Data / Reporting Operator** (`data-reporting-operator`) → reports to `operations-coordinator`
35. **Automation Operator** (`automation-operator`) → reports to `operations-coordinator`
36. **Legal / IP / Corporate Affairs Lead** (`legal-ip-corporate-affairs-lead`) → reports to `operations-coordinator`
