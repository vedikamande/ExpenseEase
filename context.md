# Project Context & Architecture Audit: ExpenseEase

> **File:** `context.md`  
> **Repository:** `https://github.com/vedikamande/ExpenseEase.git`  
> **Branch:** `main`  
> **Audit Date:** October 2026  
> **Role:** Senior Full-Stack Developer, Software Architect, Code Reviewer & DevOps Engineer  
> **Status:** Active Reference Document for Developers & AI Coding Agents  

---

## 1. Project Overview

**ExpenseEase** is a full-stack personal finance and expense management web application. It is engineered with a decoupled client-server architecture:
- A responsive Single Page Application (SPA) built with **React 19** and bundled with **Vite 8**.
- A lightweight, RESTful micro-backend built with **Python 3.11/3.13** and **Flask 3.1**.
- An embedded relational persistence layer using **SQLite 3**.
- Complete containerization via **Docker** and **Docker Compose**.
- Automated CI/CD through **GitHub Actions**.
- Production deployment templates for **Amazon Web Services (AWS)** (EC2, ECS Fargate, App Runner).

The application is designed to solve personal budget tracking friction by offering real-time balance calculations, spending category breakdowns, cashflow trend visualizations, currency flexibility, and CSV export capabilities without complex external dependencies.

---

## 2. Project Goals and Main Features

### Primary Goals
1. Provide an intuitive, low-latency interface to record income and expenses.
2. Deliver immediate visual financial analytics (Net Balance, Savings Rate, Category Distribution, Monthly Trends).
3. Ensure zero database setup friction locally (using SQLite file storage).
4. Maintain cloud-native portability via Docker containers and CI/CD pipelines.

### Main Features
- **Dashboard Summary:** Real-time metrics for Total Income, Total Expenses, Net Balance (with Surplus/Deficit status), and Savings Rate (% of income saved).
- **Interactive Visualizations:**
  - Expense Category breakdown with proportional progress bars and custom category color chips.
  - Pure SVG-rendered monthly trend bar chart (comparing Income vs. Expense across recent months).
- **Transaction Management:** Full CRUD (Create, Read, Update, Delete) for transactions with inline validations.
- **Filtering & Search:** Real-time search across transaction titles/notes, filter by transaction type (`All`, `Income`, `Expense`), and filter by category.
- **Export Capabilities:** Client-side CSV export of filtered transaction histories.
- **Multi-Currency Support:** Instant client-side switching between USD (`$`), INR (`₹`), EUR (`€`), and GBP (`£`).
- **Resilient Connectivity:** Live backend health status monitoring with fallback preview state if the backend is booting or temporarily offline.

---

## 3. Verified Technology Stack

| Layer | Technology | Version / Specification | Verified Location |
|---|---|---|---|
| **Runtime (Frontend)** | Node.js | v20 (Docker) / v24.14.1 (Host) | `frontend/Dockerfile`, Host Environment |
| **Framework (Frontend)**| React | `^19.3.1` | `frontend/package.json` |
| **DOM Engine** | React DOM | `^19.3.1` | `frontend/package.json` |
| **Bundler / Dev Server**| Vite | `^8.3.5` | `frontend/package.json`, `frontend/vite.config.js` |
| **Linter (Frontend)** | Oxlint | `^1.89.0` | `frontend/package.json`, `frontend/.oxlintrc.json` |
| **Styling** | Custom Vanilla CSS | CSS Variables & Grid / Flexbox | `frontend/src/index.css`, `frontend/src/App.css` |
| **Runtime (Backend)** | Python | 3.11-slim (Docker) / 3.13.1 (Host) | `backend/Dockerfile`, Host Environment |
| **Framework (Backend)** | Flask | `3.1.3` | `backend/requirements.txt`, `backend/app.py` |
| **WSGI Server** | Gunicorn | `>=21.0.0` | `backend/requirements.txt`, `backend/Dockerfile` |
| **CORS Middleware** | Flask-CORS | Fallback `@app.after_request` + `flask-cors` | `backend/app.py` |
| **Database** | SQLite | 3.x (Built-in Python `sqlite3`) | `backend/database.py`, `backend/data/expenseease.db` |
| **Container Engine** | Docker & Compose | Docker v29.9.2, Compose file v3.8 | `Dockerfile` (frontend/backend), `docker-compose.yml` |
| **Reverse Proxy** | Nginx | Alpine Linux | `frontend/nginx.conf`, `frontend/Dockerfile` |
| **CI/CD** | GitHub Actions | Workflows on Ubuntu Latest | `.github/workflows/ci-cd.yml` |
| **Cloud Target** | AWS | EC2, ECS Fargate, EFS, App Runner | `aws/` directory |

