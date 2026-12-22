# Fixxer ERP Management — Architecture, Data Flow & Contracts

Source: *Fixxer ERP Management — Developer Model* (engineering handoff, 04 Dec 2026), checked against
`fixer-backend` HEAD `b59c88ce` (doc reviewed `7f26db35`; the 14 commits since are p2/p3 test fixes,
lint and graph refreshes) and `fixer-frontend` HEAD `d9f829a`.

**Pilot rules from the handoff (not up for debate here):**
- Runs inside the existing Next.js + NestJS + Mongo deployment. No new services.
- **Booking stays the case ID. Visits stay the visit record.** No work-order model until a partner needs separately liable work on one case.
- The ERP landing page *links into* existing Schedule, Booking, Part Request, Recovery (feedback) and Settlement actions. It is not a parallel admin.
- Money and stock: transactions for coupled writes, append-only corrections, outbox for notifications and provider calls.
- Deferred: continuous tracking, route optimisation, rules builder, data pipelines, POs/suppliers/freight/branch P&L (Gate 3).

---

## 0. Status on 22 Dec 2026 (branch `feat/erp-gate2`, not released)

All three gates are built. Sections 1 to 9 below are the original plan and describe the code as it was then; `docs/CODEBASE_MAP.md` 2.5b to 2.5g describes what exists now.

- **Proof:** `test/erp-pilot-replay.e2e-spec.ts` runs the handoff's pilot job through the real API: ₹1,350 net, ₹450 contribution, ₹330 after the ₹120 revisit.
- **On hold by decision:** SMS / OTP outbox (no MSG91 yet), online payment provider (payments are recorded by hand).
- **Before go-live:** count opening stock with its cost, enter opening balances, add staff logins, set pay types.

---

## 1. Doc findings vs current code

Every finding in section 02 of the handoff still reproduces at HEAD. Fix these before building any Gate 1 feature on top of them.

| # | Finding | Where in code | Status at HEAD |
|---|---|---|---|
| F1 | Dispatch refresh reads then writes by ID, clearing ownership | `technician-platform/dispatch/job-dispatch.service.ts:70-95`: `findById` → check `dispatchStatus` → `findByIdAndUpdate(bookingId, { technicianId: null, ... })` with no status predicate. A claim landing between the read and the write gets wiped. | **Open** |
| F2 | Arrival recorded while moving to `EN_ROUTE` | `technician-platform/jobs/technician-jobs.service.ts:291-299` sets `status: 'EN_ROUTE'` and `arrivalAt` in one write. | **Open** |
| F3 | Completion returns `sent` with SMS TODO | `technician-platform/job-completion/job-completion.service.ts:62` (`// TODO: send SMS`) returns `{ sent: true }`. Same in `common/otp.service.ts:23`. No SMS provider exists in the repo. `TechnicianJobsController` **is** registered (`technician-platform.module.ts:108`); the orphan `job-completion.controller.ts` is dead code (map quirk 7.1). | **Open** |
| F4 | Payment written before earnings; "any earning = done" | `job-completion.service.ts:137-203`: booking → `PAYMENT_COLLECTED` first, then `hasJobPayout` (`earnings.service.ts:36`) returns true if *any* LABOUR/PARTS line exists, so a crash after line 1 of 2 loses line 2 forever. `Earning` has **no unique source key** (`schemas/earning.schema.ts`). `replaceJobPayout` hard-deletes lines (unused today, but it could delete settled earnings). | **Fixed 18 Dec** (G0-3) |
| F5 | Settlement status is not a receipt | `settlements/settlements.service.ts`: `reconcile` (L543) marks `RECONCILED` from a reference + chosen status. `reject` (L458) / `cancel` (L580) leave `SettlementItem.claimStatus = CLAIMED`, so those earnings **can never be settled again** (partial unique index on `earningId`). `addAdjustment` (L396) changes `netPayable` after `APPROVED` with no re-approval. `approve` does not check maker ≠ checker. | **Open** |

Other gaps the handoff implies:

