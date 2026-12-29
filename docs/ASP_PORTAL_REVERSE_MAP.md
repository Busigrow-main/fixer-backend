# Godrej ASP Portal → Fixxer ERP: reverse‑engineered map & build plan

**Source:** Godrej & Boyce "ASP Portal" (Salesforce Experience Cloud + Salesforce Field Service), reviewed read‑only on 25 Dec 2026 using the shop's own Authorised Service Partner (ASP) login (ASP: *Cool Air International*, code `3HX000109`).
**Purpose:** document how the portal works end‑to‑end so we can build the same capabilities into Fixxer's own ERP, with our own code and UI.
**Scope note:** this records *workflows, objects and field names* only. No customer names, addresses, phone numbers or appliance serial numbers were copied. We copy how the work flows, not their code, screens, wording or branding.

> The portal is Salesforce Field Service (FSL) configured for appliance after‑sales service. An ASP (a franchise repair shop) logs in to see the jobs routed to it by Godrej's call centre, schedule its technicians, record repairs, consume spare parts, and get paid a monthly settlement. Fixxer is both the "Godrej" (we generate the jobs) **and** the "ASP" (we do them), so we need both sides in one system.

---

## 1. Roles & hierarchy

The portal models a national service network. Top to bottom:

| Level | Meaning | Fixxer equivalent |
|---|---|---|
| **HO** | Head Office | Fixxer HQ / owner |
| **RSM** | Regional Service Manager | (not needed yet — single region) |
| **BSM** | Branch Service Manager | Branch manager (when multi‑branch) |
| **ASM** | Area Service Manager — **approves charges** | Ops/finance approver |
| **ASP / Franchisee** | The repair shop (owner login) | Fixxer itself / a Fixxer branch |
| **Service Resource** | A technician under the ASP | Fixxer technician (staff/partner) |
| **Contact** | Customer | Fixxer customer |

The logged‑in user is the **ASP owner**. Everything is scoped to the ASP: it only sees its own jobs, technicians, charges, payouts.

---

## 2. The 19 modules (full navigation)

| # | Menu item | Salesforce object / page | What it is |
|---|---|---|---|
| 1 | Home | Partner Central home | Welcome, lead inbox, articles |
| 2 | Dispatcher Console | FSL Gantt (`/dispatcher-console`) | Drag‑drop scheduling board + map |
| 3 | Service Appointment | `ServiceAppointment` | The scheduled visit (the "slot") |
| 4 | Work Order | `WorkOrder` + `WorkOrderLineItem` | The job itself + per‑appliance lines |
| 5 | Item Request | `ProductRequest` | Spare‑part requisition |
| 6 | Contact | `Contact` | Customers |
| 7 | Dashboard | Salesforce Dashboards | Native analytics |
| 8 | Orders | `Order` | Part purchase orders from branch |
| 9 | Reports | Salesforce Reports | Native report engine (KPIs below) |
| 10 | Service Audit Report | `Service_Audit_Report__c` | Quality audits (Call Audit / ASP Audit) |
| 11 | Spare Request and Consumed Items | custom page | Parts: requested vs consumed vs disputes |
| 12 | Product Replacement | custom page | Swap appliance instead of repair (DOA) |
| 13 | Payouts | `Payout__c` | **Monthly settlement statement** |
| 14 | Freight Orders | `Freight_Order__c` | Inbound spare‑part shipments to the ASP |
| 15 | Asset | `Asset` | Installed appliance base (serial + warranty) |
| 16 | Lead | `Lead` | Sales / leasing leads (upsell) |
| 17 | Call Pendency Dashboard | custom page | Pending‑call analytics, many filters |
| 18 | Service Request | `Case` | The customer complaint (no ASP access) |
| 19 | Charges | `Charge__c` | **Per‑call money line** feeding payout |

---

## 3. The end‑to‑end workflow

