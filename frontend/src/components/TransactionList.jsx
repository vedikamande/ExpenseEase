import React from 'react';
import { formatCurrency, formatDateShort, normalizeCategoryLabel } from '../utils/format';
import { IconEdit, IconTrash } from './Icons';

export default function TransactionList({
  transactions,
  currency,
  loading,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="card">
        <div className="empty-inline">
          <div className="spinner" aria-hidden="true" />
          <p>Loading entries</p>
        </div>
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="card">
        <div className="empty-inline">
          <p className="empty-title">No matching entries</p>
          <p className="empty-sub">Adjust filters or add a new income or expense record</p>
        </div>
      </div>
    );
  }

  return (
    <section className="card ledger-card" aria-label="All transactions">
      <div className="card-header">
        <div>
          <h2 className="card-title">Entries</h2>
          <p className="card-caption">
            <span className="mono">{transactions.length}</span> {transactions.length === 1 ? 'record' : 'records'} shown
          </p>
        </div>
      </div>

      <div className="ledger-table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th className="align-right">Amount</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <tr key={tx.id}>
                  <td className="mono cell-date">{formatDateShort(tx.date)}</td>
                  <td className="cell-title">
                    <div>{tx.title}</div>
                    {tx.notes && <div className="cell-notes">{tx.notes}</div>}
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
                  <td className="cell-type">
                    <span className={`type-text ${isIncome ? 'is-income' : ''}`}>
                      {isIncome ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td className={`mono align-right cell-amount ${isIncome ? 'is-income' : ''}`}>
                    {isIncome ? '+' : '-'}
                    {formatCurrency(tx.amount, currency)}
                  </td>
                  <td className="col-actions">
                    <div className="row-actions">
                      <button
                        type="button"
                        onClick={() => onEdit(tx)}
                        className="row-icon-btn"
                        aria-label={`Edit ${tx.title}`}
                        title="Edit"
                      >
                        <IconEdit size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(tx.id)}
                        className="row-icon-btn is-danger"
                        aria-label={`Delete ${tx.title}`}
                        title="Delete"
                      >
                        <IconTrash size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