| Gap | Evidence |
|---|---|
| No branch concept | `grep -ri branch src` → nothing. `User.role` ∈ `CUSTOMER \| ADMIN \| TECHNICIAN` (`users/schemas/user.schema.ts:28`). Every admin sees everything. |
| Staff can't record part issue/consume | **Fixed 18 Dec (R8):** admins request, issue, use and return parts for staff jobs at `POST /api/v1/admin/part-requests` and `/:requestId/{issue,consume,returns}`, the same transaction as the technician route, with the admin recorded as the actor. |
| Issue is self-declared | `ISSUE` transactions are created by the technician. There is no storekeeper handover confirmation. |
| No customer receipts | **Partly fixed 18 Dec (B7, cash first):** a `Receipt` (paise, insert-only by `${bookingId}:COLLECTION`) is written in the payment transaction, from the technician app or `POST /api/v1/admin/bookings/:id/receipts` (cash, amount must equal the bill). Still missing: provider webhook, refunds, cash handover. The admin `paymentStatus` dropdown can still mark a booking paid with no receipt. |
| No attendance | Nothing for shifts, clock events or timesheets. |
| Admin UI for settlements/part requests not on local `main` | API exists (`/v1/admin/settlements`, `/api/v1/admin/part-requests`). The handoff screenshots show the pages, but the frontend commit it cites (`47c260a`) isn't in the local clone. Run `git fetch` in `fixer-frontend` before Gate 1. |

---

## 2. Architecture

### 2.1 Module layout (new pieces in **bold**)

```mermaid
graph TD
  Web[Next.js admin /admin/erp + existing pages] -->|JWT + branch claim| API

  subgraph API[NestJS :8081]
    ERP[**ErpModule**<br/>worklist, case timeline, daily close<br/>READ-ONLY aggregator] --> Bookings & Ops & Visits & Settlements & Money & People
    Bookings[BookingsModule] --> Engine[TechnicianEngineModule]
    Bookings --> Visits[VisitsModule<br/>+ part requests]
    Ops[OpsModule<br/>+ **CasePromise**]
    Money[**MoneyModule**<br/>Receipt, CashHandover, ProviderEvent]
    People[**PeopleModule**<br/>Shift, ClockEvent, Timesheet]
    TP[TechnicianPlatformModule] --> Earnings[Earnings<br/>+ **sourceKey**]
    Settlements[SettlementsModule<br/>+ **Payout attempts**]
    Outbox[**Outbox** worker<br/>SMS / provider calls]
  end

  Bookings -.enqueue.-> Outbox
  Money -.enqueue.-> Outbox
  Settlements -.enqueue.-> Outbox
  API --> Mongo[(MongoDB replica set)]
```

Dependency rules (extend the existing one-way rule):
- `ErpModule` **only reads**. Every write goes through the owning module's service, so validation and change history stay in one place.
- `Bookings → Engine` stays one-way. `Money`, `People` and `Outbox` are leaves. `Bookings`, `Settlements` and `TechnicianPlatform` may import them, never the reverse.
- New modules get a **`branchId`** on every document from day one (section 5).

### 2.2 Cross-cutting patterns (apply to every write below)

| Pattern | Rule |
|---|---|
| **Guarded write** | Every state change is `findOneAndUpdate({ _id, status: <expected>, rev: <client rev> }, { ..., $inc: { rev: 1 } })`. `null` → 409 `STALE_WRITE` with the current doc. No read-then-write by ID. |
| **Revision** | Add `rev: number` (default 0) to Booking, Visit, TechnicianPartRequest, Settlement. Clients send `If-Match: <rev>` (or `rev` in the body) on mutations. |
| **Transaction** | Booking + stock, Booking + earning, Receipt + booking payment state, Settlement + items: one `session.withTransaction`. A replica set is already required (`docs/mongodb-replica-set.md`). |
| **Outbox** | Side effects (SMS, push, provider payout, provider inquiry) are rows in `outbox` written **in the same transaction** as the state change. A cron worker sends them, records `providerAcceptedAt` / `providerRef`, and retries with backoff. API responses never say `sent`. They say `queued` + `outboxId`. |
| **Idempotency** | Every externally-triggered write carries a natural key with a unique index: `Earning.sourceKey`, `Receipt.providerEventId`, `ClockEvent.eventId`, `PayoutAttempt.idempotencyKey`, `PartInventoryTransaction.operationKey` (already exists). |
| **Append-only correction** | Money and stock rows are never updated in place except status transitions. Corrections are new rows (`REVERSAL` / `ADJUSTMENT`) linked by `correctsId`. Booking `changeHistory` rules are unchanged. |

---

## 3. Data contracts (schemas)

Only new collections and new fields are listed. Amounts are **integer paise** (matches spare-part prices since `7f26db35`). Times are UTC `Date`; `localDate` is an IST `YYYY-MM-DD` string.

### 3.1 Changes to existing schemas