```mermaid
flowchart TD
    A[Customer calls Godrej call centre] --> B[Service Request / Case created<br/>SR type: Breakdown / Installation / PM / etc.]
    B --> C[Work Order created & routed to an ASP<br/>status: New]
    C --> D[Service Appointment created<br/>Earliest Start + Due Date window]
    D --> E[ASP owner opens Dispatcher Console<br/>assigns a technician = Service Resource]
    E --> F[Work Order: Assigned]
    F --> G[Technician visits<br/>Actual Start / geolocation logged]
    G --> H{Repair done?}
    H -- yes --> I[Record Action Code + spare parts consumed<br/>Work Order: Completed by technician]
    H -- no / not needed --> U[UPV — Unproductive Visit<br/>with UPV reason]
    I --> J[Generate Job Sheet<br/>customer completion code]
    J --> K[Charge raised per call<br/>rate by product + action code + visit category]
    K --> L[Central Validation by back office<br/>+ ASM approval of charge]
    L --> M[Charges aggregated into monthly Payout<br/>per ASP per month]
    M --> N[Payout approval workflow<br/>penalties & rejected charges deducted]
    N --> O[Settlement paid to ASP]
    I --> P{Part needed but not in van?}
    P -- yes --> Q[Item Request / Product Request<br/>source → destination location]
    Q --> R[Freight Order ships part to ASP]
    R --> G
```

**Status lifecycles observed**

- **Work Order:** `New → Assigned → In Progress → Completed by technician → Completed`; side‑exit `UPV`.
- **Service Appointment:** `Scheduled → (Dispatched) → (In Progress) → Completed`; plus `Cancelled` / UPV. Has reschedule + cancel actions, all back‑office ("(BO)") gated.
- **Charge:** `To Be Approved → (ASM approved) → costed → into Payout`; can be rejected or penalised.
- **Payout:** `Draft → Submit for Approval → Approved by Account Approval → Paid`.

```mermaid
flowchart LR
    N([New]) --> A([Assigned]) --> P([In Progress]) --> T([Completed by technician]) --> C([Completed])
    P -->|unproductive visit| U([UPV])
    U -->|revisit scheduled| A
```


---

## 4. Object model & key fields

### Service Appointment (the slot) — `ServiceAppointment`
Appointment Number · Parent Work Order · **Status** · Account (customer) · ASP Account · Service Request (link) · Service Request Type (Breakdown/Installation) · Customer Type · Product Category / Sub‑category · Address · **Earliest Start Permitted** · **Due Date** · **Scheduled Start / End** · **Actual Start / End** · **Logged‑in geolocation + time** · Technician Assigned (FSL) / (Non‑FSL) · Escalated · Delayed flag · Rescheduled flag + reason · Cancellation reason + remarks · UPV reason · Productive/Unproductive · Business Unit · Owner. Related: **Assigned Resources** (the technician).

### Work Order (the job) — `WorkOrder`
Work Order Number · Account · **Status** · Service Request · Franchisee/ASP · Service Request Type · **Visit Category** (Chargeable / in‑warranty) · Product Category / Sub‑category · **Action Code Group** · **Action Code** · Closing Indication · Priority · Customer Satisfaction · Description · Technician Remarks · Mobile Vans (bool) · Recovery (bool) · **Central Validation Status + Remark** · Branch Reply on Validation · Business Unit. Actions: Generate Job Sheet, Update Visit Category, Create New Service Appointment. Tabs: Guided Flow, Product Request Details, Non‑FSL (WhatsApp update). Related: **Work Order Line Items**.

### Work Order Line Item — `WorkOrderLineItem`
Line number · **Asset** (the appliance) · Status · **Asset in Warranty** (bool). One line per appliance serviced; warranty decided here.

### Charge (per‑call money) — `Charge__c`
Charge Name · **Charges Type** (e.g. Service Charges) · **Payout Type** (FCS / FPS) · **ASP/Tech Rate Entered** · **Amount** · Collection Amount · **Transportation (round‑trip)** · **Total** · Royalty Charge (bool) · Service Request Costed Date · Account · Work Order + Line Item · Service Request · Quantity · Service Request Type · **Visit Category** (Chargeable) · Product Category / Sub‑category · **Action Code Group / Value** · **Approval: Status / ASM Approval / Sub‑status / Remarks** · Cost Center (BU, Business Code, Account Ledger Code, Cost Center, Location Code).

### Payout (monthly settlement) — `Payout__c`
Payout Name (`<ASP code> FPS <YYYYMM>`) · Payout Number · ASP/Franchisee · ASP BP Code · Record Type (FPS) · **Payment Period** (month) · Year · Owner + Higher Manager + RSM + HO users · Vendor Request Id · Vendor Name · Transaction Type · Batch References · Header Text · Statement Id · **Approval Stage**. Sub‑reports: **FPS Report (appliances)**, **CSN Bifurcation**, **Rejected Charges**, **Penalty Report**. Actions: Submit for Approval, Create Lead.

