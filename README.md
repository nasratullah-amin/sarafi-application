# Sarafi — Foreign Exchange & Hawala Remittance Management Platform

A high-integrity, multi-currency financial management platform engineered for institutional foreign exchange desks, money services businesses (MSB), and Hawala remittance corridor operators.

---

## Key Capabilities

- **Institutional Over-The-Counter (OTC) FX Terminal**
  - Live bid/ask quote broadcasting with configurable commission and market spreads.
  - Rapid multi-currency ticket entry with keyboard shortcuts (F2 to open terminal, Esc to dismiss).
  - Pre-settlement transaction review modals with idempotency locks and printable thermal/A4 trade receipts.

- **Hawala Remittance Corridor Network**
  - End-to-end remittance lifecycle management: Issuance, KYC verification, dual-authorization queue, and disbursement.
  - Multi-tiered corridor rules: Automatic supervisor approval requirement for transactions exceeding threshold limits (≥ $5,000 USD).
  - Counterparty agent settlement tracking, credit exposure monitoring, and contra-clearing voucher generation.

- **Cashbox & Vault Liquidity Operations**
  - Physical banknote counting per teller drawer across major trading currencies (USD, AFN, EUR, AED, PKR).
  - Discrepancy detection (Overage/Shortage) with dual-custody supervisor sign-off workflows.
  - Automated journal entry posting to Account 5040 (Cash Over/Short) for authorized variances.

- **Financial Accounting & Double-Entry General Ledger**
  - GAAP/IFRS-compliant double-entry bookkeeping engine with balanced debit/credit posting on every transaction event.
  - Standardized Chart of Accounts (Assets, Liabilities, Equity, Revenue, Expense).
  - Reversible transactions via compensatory counter-entries with full cryptographic audit hash logging.

- **Role-Based Access Control (RBAC) & Governance**
  - Segregation of duties across operational roles: Cashier, Branch Manager, Accountant, Compliance Auditor, Owner, and Administrator.
  - Immutable audit logs capturing every state change, actor credentials, client IP addresses, and operational timestamps.
  - Multi-branch support with branch-scoped data isolation and multi-language support (English, Dari, Pashto).

---

## Architecture Overview

```
├── src/
│   ├── components/       # Financial UI modules
│   │   ├── accounting/   # General Ledger, Chart of Accounts, Trial Balance
│   │   ├── admin/        # RBAC matrix, system operator management
│   │   ├── agents/       # Hawala partner settlements and corridor clearing
│   │   ├── audit/        # Authoritative compliance and activity audit trail
│   │   ├── cashbox/      # Teller drawers, vault balances, and cash counting
│   │   ├── common/       # Production design system components (Button, Modal, Drawer, etc.)
│   │   ├── customers/    # Customer registry, KYC documents, and account balances
│   │   ├── dashboard/    # Operational overview, turnover metrics, and quick actions
│   │   ├── exchange/     # Fast OTC trade execution, ticket review, and receipts
│   │   ├── layout/       # AppShell, responsive sidebar, topbar, and status bar
│   │   ├── notifications/# Operational alerts and approval notifications
│   │   ├── rates/        # Real-time exchange rate board and broadcast controls
│   │   ├── reconciliation/# Dual-authorization cash variance investigations
│   │   ├── remittance/   # Hawala issuance, payout modals, and status tracking
│   │   ├── search/       # Global command palette (⌘K) for transactions and counterparties
│   │   └── transactions/ # Transaction ledger, filtering, and reversal workflows
│   ├── context/          # Application state, RBAC role switcher, and localization
│   ├── data/             # Domain mock data and initial ledger seeds
│   ├── server/           # Backend Express service with RESTful API endpoints
│   │   ├── common/       # Auth enforcement, validation schemas, and error handlers
│   │   ├── database/     # In-memory database with ACID-like atomic execution
│   │   ├── modules/      # Domain service modules (exchange, remittance, cashboxes, etc.)
│   │   └── routes.ts     # API route handlers
│   ├── types/            # Financial TypeScript domain models and enums
│   └── utils/            # Financial precision formatters and calculation helpers
├── server.ts             # Express + Vite hybrid development and production server
└── vite.config.ts        # Vite build configuration
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone repository and install dependencies:
   ```bash
   npm install
   ```

2. Copy sample environment configuration:
   ```bash
   cp .env.example .env
   ```

3. Launch development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

---

## Security & Compliance Notes

- **Idempotency**: All exchange and remittance execution endpoints require client-generated idempotency keys (`X-Idempotency-Key`) to prevent duplicate balance deductions.
- **Audit Trails**: Non-repudiation audit trails record all administrative actions, rate revisions, and transaction reversals.
- **Segregation of Duties**: Sensitive operations (e.g., rate broadcasting, transaction reversals, and shortage write-offs) are guarded by role-based access checks.