```ts
// Booking (+)
branchId: ObjectId                       // required for new rows; backfill = pilot branch
rev: number                              // optimistic lock
originalWindow?: { start: Date; end: Date; setAt: Date; setBy: ObjectId }  // first customer promise, never overwritten
arrivedAt?: Date                         // real arrival; arrivalAt stays as the legacy EN_ROUTE stamp
caseState?: 'DIAGNOSIS' | 'AWAITING_PARTS' | 'READY_FOR_REPAIR' | 'IN_REPAIR' | 'BILLING' | 'CLOSED'  // derived, for indexing only

// Earning (+)
sourceKey: string    // UNIQUE. `${bookingId}:${type}:${sourceLineId}` e.g. "bk1:LABOUR:svc", "bk1:SELF_PART_FEE:<usageId>"
branchId: ObjectId
rateRef?: { kind: 'LEGACY_V1' | 'RATE_CARD'; id?: ObjectId; version?: number }   // which rule produced it
eventRef: { kind: 'PAYMENT' | 'DIAGNOSIS' | 'NO_ACCESS' | 'COMPLETION' | 'ADJUSTMENT'; id: ObjectId }
status: 'POSTED' | 'DISPUTED' | 'REVERSED'   // default POSTED
correctsId?: ObjectId                         // for ADJUSTMENT/REVERSAL lines
// index: { sourceKey: 1 } unique; { technicianId: 1, status: 1, earnedAt: 1 }

// Settlement (+)
branchId: ObjectId
rev: number
preparedBy: ObjectId | 'SYSTEM'
approvedTotal?: number        // netPayable snapshot at approval; any change → back to PREPARED
// approve(): require approvedBy ∉ { preparedBy, every adjustment.performedBy }

// SettlementItem: reject/cancel → claimStatus RELEASED (or CARRIED_FORWARD → new settlement)

// TechnicianPartRequest (+)
branchId: ObjectId
rev: number
handoverConfirmedBy?: ObjectId   // storekeeper; ISSUE needs this for the pilot SKU subset
```

### 3.2 New collections

