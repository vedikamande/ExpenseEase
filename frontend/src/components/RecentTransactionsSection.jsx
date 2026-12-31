import React from 'react';
import { formatCurrency, formatDateShort, normalizeCategoryLabel } from '../utils/format';
import { IconPlus, IconEdit } from './Icons';

export default function RecentTransactionsSection({
  transactions = [],
  currency = '₹',
  onAddTransaction,
  onEdit,
  onViewAll,
}) {
  const recent = transactions.slice(0, 6);

  return (
    <section className="card ledger-card" aria-label="Recent transactions">
      <div className="card-header">
        <div>
          <h2 className="card-title">Recent entries</h2>
          <p className="card-caption">Latest income and expense activity</p>
        </div>
        <div className="card-header-actions">
          {onViewAll && (
            <button type="button" onClick={onViewAll} className="text-link">
              View all
            </button>
          )}
        </div>
      </div>

      {recent.length === 0 ? (
        <div className="empty-inline">
          <p>No entries logged yet</p>
        </div>
      ) : (
        <div className="ledger-table-wrap">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th className="align-right">Amount</th>
                <th className="col-action" aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {recent.map((tx) => {
                const isIncome = tx.type === 'income';
                return (
                  <tr key={tx.id}>
                    <td className="mono cell-date">{formatDateShort(tx.date)}</td>
                    <td className="cell-title">
                      <span>{tx.title}</span>
                    </td>
                    <td className="cell-category">
                      <span className="cat-label">
                        <span
                          className={`cat-dot ${isIncome ? 'dot-income' : 'dot-expense'}`}
                          aria-hidden="true"
                        />
                        {normalizeCategoryLabel(tx.category)}
                      </span>
                    </td>
                    <td className={`mono align-right cell-amount ${isIncome ? 'is-income' : ''}`}>
                      {isIncome ? '+' : '-'}
                      {formatCurrency(tx.amount, currency)}
                    </td>
                    <td className="col-action">
                      {onEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(tx)}
                          className="row-icon-btn"
                          aria-label={`Edit ${tx.title}`}
                          title="Edit entry"
                        >
                          <IconEdit size={15} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="ledger-footer">
        <button type="button" onClick={onAddTransaction} className="btn-ghost-add">
          <IconPlus size={16} />
          <span>Add entry</span>
        </button>
      </div>
    </section>
  );
}