---

## 4. Complete Project Directory Structure

```text
ExpenseEase/
├── .github/
│   └── workflows/
│       └── ci-cd.yml               # Automated 3-job CI pipeline (test, build, docker)
├── aws/
│   ├── AWS_DEPLOYMENT.md           # Architectural documentation for AWS deployment
│   ├── ec2-deploy.sh               # One-click Ubuntu EC2 deployment script
│   └── task-definition.json        # Amazon ECS Fargate task definition with EFS mount
├── backend/
│   ├── data/
│   │   └── expenseease.db          # Embedded SQLite database binary
│   ├── tests/
│   │   └── test_api.py             # Python unittest suite covering all API endpoints
│   ├── __pycache__/                # Bytecode cache (git-ignored)
│   ├── .dockerignore               # Ignores pycache, virtual environments, .db files
│   ├── app.py                      # Flask REST application entry point & route handlers
│   ├── database.py                 # SQLite connection, DDL table definitions & seed data
│   ├── Dockerfile                  # Python 3.11-slim production container
│   └── requirements.txt            # Python dependencies (Flask, Flask-Cors, Gunicorn)
├── frontend/
│   ├── dist/                       # Production build output (git-ignored)
│   ├── node_modules/               # Installed npm dependencies (git-ignored)
│   ├── public/
│   │   ├── favicon.svg             # Application browser favicon
│   │   └── icons.svg               # SVG sprite sheet
│   ├── src/
│   │   ├── assets/                 # Static graphical assets (hero.png, react.svg, vite.svg)
│   │   ├── components/
│   │   │   ├── AnalyticsCharts.jsx     # Category breakdown bars & SVG monthly trend chart
│   │   │   ├── Header.jsx              # Navigation bar, brand logo, status pill, currency select
│   │   │   ├── NotificationToast.jsx   # Non-blocking success/error feedback banner
│   │   │   ├── StatCards.jsx           # Net Balance, Income, Expense, and Savings Rate cards
│   │   │   ├── TransactionFilters.jsx  # Search bar, type pills, category dropdown, CSV export
│   │   │   ├── TransactionList.jsx     # Tabular transaction view with Edit and Delete actions
│   │   │   └── TransactionModal.jsx    # Add/Edit transaction form modal with validation
│   │   ├── services/
│   │   │   └── api.js                  # Centralized Fetch API abstraction layer
│   │   ├── App.css                     # Component and layout stylesheets
│   │   ├── App.jsx                     # Top-level state holder and component composition
│   │   ├── index.css                   # Global reset, typography, and dark-mode CSS tokens
│   │   └── main.jsx                    # React 19 root DOM mount point
│   ├── .dockerignore               # Ignores node_modules and dist for Docker builds
│   ├── .gitignore                  # Frontend-specific Git exclusions
│   ├── .oxlintrc.json              # Oxlint linting rules
│   ├── Dockerfile                  # Multi-stage Docker build (Node 20 -> Nginx Alpine)
│   ├── index.html                  # HTML5 template entry point
│   ├── nginx.conf                  # Nginx configuration (SPA routing & /api/ reverse proxy)
│   ├── package-lock.json           # Exact npm dependency lockfile
│   ├── package.json                # Project scripts and dependencies
│   ├── README.md                   # Vite template documentation
│   └── vite.config.js              # Vite bundler configuration & local /api proxy
├── .gitignore                      # Root Git ignore rules (Python, Node, DB, OS files)
├── docker-compose.yml              # Local multi-service orchestration with persistent volume
├── personname.md                   # AIRA documentation protocol compliance file
├── README.md                       # Comprehensive project README & developer guide
├── vedika.md                       # Developer documentation protocol mirror
└── context.md                      # Comprehensive architectural audit (this file)
```