```ts
// ops: CasePromise — "who owes the next update" (many per booking)
CasePromise {
  _id, branchId, bookingId,
  kind: 'PART_ETA' | 'CUSTOMER_UPDATE' | 'VISIT' | 'CALLBACK' | 'REFUND',
  ownerRole: 'SUPPORT' | 'STORES' | 'FINANCE' | 'DISPATCH' | 'SUPERVISOR',
  ownerUserId?: ObjectId,
  text: string,                 // "Stores confirm ETA by 14:00"
  dueAt: Date,
  status: 'OPEN' | 'DONE' | 'MISSED' | 'CANCELLED',
  resolvedAt?, resolvedBy?, resolution?,
  contactAttempt?: { channel: 'CALL'|'SMS'|'WHATSAPP'; at: Date; outcome: string },
  createdAt, createdBy
}
// index: { branchId: 1, status: 1, dueAt: 1 }, { branchId: 1, ownerRole: 1, status: 1, dueAt: 1 }, { bookingId: 1 }
// Resolving one never touches another. Ops PENDING reasons stay the primary booking reason.

// money: Receipt — one per confirmed collection
Receipt {
  _id, branchId, bookingId,
  method: 'CASH' | 'UPI' | 'CARD' | 'PROVIDER',
  amount: number,                       // paise, > 0; refunds are separate rows
  kind: 'COLLECTION' | 'REFUND' | 'REVERSAL',
  correctsId?: ObjectId,
  providerEventId?: string,             // UNIQUE sparse: duplicate webhook = no new receipt
  providerRef?: string,
  clearing: 'PENDING' | 'CLEARED' | 'FAILED',   // provider capture → bank settlement
  bankLineId?: ObjectId,                // matched statement line
  handoverId?: ObjectId,                // cash → CashHandover
  recordedBy: ObjectId | 'PROVIDER', recordedAt
}

CashHandover {
  _id, branchId, technicianId, localDate,
  expected: number, counted: number, shortage: number,   // shortage = expected - counted
  receiptIds: ObjectId[],
  status: 'OPEN' | 'COUNTED' | 'ACCEPTED' | 'DISPUTED',
  countedBy, acceptedBy                // acceptedBy ≠ technician
}

BankLine {                             // imported statement line (CSV upload first)
  _id, branchId, account, valueDate, amount, narration, ref,
  matched: { kind: 'RECEIPT' | 'PAYOUT_ATTEMPT'; id: ObjectId }[],
  status: 'UNMATCHED' | 'MATCHED' | 'PARTIAL' | 'IGNORED'
}

// settlements: PayoutAttempt — replaces "paymentReference + status" as proof
PayoutAttempt {
  _id, settlementId, branchId, amount,
  idempotencyKey: string,               // UNIQUE: `${settlementId}:${attemptNo}`
  provider: 'MANUAL_BANK' | 'RAZORPAYX' | ...,
  status: 'CREATED' | 'SENT' | 'SUCCESS' | 'FAILED' | 'UNKNOWN',
  providerRef?, failureReason?, inquiryAt?, bankLineId?
}
// Settlement is PAID only when one attempt is SUCCESS. RECONCILED only when that attempt has bankLineId.
// UNKNOWN blocks a new attempt until a provider inquiry resolves it.

// people: Shift / Availability / ClockEvent / Timesheet
Shift        { _id, branchId, technicianId, localDate, start, end, breaks: {start,end}[], kind: 'WORK'|'LEAVE', publishedAt, publishedBy }
Availability { _id, branchId, technicianId (PARTNER), localDate, windows: {start,end}[], declaredAt }
ClockEvent   { _id, eventId /*UNIQUE, client UUID*/, branchId, technicianId, type: 'IN'|'OUT'|'BREAK_START'|'BREAK_END'|'SITE_ARRIVE',
               bookingId?, capturedAt /*device*/, receivedAt /*server*/, gps?, source: 'APP'|'ADMIN_FALLBACK',
               review: 'NONE'|'PENDING'|'APPROVED'|'REJECTED' }   // offline (receivedAt - capturedAt > 10m) or admin fallback → PENDING
Timesheet    { _id, branchId, technicianId, localDate, minutesWorked, status: 'DRAFT'|'APPROVED'|'LOCKED',
               corrections: { at, by, reason, deltaMinutes, clockEventId? }[] /*append-only, worker-visible*/ }

// Outbox
Outbox { _id, kind: 'SMS'|'PUSH'|'PAYOUT'|'PROVIDER_INQUIRY', dedupeKey /*UNIQUE*/, payload, status: 'PENDING'|'SENT'|'ACCEPTED'|'FAILED'|'DEAD',
         attempts, nextAttemptAt, providerRef?, lastError?, refs: { bookingId?, settlementId?, payoutAttemptId? } }
// index: { status: 1, nextAttemptAt: 1 }
```

### 3.3 Earning rule: `LEGACY_V1` (snapshot, do not change silently)

From `technician-platform/settlement.ts` (`computeTechnicianSettlement` / `buildTechnicianPayoutLines`):

| Line | Amount | `sourceKey` |
|---|---|---|
| LABOUR | 100% of service total + additional charges | `${bookingId}:LABOUR:svc` |
| PARTS | 10% of inventory part sales | `${bookingId}:PARTS:inv` |
| SELF_PART_FEE | −₹100 (or `platformFeeAmount`) per self-sourced, non-warranty line | `${bookingId}:SELF_PART_FEE:${usageId}` |

Tag every line `rateRef: { kind: 'LEGACY_V1' }`. A future `RATE_CARD` is effective-dated and versioned. Leadership must sign off on who it applies to, tax and cash exceptions, and the hybrid staff/partner rules **before** any real payout (handoff §04).

---

## 4. API contracts

Existing prefixes stay: `/api/v1/*` (web/admin), `/v1/*` (technician app + settlements). All mutations accept `rev` and return `409 { code: 'STALE_WRITE', current }` on mismatch. All admin routes are filtered by the caller's branch scope (section 5).

### 4.1 ERP read API (new, `ErpModule`)