### Asset (installed appliance) — `Asset`
Asset Name · Is Active · **Item Code** · **Serial Number** · Status · Account + Contact. The warranty base: a line item points at an Asset and inherits warranty.

### Product Request (spare requisition) — `ProductRequest`
PR number · Work Order + Line Item · **Source Location** · **Destination Location** · Service Request · Account · Last Modified. Backed by **Freight Orders** that physically ship the part.

### Supporting objects
- **Order** `Order`: Order Number, Logistics Company (Branch), Account, **Order Amount**, Start Date, Status — purchase of parts from the branch.
- **Service Audit Report** `Service_Audit_Report__c`: Id, ASP Account, **Audit Type** (Call Audit / ASP Audit) — quality audits.
- **Freight Order** `Freight_Order__c`: FO number — inbound part shipment tracking.
- **Lead** `Lead`: Name, Company, Phone, Email, Lead Status, Lead Number — upsell/leasing leads.
- **Service Request** `Case`: the customer complaint (owned by Godrej, ASP has no access).

---

## 5. Taxonomy captured (from Call Pendency Dashboard & records)

- **SR / call types:** Breakdown, Installation, PM Service (preventive maintenance), Dismantling, Site Inspection, Service Camp (+ more).
- **Product categories:** Air Conditioner, Air Cooler, Air Purifier, Chotukool, Deep Freezer, Dishwasher, Refrigerator, Washer/Washing Machine, Microwave, Visi Cooler, …
- **Product sub‑categories:** e.g. Window AC, Split AC, Split AC (Inverter), Cassette AC; Semi‑Automatic / Frost Free; etc.
- **Customer types:** Normal, Premium, VIP, Trade Partner, Retailer, Institution.
- **Visit category:** Chargeable vs in‑warranty (free). Drives whether a Charge is raised.
- **Action Code Group / Action Code:** structured fault+repair coding (e.g. "Regular‑H‑C", value "Closed"). This is the diagnosis/resolution code that also drives the payout rate.
- **UPV:** Unproductive Visit, with a reason — a visit that earns a reduced/zero charge.

## 6. KPIs the business tracks (from the Reports list)

Pending‑call **ageing** (and `> 30 days Pending Call`); **Open Call** MTD & yearly; **Status Call %**; **SDC/NDC** (Same‑Day / Next‑Day Closure); **NPS** and **CSN Satisfaction**; **CSN Bifurcation payout**; **Inflow & Pending** split by Breakdown vs Installation. These are the service‑level numbers Fixxer should be able to produce.

---

# Part II — deeper findings (second pass)

## A. The record chain is four linked objects, kept in sync

A single job is **four records**, shown on the Work Order's "Guided Flow" tab as a pipeline:

```mermaid
flowchart LR
    SR["Service Request<br/>(Case)<br/>Closed"] --> WO["Work Order<br/>Completed"]
    WO --> WOLI["Work Order<br/>Line Item<br/>Completed"]
    WOLI --> SA["Service<br/>Appointment<br/>Completed"]
```

- **Service Request (Case)** — the customer complaint. Created by the call centre (users like "IndoreGenesys Agent90"). The ASP can't open it directly, but it's the root.
- **Work Order** — the job routed to the ASP. Holds diagnosis/closure coding.
- **Work Order Line Item** — one per appliance; points at the **Asset** and carries the **in‑warranty** flag.
- **Service Appointment** — the scheduled visit (the slot) with the technician.

The technician/ASP updates status at the bottom (appointment) and a guided flow pushes it up the chain ("Update to WOLI", "Update to Service Appointments"). **Lesson for Fixxer:** our Booking already bundles all four; we don't need four objects, but we do need the *line‑item‑per‑appliance* layer so warranty and parts attach to a specific appliance, not the whole booking.

## B. How a Charge's amount is actually built (rate card)

Charges are per **Work Order Line Item** (per appliance). Observed live base rates (all *Service Charges*, payout type *FCS*, Breakdown):

| Product | Sub‑category | Work (action‑code group) | Base rate |
|---|---|---|---|
| Washer | Semi‑Automatic | Regular‑H‑C | ₹450 |
| Washer | Fully‑Auto Top Load | Regular‑H‑C | ₹550 |
| Washer | Fully‑Auto Front Load | Regular‑H‑C | ₹600 |
| Refrigerator | Frost Free | Regular‑H‑C | ₹550 |
| Refrigerator | Direct Cool | Gas Charging‑H‑C | ₹450 |

