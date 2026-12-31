# ExpenseEase — Technical System Documentation

**Author / Maintainer:** AIRA Engineering Assistant  
**Target System:** ExpenseEase — Personal Expense Tracker  
**Document Status:** Complete & Active  
**Last Updated:** December 2026  

---

## 1. Executive Summary & Change Log

### 1.1 Unslop UI Redesign & Humanization Pass
The ExpenseEase frontend was redesigned using the `unslop` nine-pass process to replace generic purple SaaS styling with a calm, ledger-inspired personal finance interface.

**Direction**
- **Product:** ExpenseEase — a calm, personal ledger for logging daily income and expenses, checking monthly budgets, and tracking savings against a local SQLite database.
- **Character:** Quiet, grounded, trustworthy, slightly warm.
- **World:** Fine stone-white ledger paper, warm graphite ink, and deep ledger green (`#1f5f4a`).
- **Moments:** Live-data cumulative spending curve (`ExpensesTrend.jsx`) beside a ranked category share list (`ExpensesOverview.jsx`), with hover readout showing exact date and amount.
- **Signature:** Tabular monospaced figures (`IBM Plex Mono`) paired with `DM Sans`, hairline-divided statement tables, and a single 6px live connection dot for the local Flask + SQLite backend.

### 1.2 Key Changes Applied
1. **Color & Surfaces (`frontend/src/index.css`, `frontend/src/App.css`):**
   - Replaced AI purple/indigo gradients, pastel rainbow icon boxes, and colored shadows with a warm stone-neutral ramp (`#f8f7f4` page, `#f2f1ed` sidebar, `#ffffff` cards, `#ecebe6` raised surface) and hairlines (`rgba(26, 25, 23, 0.08)`).
   - Consolidated to three text roles (`#1a1917`, `#57534e`, `#6b6660`) and one accent (`#1f5f4a`, contrast > 7:1).
   - Added toned semantic colors (`#1e6b46` positive, `#a63a2c` negative, `#8f5e14` caution).
2. **Icons (`frontend/src/components/Icons.jsx`):**
   - Added a unified Lucide-style line icon module (16px default, stroke `1.5`, `currentColor`) and a flat `ExpenseEase` ledger mark.
   - Removed all emojis (including header waving hand) and decorative icons inside stat cards.
3. **Typography & Formatting (`frontend/index.html`, `frontend/src/utils/format.js`):**
   - Loaded `DM Sans` (400, 500, 600) and `IBM Plex Mono` (400, 500) with local system fallbacks.
   - Applied `font-variant-numeric: tabular-nums` and a single shared `formatCurrency()` helper across all cards, charts, budgets, and tables.
   - Switched table headers and labels to sentence case with zero uppercase tracked headers.
4. **Copy & Honesty (`Sidebar.jsx`, `DashboardHeader.jsx`, `App.jsx`, `TransactionModal.jsx`):**
   - Replaced generic `Expenses Tracker` brand name with `ExpenseEase`.
   - Removed the greeting headline (`Welcome back, John!`), fake `Go Premium` / `Upgrade Now` upsell card, and placeholder `john.doe@example.com` profile.
   - Updated offline fallback dataset to match `backend/database.py` seed records (October 2026).
   - Removed exclamation marks from toast messages and trailing periods from short error labels.
5. **Layout & Live Data Visualizations:**
   - Rebalanced the dashboard from two competing equal-width charts into an asymmetric `1.6fr / 1fr` split: wide live-data SVG cumulative spending line chart (`ExpensesTrend.jsx`) with interactive hover readout, beside a narrow ranked `By category` bar list (`ExpensesOverview.jsx`).
   - Built real views for `Categories`, `Budgets`, `Reports`, `Goals`, and `Settings` in `SecondaryViews.jsx` using live summary/category/transaction data.
6. **Lint & Build Health:**
   - Eliminated both `react(set-state-in-effect)` warnings by keying `TransactionModalInner` and using a cancelled async effect in `App.jsx`.
   - `npm run lint`: 0 errors, 0 warnings across 21 files.
   - `npm run build`: clean production bundle in `frontend/dist/`.

---

## 2. Updated Component Architecture