| Route | Returns | Notes |
|---|---|---|
| `GET /api/v1/admin/erp/worklist?branchId&role&ownerId&due=overdue\|today&cursor&limit≤50` | `{ items: WorkItem[], nextCursor }` | Merges: ops pending rows (`OpsQueueService`), open `CasePromise`, part requests `PENDING/APPROVED`, staff jobs needing a time, `FeedbackFollowUp` open, settlements `PREPARED/UNKNOWN payout`. Index-only queries, paginated, no full scans. |
| `GET /api/v1/admin/erp/cases/:bookingId/timeline` | `TimelineEvent[]` | Union of booking `changeHistory`, visits, part transactions, promises, receipts, earnings, clock events for that booking. Sorted. Each event has `href` to its owning screen. |
| `GET /api/v1/admin/erp/close?branchId&date` | `DailyClose` | Open cash handovers, unmatched bank lines, stock ISSUED-not-consumed/returned, POSTED earnings not in a settlement, payouts UNKNOWN/FAILED, missed promises. |
| `GET /api/v1/admin/erp/readiness/:bookingId` | `{ ready: bool, blockers: string[], shortlist: { technicianId, why: string[] }[] }` | Uses `TechnicianScheduleService` free-technician logic + part availability. `why` = `['skill: AC', 'zone: 800001', 'free 14:00-16:00']`. |
| `GET /api/v1/admin/erp/change-preview?bookingId&newStart&newEnd` | `{ cascades: {bookingId, from, to}[], customersToNotify: [], reservationsReleased: [], reapprovalNeeded: bool, rev }` | Dry run of `rescheduleSlot` / `applyShifts`. The submit re-checks `rev`. |

```ts
type WorkItem = {
  kind: 'OPS' | 'PROMISE' | 'PART_REQUEST' | 'NEEDS_SLOT' | 'RECOVERY' | 'SETTLEMENT' | 'PAYOUT';
  id: string; bookingId?: string; branchId: string;
  title: string;              // "Stores confirm ETA"
  ownerRole: Role; ownerId?: string;
  dueAt?: string; overdue: boolean;
  href: string;               // existing screen, e.g. /admin/schedule?date=…&booking=…
};
```

### 4.2 Write API (new or changed)

| Route | Body | Effect / contract |
|---|---|---|
| `POST /api/v1/admin/bookings/:id/promises` | `{ kind, ownerRole, ownerUserId?, text, dueAt }` | Creates `CasePromise`. 201 `{ promise }`. |
| `PATCH /api/v1/admin/promises/:id` | `{ status: 'DONE'\|'CANCELLED', resolution, contactAttempt? }` | Guarded on `status: 'OPEN'`. |
| `PUT /api/v1/admin/bookings/:id/slot` *(changed)* | `+ rev` | The first slot ever set → `originalWindow`. Later changes keep it. The response includes `customersToNotify` and creates `CUSTOMER_UPDATE` promises. |
| `POST /v1/jobs/:jobId/arrival` *(changed)* | `{ lat, lng, eventId, capturedAt }` | Sets `arrivedAt` + a `SITE_ARRIVE` ClockEvent. Status moves are separate: `EN_ROUTE` = "on the way". **Built 18 Dec (R2):** `arrivedAt` is stamped once (a retry keeps the first time); body is still `{ lat, lng }`, the status still moves to EN_ROUTE, and the ClockEvent waits for PeopleModule (Gate 2). |
| `POST /api/v1/admin/bookings/:id/arrival` *(new, staff fallback)* | `{ at, reason }` | ClockEvent `source: ADMIN_FALLBACK`, `review: PENDING`. **Built 18 Dec (R2):** sets `arrivedAt` (not in the future, not before assignment, reason required) and appends an `arrivedAt` changeHistory event with the old and new value. No status move. ClockEvent waits for Gate 2. |
| `POST /v1/jobs/:jobId/payment` *(changed)* | `{ method, amount, providerEventId?, rev }` | **One transaction:** Receipt + booking `paymentStatus` + earnings upserted by `sourceKey`. Then Outbox SMS. A retry is a no-op. |
| `POST /api/v1/admin/bookings/:id/receipts` | `{ method: 'CASH', amount }` | Admin/staff cash receipt (same transaction rules). |
| `POST /api/v1/payments/webhook/:provider` | provider payload | Verify signature (`common/webhook-secret.ts`) → Receipt keyed on `providerEventId` (dup → 200, no row). |
| `POST /api/v1/admin/bookings/:id/refunds` | `{ amount, reason }` | Receipt `kind: REFUND`. The technician's earnings are **untouched**. A separate authorised Earning `ADJUSTMENT` is needed to change them. |
| `POST /api/v1/admin/cash-handovers` · `PUT :id/count` · `PUT :id/accept` | `{ technicianId, localDate }` / `{ counted }` / — | Shortage stays visible on the daily close. The acceptor can't be the technician. |
| `POST /api/v1/admin/bank-lines/import` · `PUT bank-lines/:id/match` | CSV / `{ kind, id }` | Matching sets `Receipt.bankLineId` or `PayoutAttempt.bankLineId`. |
| `PUT /api/v1/admin/part-requests/:id/handover` | `{ quantity, rev }` | Storekeeper confirms custody → `ISSUE` transaction (in a transaction with request counters). |
| `POST /api/v1/admin/part-requests` + `/:requestId/{issue,consume,returns}` *(built 18 Dec, R8)* | create `{ bookingId, visitId, sparePartId, quantity, idempotencyKey }`; ops `{ quantity, idempotencyKey, condition? }` | Admin path for staff jobs, same service as the `/v1` technician path; the booking comes from the request. UNUSED → stock, DEFECTIVE → `quarantinedStock`. Approve stays `/:requestId/approve`. |
| `POST /v1/admin/settlements/:id/approve` *(changed)* | `{ rev }` | 403 `SELF_APPROVAL` if approver ∈ {preparer, adjusters}. Snapshot `approvedTotal`. |
| `POST /v1/admin/settlements/:id/adjustments` *(changed)* | as today | If `status ∈ {APPROVED, PAYABLE}` → back to `PREPARED` (needs re-approval). |
| `POST /v1/admin/settlements/:id/{reject,cancel}` *(changed)* | `{ reason, carryForward: bool }` | In a transaction: items → `RELEASED`. With `carryForward`, items go into the next PREPARED settlement. |
| `POST /v1/admin/settlements/:id/payouts` *(new)* | `{ idempotencyKey }` | Creates a PayoutAttempt + Outbox `PAYOUT`. 409 if an attempt is `SENT`/`UNKNOWN`. |
| `POST /v1/admin/settlements/:id/reconcile` *(changed)* | `{ payoutAttemptId, bankLineId }` | `RECONCILED` only with a matched bank line whose amount equals the attempt amount. |
| `POST /api/v1/admin/shifts` · `POST /v1/clock-events` · `PUT /api/v1/admin/timesheets/:id/{correct,approve,lock}` | see schema | Corrections need a reason, the worker can see them, and a LOCKED timesheet only accepts a linked delta row. |