---

## 5. Application Architecture

```mermaid
flowchart TD
    subgraph ClientLayer["Frontend Client (Browser)"]
        User["User Interaction"]
        ReactUI["React 19 Dashboard (App.jsx)"]
        State["React State (Transactions, Summary, Filters)"]
        APIService["api.js Service Client"]
        
        User --> ReactUI
        ReactUI --> State
        State --> APIService
    end

    subgraph GatewayLayer["Routing & Gateway Layer"]
        DevProxy["Vite Dev Server Proxy (:3000 -> :5000)"]
        ProdNginx["Nginx Reverse Proxy (:80)"]
    end

    subgraph BackendLayer["Backend Application Layer"]
        FlaskRouter["Flask Routes (backend/app.py)"]
        Validation["Input Sanitization & Validation"]
        AnalyticsEngine["Financial Aggregations & Metrics"]
        CORSHandler["CORS Preflight & Header Management"]
        
        FlaskRouter --> CORSHandler
        FlaskRouter --> Validation
        FlaskRouter --> AnalyticsEngine
    end

    subgraph PersistenceLayer["Storage & Data Layer"]
        DBHandler["SQLite Handler (backend/database.py)"]
        SQLiteFile[("expenseease.db (SQLite3)")]
        DockerVol["Docker Named Volume: sqlite_data"]
        
        DBHandler --> SQLiteFile
        SQLiteFile --- DockerVol
    end

    APIService -.->|Development| DevProxy
    APIService -.->|Production| ProdNginx
    DevProxy --> FlaskRouter
    ProdNginx --> FlaskRouter
    Validation --> DBHandler
    AnalyticsEngine --> DBHandler
```

---

## 6. Frontend Architecture

### Component Hierarchy
- **`main.jsx`**: Bootstraps React 19 via `createRoot(document.getElementById('root'))`.
- **`App.jsx`**: Central state container. Manages transactions list, summary metrics, categories, active filters, modal visibility, current edit target, currency symbol, and toast alerts.
  - **`Header.jsx`**: Brand presentation, online/offline status pill with retry trigger, currency selector (`$`, `₹`, `€`, `£`), refresh button, and modal trigger.
  - **`StatCards.jsx`**: Four primary metric cards: Net Balance, Total Income, Total Expenses, and Savings Rate.
  - **`AnalyticsCharts.jsx`**: Visual breakdown.
    - Category distribution with percentage chips and proportional colored progress bars.
    - Scalable Vector Graphics (SVG) responsive bar chart displaying monthly income vs. expense comparison.
  - **`TransactionFilters.jsx`**: Search input with debounce/clear, type pills (`all`, `income`, `expense`), category selector, and CSV export action.
  - **`TransactionList.jsx`**: Table rendering transactions with type badges, formatted amounts, notes, edit button, and delete confirmation button. Includes fallback empty states.
  - **`TransactionModal.jsx`**: Modal form with mode toggle (`Expense` vs `Income`), title, amount, category (dynamically filtered by type), date picker, and notes.
  - **`NotificationToast.jsx`**: Fixed bottom-right toast with 4-second auto-dismiss.

### State Management & Data Flow
- **Local State:** Implemented via standard React `useState` and `useCallback` hooks.
- **Side Effects:** `useEffect` triggers `fetchData()` on mount and when filter criteria change.
- **Offline Resilience:** If `api.checkHealth()` fails or returns offline, `App.jsx` seamlessly populates a demo offline dataset so UI reviewers can test functionality without a crashing screen.

---

## 7. Backend Architecture

### Application Structure
- **Framework:** Flask 3.1 application instantiated in `backend/app.py`.
- **Connection Management:** `database.py` defines `get_db_connection()` which creates a per-request SQLite connection with `conn.row_factory = sqlite3.Row` and enables foreign key enforcement (`PRAGMA foreign_keys = ON`).
- **CORS Handling:**
  - Attempts to import `flask_cors.CORS`.
  - Implements a resilient native fallback using `@app.after_request` (injecting `Access-Control-Allow-Origin: *`, `Methods`, and `Headers`) and `@app.before_request` to intercept `OPTIONS` preflight requests cleanly.
