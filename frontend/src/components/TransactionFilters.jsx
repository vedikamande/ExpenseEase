import React from 'react';
import { IconSearch, IconDownload, IconX } from './Icons';

export default function TransactionFilters({
  filters,
  onFilterChange,
  categories,
  onExportCsv,
}) {
  return (
    <div className="filter-bar">
      <div className="search-box">
        <span className="search-icon">
          <IconSearch size={16} />
        </span>
        <input
          type="text"
          placeholder="Search"
          aria-label="Search entries"
          value={filters.search}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          className="search-input"
        />
        {filters.search && (
          <button
            type="button"
            onClick={() => onFilterChange({ ...filters, search: '' })}
            className="clear-search-btn"
            aria-label="Clear search"
          >
            <IconX size={14} />
          </button>
        )}
      </div>

      <div className="filter-controls">
        <div className="segmented" role="group" aria-label="Filter by type">
          {[
            { value: 'all', label: 'All' },
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expenses' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onFilterChange({ ...filters, type: opt.value })}
              className={`segmented-btn ${filters.type === opt.value ? 'is-active' : ''}`}
              aria-pressed={filters.type === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <select
          value={filters.category}
          onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
          className="control-select"
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c.id || c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <button type="button" onClick={onExportCsv} className="btn-secondary">
          <IconDownload size={16} />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}