---

## 5. Access model (branch + action scope)

The pilot has one branch, but the scope lands in Gate 0 so that nothing ships unscoped.

```ts
// User (+)
staffRoles?: ('DISPATCH' | 'SUPPORT' | 'STORES' | 'FINANCE' | 'SUPERVISOR' | 'BRANCH_OWNER')[]
branchIds?: ObjectId[]       // [] + role ADMIN = Fixxer super-admin (all branches)
```

- The JWT carries `branchIds` + `staffRoles`. A new `BranchScopeGuard` + `@Scoped()` decorator injects `branchId: { $in: user.branchIds }` into every ERP/Money/People/Settlement query. **Exports and attachment URLs go through the same filter.**
- An action matrix (`@Can('settlement.approve')`) lives in one constant map. No rules builder.

| Role | Sees | Can |
|---|---|---|
| SUPPORT | promises, customer contact, timeline | create/resolve promises, log contact attempt |
| DISPATCH | schedule, readiness, change preview | assign/slot/extend |
| STORES | part requests, stock buckets, holder | approve/handover/return/quarantine |
| FINANCE | receipts, bank lines, settlements, payouts | match, approve (not own), pay, reconcile |
| SUPERVISOR | attendance + corrections, quality review | approve corrections/timesheets |
| BRANCH_OWNER | scoped totals, daily close | read-only |

Technician payloads keep stripping history (unchanged).

---

## 6. Data flows

### 6.1 Complete case flow (the handoff's §05 fixture, end to end)