- **Analytics Engine:** Computed dynamically in SQL inside `/api/summary`:
  - `total_income`: `SUM(amount) WHERE type = 'income'`
  - `total_expenses`: `SUM(amount) WHERE type = 'expense'`
  - `net_balance`: `total_income - total_expenses`
  - `savings_rate`: `((income - expense) / income) * 100`
  - `category_breakdown`: Groups expenses by category with calculated percentage and assigned hex color.
  - `monthly_trend`: Groups records by `strftime('%Y-%m', date)` to provide 6-month comparative cashflow.

---

## 8. API Endpoints and Contracts

### 8.1 Health Check
- **`GET /api/health`**
  - **Description:** Verifies API health and SQLite database connectivity.
  - **Response (`200 OK`):**
    ```json
    {
      "status": "healthy",
      "service": "ExpenseEase API",
      "database": "connected",
      "timestamp": "2026-10-29T07:00:00.000000Z"
    }
    ```

### 8.2 Summary & Analytics
- **`GET /api/summary`**
  - **Description:** Aggregated financial dashboard statistics.
  - **Response (`200 OK`):**
    ```json
    {
      "total_income": 4250.00,
      "total_expenses": 1684.75,
      "net_balance": 2565.25,
      "savings_rate": 60.4,
      "total_transactions": 8,
      "category_breakdown": [
        {
          "category": "Housing & Rent",
          "total": 1200.00,
          "count": 1,
          "percentage": 71.2,
          "color": "#ef4444"
        }
      ],
      "monthly_trend": [
        {
          "month": "2026-10",
          "income": 4250.00,
          "expense": 1684.75,
          "balance": 2565.25
        }
      ]
    }
    ```

### 8.3 Categories API
- **`GET /api/categories`**
  - **Query Params:** `type` (optional: `income` | `expense`).
  - **Response (`200 OK`):** Array of category objects (`id`, `name`, `type`, `color`, `icon`).
- **`POST /api/categories`**
  - **Payload:** `{"name": "Freelance", "type": "income", "color": "#06b6d4", "icon": "Laptop"}`
  - **Response (`201 Created`):** Newly created category object.

### 8.4 Transactions API
- **`GET /api/transactions`**
  - **Query Params:**
    - `type` (`all`, `income`, `expense`)
    - `category` (category name string)
    - `search` (substring match on `title` or `notes`)
    - `start_date`, `end_date` (`YYYY-MM-DD`)
    - `sort_by` (`date`, `amount`, `title`, `id`)
    - `order` (`asc`, `desc`)
  - **Response (`200 OK`):** Array of transaction objects.
- **`GET /api/transactions/<id>`**
  - **Response (`200 OK`):** Single transaction object.
  - **Response (`404 Not Found`):** `{"error": "Transaction not found"}`
- **`POST /api/transactions`**
  - **Validation:** `title` (required), `amount` (> 0), `type` (`income` or `expense`), `category` (required), `date` (`YYYY-MM-DD`).
  - **Payload:**
    ```json
    {
      "title": "Grocery Market",
      "amount": 85.50,
      "type": "expense",
      "category": "Food & Dining",
      "date": "2026-10-25",
      "notes": "Weekly produce"
    }
    ```
  - **Response (`201 Created`):** Full transaction object with assigned `id` and `created_at`.
  - **Response (`400 Bad Request`):** `{"errors": ["Amount must be greater than 0"]}`
- **`PUT /api/transactions/<id>`**
  - **Description:** Updates an existing transaction.
  - **Response (`200 OK`):** Updated transaction object.
- **`DELETE /api/transactions/<id>`**
  - **Response (`200 OK`):** `{"message": "Transaction deleted successfully", "id": 1}`

---

## 9. Database and Data Storage

### Database Engine
- **Engine:** SQLite 3
- **File Location:** `backend/data/expenseease.db` (overrideable via `SQLITE_DB_PATH` environment variable).

### Relational Schema (DDL)

