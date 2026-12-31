import React from 'react';
import TransactionFilters from './TransactionFilters';
import TransactionList from './TransactionList';
import { IconPlus } from './Icons';

export default function TransactionsView({
  transactions,
  categories,
  currency,
  loading,
  filters,
  onFilterChange,
  onExportCsv,
  onEdit,
  onDelete,
  onAddTransaction,
}) {
  return (
    <div className="view-stack">
      <header className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">Search, filter, edit, or export your full ledger</p>
        </div>
        <div className="page-header-actions">
          <button type="button" onClick={onAddTransaction} className="btn-primary">
            <IconPlus size={16} />
            <span>Add entry</span>
          </button>
        </div>
      </header>

      <TransactionFilters
        filters={filters}
        onFilterChange={onFilterChange}
        categories={categories}
        onExportCsv={onExportCsv}
      />

      <TransactionList
        transactions={transactions}
        currency={currency}
        loading={loading}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}