```mermaid
sequenceDiagram
  autonumber
  actor C as Customer
  participant S as Support/Dispatch
  participant B as BookingsService
  participant O as Ops/Promises
  participant T as Technician (Asha=staff, Imran=partner)
  participant ST as Stores
  participant V as Visits+PartRequests
  participant M as Money
  participant E as Earnings
  participant F as Finance/Settlements
  participant X as Outbox

  C->>B: POST /bookings (AC, Patna)
  S->>B: PUT slot (staff Asha) [rev]
  B->>B: originalWindow set, changeHistory
  B->>X: SMS "visit 10-12" (outbox)
  T->>B: arrival (ClockEvent SITE_ARRIVE, arrivedAt)
  T->>V: Visit 1: diagnosis, model confirmed, needs PCB
  T->>V: part request (PCB x1)
  ST->>V: approve → RESERVE (txn, last unit)
  S->>O: promise STORES "confirm ETA by 14:00"
  S->>O: promise SUPPORT "update customer by 16:00"
  ST->>O: resolve STORES promise (SUPPORT one stays open)
  Note over T: Asha's hours → Timesheet (not partner earning)

  S->>B: Visit 2 slot for Imran (partner claims / admin assigns)
  ST->>V: handover confirmed → ISSUE
  C->>B: approves ₹850 labour + ₹650 part (invoice)
  T->>V: CONSUME (retry-safe by operationKey)
  T->>M: payment ₹500 cash + ₹1000 provider
  M->>M: txn: Receipt×2 + booking paymentStatus
  M->>E: same txn: Earning upsert by sourceKey (Imran ₹480)
  M->>X: SMS receipt
  Note over M: duplicate provider webhook → same providerEventId → no new Receipt

  T->>B: close (Fixxer code) → warranties by invoice line + component
  F->>F: settlement prepare (21:00) → PREPARED
  F->>F: approve (different user) → PayoutAttempt → X
  X-->>F: FAILED → inquiry → retry attempt #2 → SUCCESS
  F->>F: bank line match → RECONCILED

  S->>M: goodwill refund ₹150 (Receipt REFUND)
  Note over E: Imran's ₹480 untouched. A covered revisit, if approved, is a new booking (parentId) with its own earning.
```

**Expected numbers after the replay** (assertions for the fixture test):

| Fact | Value |
|---|---|
| Stock | exactly one RESERVE, one ISSUE, one CONSUME transaction even after retries. On hand −1 vs opening. |
| Receipts | COLLECTION 50000 + 100000, REFUND 15000 → net **135000** paise |
| Earnings (Imran) | one `sourceKey` set, total **48000** paise, one PayoutAttempt SUCCESS + one FAILED |
| Contribution | 1350 − 420 landed part − 480 partner = **₹450** (₹330 if a ₹120 revisit is approved) |
| Promises | STORES DONE, SUPPORT DONE or MISSED (never auto-closed by the other) |
| Asha | timesheet minutes approved. No partner earning. |

### 6.2 Money flow

```mermaid
flowchart LR
  Pay[Payment / webhook] -->|txn| R[Receipt]
  Pay -->|same txn| Earn[Earning by sourceKey]
  R -->|cash| H[CashHandover] --> Close
  R -->|provider| Clr{clearing} -->|bank import| BL[BankLine match] --> Close
  Earn -->|POSTED, unallocated| Prep[Settlement PREPARED]
  Prep -->|checker ≠ maker| Appr[APPROVED approvedTotal]
  Appr -->|adjustment| Prep
  Appr --> PA[PayoutAttempt] -->|outbox| Prov[(Provider)]
  Prov -->|SUCCESS| Paid[PAID] -->|bank line| Rec[RECONCILED]
  Prov -->|FAILED| PA
  Prov -->|UNKNOWN| Inq[inquiry] --> PA
  Prep -->|reject/cancel| Rel[items RELEASED or carried forward]
  Close[Daily close]
```

### 6.3 Stock flow (part request)

```mermaid
stateDiagram-v2
  [*] --> PENDING
  PENDING --> APPROVED: stores approve (RESERVE, txn on SparePart.stock)
  PENDING --> DENIED
  APPROVED --> ISSUED: storekeeper handover (ISSUE)
  APPROVED --> CANCELLED: RELEASE
  ISSUED --> FULFILLED: CONSUME (on invoice line)
  ISSUED --> FULFILLED: RETURN UNUSED → stock / DEFECTIVE → quarantine
  note right of ISSUED: PARTIALLY_ISSUED when issued < approved
```

### 6.4 Booking + case state

The booking status machine stays unchanged (`PENDING → CONFIRMED → ASSIGNED → EN_ROUTE → IN_PROGRESS → COMPLETED → PAYMENT_COLLECTED`; `RESCHEDULED`, `CANCELLED`). `caseState` is **derived** for the worklist and is never a second source of truth:

| caseState | Derived when |
|---|---|
| DIAGNOSIS | model unknown or no visit completed |
| AWAITING_PARTS | `opsPartsWait` or a part request PENDING/APPROVED not issued |
| READY_FOR_REPAIR | parts issued/available + a qualified technician shortlisted |
| IN_REPAIR | status EN_ROUTE/IN_PROGRESS |
| BILLING | COMPLETED and not PAYMENT_COLLECTED |
| CLOSED | `jobClosed` |

---

## 7. Build order (maps to the handoff's gates)

### Gate 0 — Verify and stabilise (fix F1–F5 first)