```sql
-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    type TEXT CHECK(type IN ('income', 'expense')) NOT NULL,
    color TEXT NOT NULL,
    icon TEXT NOT NULL
);

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    amount REAL NOT NULL CHECK(amount > 0),
    type TEXT CHECK(type IN ('income', 'expense')) NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Seeding Logic
On initial startup, `database.init_db()` checks if `categories` and `transactions` tables are empty. If empty, it populates:
- 14 default categories (5 Income, 9 Expense) with designated colors and icon keys.
- 8 initial sample transactions to populate dashboard analytics immediately.

---

## 10. Authentication and Authorization

- **Current Status:** **Not implemented.**
- **Details:** The current architecture operates as a single-user personal tracker. All endpoints are open and public without session tokens, API keys, or user ID scoping.
- **Roadmap Requirement:** For multi-user or cloud multi-tenant deployment, user authentication (JWT or OAuth2/Cognito) and user-scoped data (`user_id` foreign key on transactions) must be added.

---

## 11. Important Files and Their Responsibilities

| File | Primary Responsibility |
|---|---|
| `backend/app.py` | Primary Flask application, routing, CORS, request validation, and analytics logic. |
| `backend/database.py` | SQLite connection factory, schema creation, constraint configuration, and default seeding. |
| `backend/tests/test_api.py` | Unit test suite testing health, CRUD, error validation, and summary calculations. |
| `frontend/src/App.jsx` | Orchestrates top-level application state, data polling, modals, and toasts. |
| `frontend/src/services/api.js` | Fetch API client with query parameter building and error formatting. |
| `frontend/src/components/AnalyticsCharts.jsx` | Renders SVG monthly trend chart and category spending progress bars. |
| `frontend/src/components/StatCards.jsx` | Renders financial KPI metric cards. |
| `frontend/src/components/TransactionModal.jsx` | Add/Edit transaction form with client-side validation. |
| `frontend/src/components/TransactionList.jsx` | Transaction table with delete confirmation and edit triggers. |
| `docker-compose.yml` | Multi-container setup orchestrating frontend, backend, and persistent volume. |
| `.github/workflows/ci-cd.yml` | GitHub Actions workflow ensuring test passes, builds, and Docker validation. |
| `aws/ec2-deploy.sh` | Automated shell script to configure Docker and launch ExpenseEase on AWS EC2. |

---

## 12. Frontend-to-Backend Data Flow

1. **User Action:** User submits a new expense in `TransactionModal.jsx`.
2. **Client Validation:** Form validates that `title` is non-empty, `amount` is positive, and a category is chosen.
3. **API Dispatch:** `api.createTransaction()` executes a `POST /api/transactions` request.
4. **Proxy Forwarding:**
   - *In Development:* Vite dev server proxies `/api/*` to `http://127.0.0.1:5000`.
   - *In Production:* Nginx proxies `/api/*` to `http://backend:5000`.
5. **Backend Processing:** Flask parses JSON, validates constraints, opens a connection, executes `INSERT INTO transactions`, and commits.
6. **Response:** Flask returns `201 Created` with the new transaction object.
7. **UI Synchronization:** React receives the response, displays a success toast, and invokes `fetchData()`, updating `summary`, `category_breakdown`, `monthly_trend`, and `transactions` simultaneously.

---

## 13. Environment Variables and Configuration

| Variable | Scope | Default Value | Description |
|---|---|---|---|
| `PORT` | Backend | `5000` | Port on which Flask/Gunicorn listens. |
| `FLASK_DEBUG` | Backend | `false` | Enables/disables Flask debug mode. |
| `SQLITE_DB_PATH` | Backend | `backend/data/expenseease.db` | Absolute path to SQLite database file. |
| `VITE_API_URL` | Frontend | `""` (empty, uses `/api` proxy) | Base URL for backend API requests. |

---

## 14. Installation and Setup Instructions

### Prerequisites
- Python 3.10+ installed
- Node.js 18+ and npm installed
- Git installed
- Docker (optional, for containerized run)

### Local Setup
```bash
# 1. Clone repository
git clone https://github.com/vedikamande/ExpenseEase.git
cd ExpenseEase

# 2. Setup Backend
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
# source venv/bin/activate
pip install -r requirements.txt
python database.py

# 3. Setup Frontend
cd ../frontend
npm install
```

---

## 15. Commands to Run the Frontend and Backend

### Local Development (Two Terminals)

**Terminal 1 (Backend):**
```powershell
cd backend
python app.py
```
*Backend URL:* `http://localhost:5000`  
*Health Check:* `http://localhost:5000/api/health`

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm run dev
```
*Frontend URL:* `http://localhost:3000`

---

## 16. Build and Test Commands

### Backend Automated Unit Tests
```powershell
python -m unittest backend/tests/test_api.py
```
*Result:* 6 tests passed in 0.247s (`OK`).

### Frontend Production Build
```powershell
cd frontend
npm run build
```
*Result:* Built production bundle to `frontend/dist/` in 340ms.

### Frontend Linting
```powershell
cd frontend
npm run lint
```
*Result:* Ran `oxlint` across 11 files (0 errors, 3 linter purity warnings).

---

## 17. Git Workflow and Repository Conventions

- **Default Branch:** `main`
- **Remote Origin:** `https://github.com/vedikamande/ExpenseEase.git`
- **Commit Message Format:** Descriptive imperative summary (`"Add category filter to transaction table"`, `"Fix SQLite connection timeout in tests"`).
- **Branching Strategy:** Feature branches (`feature/feature-name`) merged via Pull Request into `main`.

---

## 18. Docker Configuration

### Backend Container (`backend/Dockerfile`)
- Base image: `python:3.11-slim`
- Installs dependencies from `requirements.txt`
- Exposes port `5000`
- Production command: `gunicorn --bind 0.0.0.0:5000 --workers 2 app:app`

### Frontend Container (`frontend/Dockerfile`)
- Stage 1: `node:20-alpine` builds React SPA with `npm run build`
- Stage 2: `nginx:alpine` serves static files from `/usr/share/nginx/html`
- Uses custom `nginx.conf` to handle client-side SPA routing and proxy `/api/` traffic to `backend:5000`

### Multi-Service Compose (`docker-compose.yml`)
```powershell
# Start both containers in background
docker-compose up -d --build

# Stop all containers
docker-compose down
```
- Data persistence guaranteed via named volume `sqlite_data` mounted at `/app/data`.

---

## 19. CI/CD Pipeline

The `.github/workflows/ci-cd.yml` workflow triggers on `push` and `pull_request` to `main`:
1. **Job 1: `backend-tests`**: Runs on Ubuntu, installs Python 3.11, installs `requirements.txt`, executes `test_api.py`.
2. **Job 2: `frontend-build`**: Runs on Ubuntu, installs Node.js 20, runs `npm install` and `npm run build`.
3. **Job 3: `docker-build`**: Validates that both backend and frontend Docker images build cleanly using Docker Buildx.

---

## 20. AWS Architecture and Deployment

### Architecture on AWS
- **Option 1 (EC2):** Single EC2 instance running Docker & Docker Compose via `aws/ec2-deploy.sh`. Inbound port 80 open to web traffic.
- **Option 2 (ECS Fargate):** Serverless container deployment defined in `aws/task-definition.json`. SQLite persistent volume backed by Amazon Elastic File System (EFS).
- **Option 3 (App Runner / S3):** Backend deployed on AWS App Runner; frontend deployed on AWS S3 with CloudFront CDN distribution.

---

## 21. Security Considerations

1. **SQL Injection Defense:** Fully mitigated in all CRUD queries through SQLite parameterized queries (`?`).
2. **Cross-Origin Resource Sharing (CORS):** Current wildcard `*` allows any origin. Must be restricted in production to the trusted client domain.
3. **Secrets & Credentials:** Zero hardcoded secrets, API tokens, or passwords exist in the codebase.
4. **Data Validation:** Strict numerical checks (`amount > 0`) and enumerated checks (`type IN ('income', 'expense')`) are enforced at both the SQLite DDL level and the Flask application layer.

---

## 22. Known Bugs and Current Limitations

1. **Authentication Absence:** Single-user data space; anyone with network access can view or delete transactions.
2. **SQLite Cloud Concurrency:** SQLite is file-based. If deployed across multiple scaled ECS tasks, file lock collisions will occur unless switched to PostgreSQL or MySQL.
3. **React Compiler Purity Warnings:** Oxlint flagged `new Date()` within initial state and `setState` inside effect hooks in `TransactionModal.jsx` and `App.jsx`.

---

## 23. Test Coverage and Test Results

### Verified Execution Results

```text
C:\Users\VEDIKA MANDE\OneDrive\Pictures\Desktop\ExpenseEase> python -m unittest backend/tests/test_api.py
......
----------------------------------------------------------------------
Ran 6 tests in 0.247s

OK
```

### Coverage Breakdown
| Test Case | Method Verified | Status |
|---|---|---|
| `test_health_check` | `GET /api/health` | **PASSED** |
| `test_get_categories` | `GET /api/categories` | **PASSED** |
| `test_create_and_get_transaction` | `POST` & `GET /api/transactions/<id>` | **PASSED** |
| `test_invalid_transaction_creation` | Rejection of negative amounts & invalid types | **PASSED** |
| `test_update_and_delete_transaction` | `PUT` & `DELETE /api/transactions/<id>` | **PASSED** |
| `test_summary_calculation` | Financial analytics aggregation logic | **PASSED** |

---

## 24. Audit Findings and Recommended Fixes

### Finding Summary Matrix
| Finding ID | Severity | File / Component | Category | Status |
|---|---|---|---|---|
| **FIND-01** | **HIGH** | `backend/app.py` | Authentication & Security | Pending |
| **FIND-02** | **HIGH** | `backend/app.py` | CORS Security | Pending |
| **FIND-03** | **MEDIUM** | `backend/database.py`, `aws/task-definition.json` | Database Concurrency | Pending |
| **FIND-04** | **MEDIUM** | `backend/app.py` | Input DoS & Rate Limiting | Pending |
| **FIND-05** | **MEDIUM** | `frontend/src/components/TransactionModal.jsx` | React Purity / Linting | Pending |
| **FIND-06** | **MEDIUM** | `backend/database.py` | Relational Integrity | Pending |
| **FIND-07** | **LOW** | `frontend/src/assets/` | Dead Code / Assets | Pending |
| **FIND-08** | **LOW** | `frontend/package.json` | Automated Frontend Testing | Pending |

---

### Detailed Findings

#### [FIND-01] [HIGH] Missing Authentication and User Isolation
- **Location:** `backend/app.py`
- **Issue:** No authentication mechanism (JWT, Session, OAuth). All API endpoints are publicly accessible and read/modify the same unpartitioned data table.
- **Why It Matters:** Any user accessing the URL can see, edit, or delete another user's financial records.
- **Recommended Fix:** Implement token-based authentication (Flask-JWT-Extended), add a `users` table, and append `WHERE user_id = current_user_id` to all transaction queries.

#### [FIND-02] [HIGH] Wildcard CORS Allowed in Production
- **Location:** `backend/app.py` (lines 12–21)
- **Issue:** `Access-Control-Allow-Origin: *` is set globally.
- **Why It Matters:** Allows any malicious site running in a user's browser to execute unauthorized cross-origin requests to the API.
- **Recommended Fix:** Read allowed origins from an environment variable `ALLOWED_ORIGINS` (defaulting to the frontend host in production).

#### [FIND-03] [MEDIUM] SQLite Concurrency Limitations in Cloud Environments
- **Location:** `backend/database.py`, `aws/task-definition.json`
- **Issue:** SQLite uses file-level locking for writes. When deployed across multiple ECS containers mounting the same EFS volume, high concurrent writes can trigger `sqlite3.OperationalError: database is locked`.
- **Why It Matters:** Limits vertical and horizontal scalability on AWS.
- **Recommended Fix:** For single-instance EC2, SQLite is sufficient. For multi-container ECS deployments, migrate to managed Amazon RDS (PostgreSQL or MySQL).

#### [FIND-04] [MEDIUM] Missing Rate Limiting & String Length Constraints
- **Location:** `backend/app.py` (lines 127–148)
- **Issue:** `title` and `notes` fields have no maximum length validation; no rate limiter is installed.
- **Why It Matters:** A malicious actor could send multi-megabyte strings in `notes` to exhaust disk storage or spam the creation endpoint.
- **Recommended Fix:** Add `len(title) > 100` and `len(notes) > 1000` checks; integrate `Flask-Limiter` with a rule such as `100 per minute`.

#### [FIND-05] [MEDIUM] React Hook Linter Warnings (`oxlint`)
- **Location:** `frontend/src/components/TransactionModal.jsx` (line 18, 27) & `frontend/src/App.jsx` (line 102)
- **Issue:** Initializing state with `new Date()` is flagged as impure; calling `setState` synchronously within `useEffect` can cause redundant renders.
- **Why It Matters:** Causes React compiler optimization skips and minor performance degradation.
- **Recommended Fix:** Compute default dates inside an event handler or pass as props; derive state or trigger data fetches using dedicated action handlers.

#### [FIND-06] [MEDIUM] Missing Foreign Key on `transactions.category`
- **Location:** `backend/database.py` (line 35)
- **Issue:** `transactions.category` stores raw text instead of referencing `categories(name)` with a foreign key constraint.
- **Why It Matters:** If a category is renamed or deleted, orphaned text references remain.
- **Recommended Fix:** Define `category_id INTEGER REFERENCES categories(id)` or `FOREIGN KEY (category) REFERENCES categories(name) ON UPDATE CASCADE`.

#### [FIND-07] [LOW] Unused Template Assets in Frontend
- **Location:** `frontend/src/assets/hero.png`, `react.svg`, `vite.svg`
- **Issue:** Leftover default template files in the repository.
- **Why It Matters:** Increases repository weight unnecessarily (~25 KB).
- **Recommended Fix:** Delete unused SVGs and PNGs in future cleanup refactors.

#### [FIND-08] [LOW] Lack of Automated Frontend Component Tests
- **Location:** `frontend/package.json`
- **Issue:** No test framework (e.g., Vitest + React Testing Library) configured for the frontend.
- **Why It Matters:** Regression testing currently relies solely on build compilation and lint checks.
- **Recommended Fix:** Add Vitest and write smoke tests for `StatCards.jsx` and `TransactionModal.jsx`.

---

## 25. Pending Tasks and Development Roadmap

### Phase 1: Security & Hardening (Immediate Next Steps)
- [ ] Add input string truncation on `title` (max 120 chars) and `notes` (max 1000 chars).
- [ ] Restrict CORS origins via `ALLOWED_ORIGINS` environment variable.
- [ ] Fix React purity warnings in `TransactionModal.jsx`.

### Phase 2: Feature Enhancements
- [ ] Multi-user authentication (User Registration, Login, JWT tokens).
- [ ] Custom monthly budget limit alerts (visual progress bar exceeding threshold).
- [ ] Recurring transactions scheduler (e.g., automated monthly subscriptions).

### Phase 3: Production Cloud Migration
- [ ] Add PostgreSQL / MySQL driver support alongside SQLite.
- [ ] Setup AWS RDS instance and update ECS task definition.
- [ ] Configure custom domain with SSL/TLS certificate via AWS Certificate Manager (ACM).

---

## 26. Instructions for Future AI Coding Agents

When working on this codebase in future sessions, follow these mandatory protocols:

1. **Do Not Break Persistence:** SQLite data is stored in `backend/data/expenseease.db`. Never commit raw `.db` test files to Git. Keep `SQLITE_DB_PATH` configurable.
2. **Preserve Decoupled Routing:**
   - In frontend development, always keep the Vite proxy configured in `frontend/vite.config.js` pointing to `http://127.0.0.1:5000`.
   - Never hardcode `http://localhost:5000` inside `src/services/api.js`; keep `import.meta.env.VITE_API_URL || '/api'`.
3. **Execute Verification Tests:**
   - Before completing any backend changes, run: `python -m unittest backend/tests/test_api.py`.
   - Before completing any frontend changes, run: `cd frontend; npm run build` and `npm run lint`.
4. **Comply with Documentation Protocols:**
   - When modifying schemas, APIs, or system architecture, immediately update `context.md`, `personname.md`, and `vedika.md` with updated Mermaid diagrams and API specifications.