So the **rate is keyed by `product category × sub‑category × work type (action‑code group)`** — a rate card. **Royalty rule (confirmed):** when `Royalty Charge = True`, the amount paid to the ASP is **30 % of the base rate** (observed ₹550→₹165 and ₹450→₹135); when False, the full rate is paid. On top of the base:
- **Charges Type** — e.g. *Service Charges* (others exist: installation, transportation, etc.).
- **Payout Type** — **FCS** vs **FPS** (two payout schemes; `FPS` is the one the monthly statement is named after).
- **Transportation (round‑trip)** — a separate add‑on amount.
- **Royalty Charge** — boolean add‑on.
- **Collection Amount** — money the technician collected from the customer (for chargeable visits).
- **Visit Category** gate — only *Chargeable* visits bill; *in‑warranty* visits are free to the customer but still earn the ASP a (different) rate.
- **Quantity** — usually 1 (per appliance).

Each charge then carries **cost‑centre coding** (Business Unit, Business Code, Account Ledger Code, Cost Center, Location Code) for the finance system, and an **approval**: `Status = To Be Approved`, `ASM Approval Status`, `Sub Status`.

## C. Diagnosis / closure coding

Every completed job is coded:
- **Action Code Group** (e.g. `Regular‑H‑C`) + **Action Code / Value** (e.g. `Closed`).
- **Closing Indication** (e.g. `Closed‑H`).
- **Customer Satisfaction** (e.g. `Satisfied`).
- Free‑text **Description** and **Technician Remarks**.

The code group both classifies the fault/repair and selects the payout rate. (`‑H` reads as *Home*, `‑C` as *Chargeable*.) **This coded layer is what Fixxer is missing** — today our jobs don't carry a structured action code that drives money and KPIs.

## D. Parts lifecycle & external integrations

Parts on a job (Work Order → "Product Request Details") carry: Item Code, Item Name, **Material Type** (Chargeable / warranty), **Source Type** (Product *Requested* vs *Consumed*), **MSO/SO Type**, **Infor Status**, Ref Number, **Freight Status**, **Branch ETA**.

