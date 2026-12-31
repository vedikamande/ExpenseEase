import React, { useState } from 'react';
import ExpensesOverview from './ExpensesOverview';
import BudgetsSection from './BudgetsSection';
import { formatCurrency, SERIES_COLORS, normalizeCategoryLabel } from '../utils/format';
import { IconDownload, IconRefresh } from './Icons';

export function CategoriesView({ summary, categories = [], currency }) {
  const incomeCats = categories.filter((c) => c.type === 'income');
  const expenseCats = categories.filter((c) => c.type === 'expense');

  return (
    <div className="view-stack">
      <header className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">
            <span className="mono">{categories.length}</span> ledger categories across income and expenses
          </p>
        </div>
      </header>

      <div className="split-grid">
        <ExpensesOverview summary={summary} currency={currency} />

        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Directory</h2>
              <p className="card-caption">Available labels for new entries</p>
            </div>
          </div>

          <div className="cat-dir-group">
            <div className="cat-dir-heading">Expenses</div>
            <div className="cat-dir-list">
              {expenseCats.map((c, idx) => (
                <div key={c.id || c.name} className="cat-dir-row">
                  <span
                    className="cat-dot"
                    style={{ backgroundColor: SERIES_COLORS[idx % SERIES_COLORS.length] }}
                  />
                  <span>{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cat-dir-group">
            <div className="cat-dir-heading">Income</div>
            <div className="cat-dir-list">
              {incomeCats.map((c) => (
                <div key={c.id || c.name} className="cat-dir-row">
                  <span className="cat-dot dot-income" />
                  <span>{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function BudgetsView({ summary, currency }) {
  const budgets = summary?.budgets || [];
  const totalLimit = budgets.reduce((s, b) => s + (Number(b.limit) || 0), 0);
  const totalSpent = budgets.reduce((s, b) => s + (Number(b.spent) || 0), 0);
  const remaining = totalLimit - totalSpent;

  return (
    <div className="view-stack">
      <header className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Budgets</h1>
          <p className="page-subtitle">Monthly spending limits tracked against actual entries</p>
        </div>
      </header>

      <section className="stat-grid stat-grid-3">
        <div className="stat-card">
          <span className="stat-label">Combined cap</span>
          <span className="stat-value mono">{formatCurrency(totalLimit, currency)}</span>
          <span className="stat-meta is-muted">{budgets.length} tracked categories</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Spent so far</span>
          <span className="stat-value mono">{formatCurrency(totalSpent, currency)}</span>
          <span className="stat-meta is-muted">
            {totalLimit > 0 ? `${((totalSpent / totalLimit) * 100).toFixed(1)}% of combined cap` : 'No cap set'}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Remaining</span>
          <span className="stat-value mono">
            {remaining < 0 ? '-' : ''}
            {formatCurrency(remaining, currency)}
          </span>
          <span className={`stat-meta ${remaining >= 0 ? 'is-positive' : 'is-negative'}`}>
            {remaining >= 0 ? 'Within monthly limit' : 'Over monthly limit'}
          </span>
        </div>
      </section>

      <BudgetsSection summary={summary} currency={currency} showHeading={false} />
    </div>
  );
}

export function ReportsView({ summary, currency, onExportCsv }) {
  const monthly = summary?.monthly_trend || [];
  const breakdown = summary?.category_breakdown || [];

  return (
    <div className="view-stack">
      <header className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Monthly income, spending, and net cashflow summary</p>
        </div>
        <div className="page-header-actions">
          <button type="button" onClick={onExportCsv} className="btn-secondary">
            <IconDownload size={16} />
            <span>Export CSV</span>
          </button>
        </div>
      </header>

      <section className="card ledger-card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Monthly statement</h2>
            <p className="card-caption">Grouped from recorded transactions</p>
          </div>
        </div>
        <div className="ledger-table-wrap">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Month</th>
                <th className="align-right">Income</th>
                <th className="align-right">Expenses</th>
                <th className="align-right">Net</th>
              </tr>
            </thead>
            <tbody>
              {monthly.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty-cell">No monthly records available yet</td>
                </tr>
              ) : (
                monthly.map((row) => (
                  <tr key={row.month}>
                    <td className="mono cell-title">{row.month}</td>
                    <td className="mono align-right is-income">{formatCurrency(row.income, currency)}</td>
                    <td className="mono align-right">{formatCurrency(row.expense, currency)}</td>
                    <td className={`mono align-right ${row.balance >= 0 ? 'is-income' : 'is-negative'}`}>
                      {row.balance < 0 ? '-' : ''}
                      {formatCurrency(row.balance, currency)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card ledger-card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Category totals</h2>
            <p className="card-caption">Expense breakdown by count and share</p>
          </div>
        </div>
        <div className="ledger-table-wrap">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Category</th>
                <th className="align-right">Entries</th>
                <th className="align-right">Share</th>
                <th className="align-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {breakdown.map((row, idx) => (
                <tr key={row.category}>
                  <td className="cell-title">
                    <span className="cat-label">
                      <span
                        className="cat-dot"
                        style={{ backgroundColor: SERIES_COLORS[idx % SERIES_COLORS.length] }}
                      />
                      {normalizeCategoryLabel(row.category)}
                    </span>
                  </td>
                  <td className="mono align-right cell-date">{row.count ?? '—'}</td>
                  <td className="mono align-right cell-date">{Number(row.percentage).toFixed(1)}%</td>
                  <td className="mono align-right cell-amount">{formatCurrency(row.total, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function GoalsView({ summary, currency }) {
  const [targetAmount, setTargetAmount] = useState(10000);
  const netBalance = Math.max(Number(summary?.net_balance) || 0, 0);
  const progressPct = targetAmount > 0 ? Math.min((netBalance / targetAmount) * 100, 100) : 0;
  const remaining = Math.max(targetAmount - netBalance, 0);

  return (
    <div className="view-stack">
      <header className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Goals</h1>
          <p className="page-subtitle">Measure your current net balance against a savings target</p>
        </div>
      </header>

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Emergency reserve</h2>
            <p className="card-caption">Calculated locally from your current net balance</p>
          </div>
          <span className="goal-pct mono">{progressPct.toFixed(1)}%</span>
        </div>

        <div className="goal-bar-block">
          <div className="meter-track is-tall">
            <div className="meter-fill is-ok" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="goal-figures mono">
            <span>{formatCurrency(netBalance, currency)} saved</span>
            <span className="budget-cap">{formatCurrency(remaining, currency)} remaining</span>
          </div>
        </div>

        <div className="field goal-input-field">
          <label htmlFor="goal-target" className="field-label">Target amount ({currency})</label>
          <input
            id="goal-target"
            type="number"
            min="100"
            step="100"
            value={targetAmount}
            onChange={(e) => setTargetAmount(Math.max(Number(e.target.value) || 0, 0))}
            className="field-input mono"
          />
        </div>
      </section>
    </div>
  );
}

export function SettingsView({ currency, onCurrencyChange, isOnline, onRefresh, onExportCsv }) {
  return (
    <div className="view-stack">
      <header className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Display preferences and local backend status</p>
        </div>
      </header>

      <section className="card settings-card">
        <div className="settings-row">
          <div>
            <div className="settings-label">Display currency</div>
            <div className="settings-desc">Formats all ledger figures across the interface</div>
          </div>
          <select
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            className="control-select"
            aria-label="Display currency"
          >
            <option value="$">USD ($)</option>
            <option value="₹">INR (₹)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
          </select>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-label">Database connection</div>
            <div className="settings-desc">
              {isOnline
                ? 'Flask REST API is reachable and reading from SQLite'
                : 'Backend is unreachable — run python backend/app.py to sync live records'}
            </div>
          </div>
          <button type="button" onClick={onRefresh} className="btn-secondary">
            <IconRefresh size={16} />
            <span>Check connection</span>
          </button>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-label">Export data</div>
            <div className="settings-desc">Download your visible ledger entries as a CSV file</div>
          </div>
          <button type="button" onClick={onExportCsv} className="btn-secondary">
            <IconDownload size={16} />
            <span>Export CSV</span>
          </button>
        </div>
      </section>
    </div>
  );
}