| Ticket | Change | Test (what proves it) |
|---|---|---|
| G0-1 | `rev` on Booking. Dispatch refresh uses `findOneAndUpdate({ _id, dispatchStatus: { $nin: ['CLAIMED'] }, technicianId: null \| expired })`. Claim/assign/job-sheet writes use final predicates. | Two concurrent claims + a delayed rebroadcast → one owner. |
| G0-2 | Split arrival: `arrivedAt` ✅ (R2, 18 Dec); ClockEvent waits for PeopleModule. **TODO, on hold until MSG91:** completion OTP returns `queued` + outbox; wire the SMS provider in the outbox worker. The outbox is not built yet: OTP would be its only user. | OTP response never says `sent`. Outbox row reaches `ACCEPTED` with a providerRef. |
| G0-3 ✅ | `Earning.sourceKey` unique + backfill script (dry run first, see `docs/local-production-database.md`). `recordPayment` in one transaction with upserts. Delete `replaceJobPayout`. | Crash between line 1 and 2 → retry gives both lines exactly once. |
| G0-4 | Settlements: release/carry-forward on reject/cancel. Re-approval on adjustment. Maker ≠ checker. | Rejected batch → earnings appear in the next prepare. Self-approve → 403. |
| G0-5 | `branchId` + `BranchScopeGuard` + staffRoles. Backfill the pilot branch. | A branch-B user gets 0 rows / 404 on branch-A docs, exports and attachments. |
| G0-6 | `git fetch` the frontend and confirm the deployed `/admin/settlements` and `/admin/part-requests` pages vs the `main` branch. | Dry-run two cases on staging. |

### Gate 1 — Make work visible
`CasePromise` · ERP worklist + case timeline + readiness + change preview (`/admin/erp`, links into existing pages) · `originalWindow` · staff part consume/return via admin route.

### Gate 2 — Close money and parts
Receipts (one provider + cash) · CashHandover · BankLine import/match · PayoutAttempt + outbox · storekeeper handover + quarantine bucket · Shift/ClockEvent/Timesheet (**shadow** pay run before the first disbursement) · daily close.

### Gate 3 — Only after stock counts and one pay cycle reproduce
POs, supplier credits, freight, replacement, branch P&L, more partners, rate cards beyond LEGACY_V1.

---

## 8. Release test matrix (handoff §08 → automated specs)

| Scenario | Spec location | Pass condition |
|---|---|---|
| Two claims + delayed broadcast | `technician-platform/dispatch/*.spec.ts` | one `technicianId`, the loser gets 409 |
| Stale technician evidence | `jobs/*.spec.ts` | write with an old `rev` → restricted review, not applied |
| Original + revised time | `bookings/*.spec.ts` | `originalWindow` unchanged after reschedule |
| Punch survives reconnect | `people/*.spec.ts` | same `eventId` twice → one ClockEvent |
| Correction at cutoff | `people/*.spec.ts` | LOCKED timesheet + correction → linked delta row |
| Cancelled batch / failed payout | `settlements/*.spec.ts` | earnings payable exactly once, balances correct |
| Maker ≠ checker | `settlements/*.spec.ts` | 403 |
| Last unit | `visits/technician-part-requests.service.spec.ts` | one approval wins under concurrency |
| Unused vs defective return | same | different buckets |
| Duplicate capture | `money/*.spec.ts` | one Receipt |
| Refund after payout | `money/*.spec.ts` | earning unchanged until an authorised adjustment |
| Cross-branch | `common/branch-scope.spec.ts` | no rows, exports or attachments leak |
| **Full §05 replay** | `test/erp-pilot-replay.e2e-spec.ts` | the numbers in table 6.1 |

**Go-live hold** (handoff): pause on unexplained funds, duplicate payout, stock imbalance, unsafe outcome or cross-branch exposure.

---

## 9. Open questions (need an owner's decision, not code)

1. Do LEGACY_V1 rates apply to staff jobs (they create earnings today) as well as partners? How are tax and cash-in-hand netted?
2. Which payment provider and which payout rail for the pilot (manual bank file vs API)?
3. SMS provider (MSG91 / Twilio / …) and DLT template registration.
4. Pilot branch ID, opening stock counts and opening technician balances.
5. Offline clock threshold (10 min proposed) and who approves corrections.
6. Does warranty apply per invoice line + component? Today `registerWarrantiesOnComplete` registers per part usage. Confirm the mapping before the replacement flow.
