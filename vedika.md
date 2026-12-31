# ExpenseEase — Technical System Documentation

**Author / Maintainer:** Vedika Mande / AIRA Engineering Assistant  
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
- Replaced purple/indigo gradients, rainbow pastel icon tiles, emojis, greeting headline, and fake `Go Premium` upsell card with a quiet warm stone-neutral ramp, single `#1f5f4a` accent, and honest local SQLite status.
- Added unified `Icons.jsx` (16px, stroke `1.5`, `currentColor`) and `utils/format.js` for consistent currency/date formatting.
- Converted dashboard analytics to an asymmetric `1.6fr / 1fr` split (live cumulative spending chart with hover tooltip + ranked `By category` bar list).
- Added functional `Categories`, `Budgets`, `Reports`, `Goals`, and `Settings` views in `SecondaryViews.jsx`.
- Fixed both `oxlint` warnings (`react(set-state-in-effect)`) in `App.jsx` and `TransactionModal.jsx`.
- Aligned offline demo data with `backend/database.py` seed records (October 2026).

---

## 2. Component Architecture

```mermaid
flowchart TD
    App["App.jsx"] --> Sidebar["Sidebar.jsx"]
    App --> Main["Main View"]
    Main --> Header["DashboardHeader.jsx"]
    Main --> Stats["StatCards.jsx"]
    Main --> Split["Analytics Split (1.6fr / 1fr)"]
    Split --> Trend["ExpensesTrend.jsx"]
    Split --> Share["ExpensesOverview.jsx"]
    Main --> Budgets["BudgetsSection.jsx"]
    Main --> Recent["RecentTransactionsSection.jsx"]
    Main -.-> TxView["TransactionsView.jsx"]
    Main -.-> Secondary["SecondaryViews.jsx"]
    App --> Modal["TransactionModal.jsx"]
    App --> Toast["NotificationToast.jsx"]
```

---

## 3. Database Architecture

No backend or SQLite schema changes were made in this UI pass.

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

## 4. Verification Status
- **Lint (`cd frontend; npm run lint`):** 0 warnings, 0 errors (21 files, 104 rules).
- **Production Build (`cd frontend; npm run build`):** Passed in 669ms (`dist/`).
- **Backend / API:** Unchanged.

### 1.3 Default Currency Changed to Indian Rupees (`₹`)
- Changed default currency from `$` (USD) to `₹` (INR) in `App.jsx`, `utils/format.js`, and all dashboard/modal components.
- Enabled `en-IN` locale grouping in `formatCurrency()` when `currency === '₹'`.
- Moved `INR` to the top of currency selectors in `DashboardHeader.jsx` and `SecondaryViews.jsx`.