```mermaid
flowchart TD
    subgraph Root["App.jsx (State & View Orchestrator)"]
        Sidebar["Sidebar.jsx\n(Ledger & Planning Nav, SQLite Status, Profile)"]
        Main["App Main (1200px max, fadeRise transition)"]
        Modal["TransactionModal.jsx\n(Keyed Form Reset, Validation)"]
        Toast["NotificationToast.jsx\n(Live Region Alerts)"]
    end

    subgraph Shared["Shared Primitives"]
        Icons["Icons.jsx\n(Unified 16px, 1.5 stroke SVG set)"]
        Format["utils/format.js\n(formatCurrency, formatDateShort, SERIES_COLORS)"]
    end

    subgraph Dashboard["Dashboard View"]
        Header["DashboardHeader.jsx\n(Period Title, Picker, Currency, Add Entry)"]
        Stats["StatCards.jsx\n(4 Numbers-Only Tabular Cards)"]
        Split["Asymmetric Split (1.6fr / 1fr)"]
        Budgets["BudgetsSection.jsx\n(Monthly Cap Progress Meters)"]
        Recent["RecentTransactionsSection.jsx\n(Hairline Ledger Table)"]
    end

    subgraph Analytics["Analytics Split"]
        Trend["ExpensesTrend.jsx\n(Live SVG Line Chart + Hover Readout)"]
        Share["ExpensesOverview.jsx\n(Ranked Category Share Bars)"]
    end

    subgraph Views["Secondary Views"]
        TxView["TransactionsView.jsx\n(Filters, Search, Full Table, CSV Export)"]
        SecViews["SecondaryViews.jsx\n(Categories, Budgets, Reports, Goals, Settings)"]
    end

    Root --> Sidebar
    Root --> Main
    Main --> Dashboard
    Main --> Views
    Dashboard --> Header
    Dashboard --> Stats
    Dashboard --> Split
    Split --> Trend
    Split --> Share
    Dashboard --> Budgets
    Dashboard --> Recent
    Root --> Modal
    Root --> Toast
    Dashboard -.-> Shared
    Views -.-> Shared
```

---

## 3. Database Architecture & ER Diagram

No backend or database schema changes were made in this UI pass. Existing SQLite schema remains unchanged:

```mermaid
erDiagram
    CATEGORIES ||--o{ TRANSACTIONS : "categorizes"

    CATEGORIES {
        int id PK
        string name UK
        string type "income | expense"
        string color "Hex code"
        string icon "Icon identifier"
    }

    TRANSACTIONS {
        int id PK
        string title
        real amount "amount > 0"
        string type "income | expense"
        string category
        string date "YYYY-MM-DD"
        string notes
        timestamp created_at
    }
```

---

## 4. API Data Flow

No API contracts were changed. `frontend/src/services/api.js` continues calling `/api/health`, `/api/summary`, `/api/categories`, and `/api/transactions`.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as React Ledger UI
    participant API as Flask API (/api)
    participant DB as SQLite DB

    UI->>API: GET /api/health
    alt Backend Online
        API-->>UI: 200 OK (healthy)
        UI->>API: GET /api/summary, /api/categories, /api/transactions
        API->>DB: Query aggregates & filtered rows
        DB-->>API: Seeded / user records
        API-->>UI: 200 OK (live JSON)
    else Backend Offline
        API-->>UI: Unreachable
        UI-->>UI: Loads October 2026 fallback matching database.py seed data
    end
    User->>UI: Hover spending trend point / switch view / add entry
    UI-->>User: Immediate tabular readout or POST/PUT/DELETE sync
```

---

## 5. Verification Status
- **Lint (`cd frontend; npm run lint`):** 0 warnings, 0 errors (21 files, 104 rules).
- **Production Build (`cd frontend; npm run build`):** Passed (`dist/index.html` 0.78 kB, `dist/assets/index-2--1tVRR.css` 21.09 kB, `dist/assets/index-CrReN95k.js` 266.74 kB, built in 669ms).
- **Backend Changes:** None made (existing tests unaffected).

### 1.3 Default Currency Changed to Indian Rupees (`₹`)
- Changed default currency state from `$` (USD) to `₹` (INR) in `frontend/src/App.jsx`.
- Updated default `currency = '₹'` across `format.js`, `StatCards.jsx`, `ExpensesOverview.jsx`, `ExpensesTrend.jsx`, `BudgetsSection.jsx`, `RecentTransactionsSection.jsx`, and `TransactionModal.jsx`.
- Updated `formatCurrency()` in `frontend/src/utils/format.js` to use `en-IN` locale formatting when `currency === '₹'` (e.g., `₹1,20,000.00`).
- Reordered currency dropdown options in `DashboardHeader.jsx` and `SecondaryViews.jsx` so `INR` appears first while keeping `USD`, `EUR`, and `GBP` selectable.

```mermaid
flowchart LR
    State["App.jsx\ncurrency = '₹' (default)"] --> Formatter["utils/format.js\nformatCurrency / formatShortCurrency"]
    Formatter --> Locale{"currency === '₹'?"}
    Locale -->|Yes| IN["en-IN locale\ne.g. ₹1,20,000.00"]
    Locale -->|No| US["en-US locale\ne.g. $120,000.00"]
    IN --> UI["StatCards, Charts, Budgets,\nLedger Tables, Modals, Goals"]
    US --> UI
```