A part not in the van becomes an **Item/Product Request**, fulfilled by a **Freight Order** — a full inbound‑logistics record integrated with outside systems:
- **LN Freight Order Number** → **Infor LN** (Godrej's ERP / inventory backbone).
- **Pando/IOD status**, transporter code & name, vehicle type, mode of transport, indent id, planned load/unload datetime, tracking URL → a **3PL logistics platform (Pando)**.
- Quantities: To‑Be‑Transported / Accepted / Delivered / Disputed / Unattended, with a **"Raise Disputes"** action for short/damaged receipts.
- Linked back to an **MSO / Material Service Order** and its line (`part.recp` = part receipt).

**Integrations seen across the portal:** Infor LN (stock/freight), Pando (logistics), a WhatsApp channel ("Non‑FSL activity") for technicians not on the FSL mobile app, the call‑centre (creates Cases/Work Orders), and Salesforce Field Service itself (scheduling, mobile). **For Fixxer:** we don't need Infor/Pando, but the *shape* matters — a part has a request → shipment (with ETA & dispute) → consume lifecycle, and consumption is tagged chargeable vs warranty.

## E. The settlement engine (Payout) in detail

- One **Payout per ASP per month** (`<code> FPS <YYYYMM>`), record type **FPS**, with a **Payment Period** (e.g. 01–30 Nov).
- Aggregates that month's **approved Charges**, then applies deductions. It links four sub‑reports: **FPS Report (appliances)**, **CSN Bifurcation**, **Rejected Charges**, **Penalty Report**, and carries **attached PDF statements** (the bill the ASP actually receives).
- **Approval workflow:** `Draft → Submit for Approval → Approved By: Account Approval → paid`, with HO / RSM / ASM / Higher‑Manager named on the record and finance fields (Vendor Request Id, Transaction Type, Statement Id, Header Text, Batch Reference).

So the money path is: **Charge (rated) → ASM approval → month close → statement with rejections & penalties → approved → paid.**

## F. Quality / anti‑fraud layer (Service Audit)

Two audit types: **Call Audit** (one job checked) and **ASP Audit** (the whole shop). An ASP Audit is a **scorecard** — 10 sections, each scored %, each with an **Observation Status** of *For Information Only*, *Adhered to CAPA*, or *Adhered with Penalty*:

| Section (observed) | Score |
|---|---|
| ASP Infrastructure & Owner Involvement | 91% |
| Adequacy of Resources | 80% |
| Skill Metrics and Competency | 79% |
| Document Control | 70% |
| Call Management | 82% |
| Job‑code Accuracy (WAR, PRS) | 89% |
| Inventory Management | 61% |
| Authenticity of Updation | 67.5% |
| Statutory Compliance / Deviations | 80.91% |
| Revenue Management | 73.64% |

The audit records an **Auditor**, **Audit Date**, **Nature of Audit** (Physical), and can set **FPS Rate Rejection**, **Claim Rejection** and a **Penalty** (observed ₹10,000) — which then **deduct from the monthly Payout**. CAPA = Corrective And Preventive Action. This is the loop that keeps a partner network honest: audit → penalty/rejection → less pay. It mirrors (and goes beyond) Fixxer's quality‑review idea.

---

# Part III — third deep dive (operational detail)

## G. Action‑code coding, decoded

Action Code Group follows the pattern **`<Work type> ‑ H ‑ <C|P>`**: `H` = Home (in‑home visit), `C` = Closed (job done), `P` = Pending (revisit needed).

| Field | Completed job | UPV / pending job |
|---|---|---|
| Status | Completed | UPV |
| Action Code Group | `Regular‑H‑C`, `Gas Charging‑H‑C` | `Regular‑H‑P` |
| Action Code (value) | `Closed`, `Chargeable‑In Home` | `Spare Not in Stock` |
| Closing Indication | `Closed‑H` | `Pending‑H` |

So the **work type** (Regular repair, Gas Charging, …) sits in the code group and selects the rate; the **C/P suffix** says whether the job closed or needs another visit; the **action‑code value** is the specific outcome/reason. **For Fixxer:** one `actionCode` field per completed booking, from a seeded list grouped by work type, is enough to drive both the rate and the KPIs.

## H. Charge approval states

Observed Status values on charges: **To Be Approved** (fresh, ASP‑entered) → **Auto Approved** (passed central costing; a "Service Request Costed Date" is stamped by a back‑office "Service Admin User") → (or manual **ASM approval** for exceptions) → **Rejected** (via audit "FPS Rate Rejection"). So most charges auto‑approve within policy; only exceptions go to a human. Fixxer should mirror this: **auto‑approve within the rate card, queue only the exceptions.**

## I. Unproductive Visit (UPV) is a first‑class outcome

A visit that can't finish (e.g. part not in van) is closed as **UPV** with a pending action code and a reason; the job **stays open for a revisit** rather than closing. It's raised from the appointment's "Cancel / UPV" action, which branches into **Cancellation Initiated** vs **UPV**. Fixxer treats an aborted visit as just an incomplete booking today — we need an explicit UPV outcome with a reason, because it changes pay (reduced/none) and keeps the job alive.

## J. Reschedule reasons (picklist)

From the reschedule action: **Spare Requested at ASP · Spares Ordered · Customer Reschedule Date and Time** (plus a new start time and the technician). Reschedules are mostly parts‑driven or customer‑driven — worth capturing as a reason enum.

## K. Customer intake channels (who creates the job)

Jobs reach the ASP from several sources, seen in "Created By":
- **Call‑centre agents** (e.g. "IndoreGenesys Agent90/111").
- **WhatsApp bot** — "Haptik Integration User" (Jio Haptik) and the "Godrej Guided Whatsapp" number on the job sheet.
- **Field Service** app / dispatcher.

Lesson: intake is multi‑channel (phone + WhatsApp + web); the job object shouldn't assume one source.

## L. The Job Sheet (signed service report)

"Generate Job Sheet" renders a **printable PDF** — the document the customer signs on completion. It contains: ASP + Godrej header, Service Request + customer + product details, appointment info, technician name(s), action codes, fault description & remarks, a **parts table (Part Code · Description · Qty · Rate · Amount)**, defective/replaced component serial numbers, **amount collected**, a **customer‑satisfaction declaration + signature**, ASP signature, contact number, and the Godrej app/WhatsApp details. The declaration also tells the customer not to pay outside the official system (anti‑leakage). **For Fixxer:** this is our job‑sheet/invoice artefact — we have invoice generation already, but it should carry the action code, parts table, collected amount and a customer sign‑off.

---

## 7. What Fixxer already has vs. what's new

| Capability | Fixxer today | Action |
|---|---|---|
| Job + scheduling + slots + status history | ✅ Bookings, `/admin/schedule`, change history | reuse |
| Technician staff/partner, earnings | ✅ technician‑engine | reuse |
| Visit / job sheet, parts used | ✅ visits | reuse |
| Warranty | ✅ warranties | extend (asset‑serial based) |
| Feedback + recovery, quality review | ✅ feedback, quality review | reuse; add "audit" type |
| Spare parts & part orders | ✅ spare‑parts, part‑orders | extend (locations, freight, dispute) |
| GST / invoices | ✅ gst | reuse |
| HR: shifts, timesheets, pay‑run | ✅ people (S13/S17 shadow) | reuse |
| **Appliance as Asset (serial + warranty)** | ⚠ customer‑appliances exists | **upgrade to serial‑tracked warranty anchor** |
| **Action Code Group / Action Code taxonomy** | ❌ | **build** — fault+repair coding per job |
| **Visit Category → Charge rate** | ❌ | **build** — chargeable vs warranty gate |
| **Charge object + ASM approval chain** | partial (settlement) | **build** — per‑call charge, approval, penalty/rejection |
| **Monthly Payout / settlement statement** | ⚠ pay‑run shadow | **build** — period close, sub‑reports, approval |
| **Central validation (back‑office QC before pay)** | ❌ | **build** — validation status/remark on job |
| **Dispatcher Gantt + map + policies** | ⚠ day board | optional upgrade |
| **Call Pendency / ageing analytics (SDC/NDC/NPS)** | ❌ | **build** — service‑level dashboard |
| **Rate card** (product × sub‑cat × service × code → amount) | ❌ | **build** — drives every charge (Part II‑B) |
| **Line‑item‑per‑appliance** (warranty & parts attach here) | ⚠ booking is whole‑job | **add** a per‑appliance line |
| **Parts request→shipment→consume + dispute** | partial part‑orders | extend (ETA, chargeable/warranty tag, dispute) |
| **Audit scorecard → penalty/rejection → pay deduction** | ⚠ quality review only | **build** — the anti‑fraud money loop (Part II‑F) |
| **Product Replacement (DOA swap)** | ❌ | build (later) |
| **Freight / inbound part shipment tracking (3PL)** | ❌ | build (later) |
| **Org hierarchy (branch/area/region)** | single branch | defer until multi‑branch |

---

## 8. Proposed build order for Fixxer (smallest useful first)

1. **Rate card + Charge model.** An explicit rate table keyed by *product category × sub‑category × work type*, with factors for **royalty (×0.30)** and the **chargeable‑vs‑warranty** gate, plus transportation add‑on. A `Charge` per completed booking reads the rate (don't make staff type it like Godrej does — that's what causes their rejections). *This is the heart of the money flow and we have none of it.* (Part II‑B.)
2. **Action‑code taxonomy with C/P outcome.** Seed work‑type groups (Regular, Gas Charging, …) each with a closed/pending outcome; attach one per job. Drives the rate, the open‑vs‑closed state, and the KPIs. (Part III‑G.)
3. **Approval that auto‑clears within policy.** Charge `To Be Approved → Auto Approved` when it matches the rate card; only exceptions queue for a human; `Rejected` with reason. Append‑only (fits our change‑history rule). (Part III‑H.)
4. **UPV as an explicit outcome.** An aborted/partial visit closes as UPV with a reason and keeps the booking open for a revisit; pay is reduced/none. (Part III‑I.)
5. **Monthly settlement run.** Close a period → aggregate approved charges per technician/branch → statement with sub‑totals, **minus audit penalties & rejected charges**. Builds on the existing pay‑run shadow. (Part II‑E/F.)
6. **Asset‑based warranty.** Serial‑tracked appliance → warranty window decides the chargeable/warranty gate automatically.
7. **Service‑level dashboard.** Pending‑call ageing (>30d), SDC/NDC, open vs closed, NPS — the numbers the owner actually watches.
8. **Later:** audit scorecard→penalty loop, central validation step, product replacement, freight/parts locations + Infor‑style stock, dispatcher Gantt upgrade, multi‑branch hierarchy.

---

*Not covered:* the Service Request (`Case`) object is Godrej‑owned and not visible to the ASP login, so complaint intake fields are inferred from the Work Order. Rates, approval SLAs and penalty rules are not exposed as numbers in the ASP view — we'll need the owner to supply Fixxer's own rate card. Native Salesforce Reports/Dashboards weren't opened individually; their purpose is read from the report names.
