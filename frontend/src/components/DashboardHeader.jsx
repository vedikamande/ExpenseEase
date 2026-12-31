import React, { useState, useRef, useEffect } from 'react';
import { IconCalendar, IconChevronDown, IconPlus } from './Icons';

const PERIODS = [
  'October 2026',
  'September 2026',
  'August 2026',
  'Last 90 days',
  'All time',
];

export default function DashboardHeader({
  currency,
  onCurrencyChange,
  onAddTransaction,
  selectedPeriod,
  onPeriodChange,
  transactionCount = 0,
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <header className="page-header">
      <div className="page-header-left">
        <h1 className="page-title">{selectedPeriod}</h1>
        <p className="page-subtitle">
          <span className="mono">{transactionCount}</span> recorded {transactionCount === 1 ? 'entry' : 'entries'} in this ledger
        </p>
      </div>

      <div className="page-header-actions">
        <div className="period-menu" ref={menuRef}>
          <button
            type="button"
            className="control-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-haspopup="listbox"
          >
            <IconCalendar size={16} />
            <span>{selectedPeriod}</span>
            <IconChevronDown size={14} />
          </button>

          {open && (
            <div className="dropdown-panel" role="listbox">
              {PERIODS.map((period) => (
                <button
                  key={period}
                  type="button"
                  role="option"
                  aria-selected={selectedPeriod === period}
                  className={`dropdown-option ${selectedPeriod === period ? 'is-selected' : ''}`}
                  onClick={() => {
                    onPeriodChange(period);
                    setOpen(false);
                  }}
                >
                  {period}
                </button>
              ))}
            </div>
          )}
        </div>

        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          className="control-select"
          aria-label="Currency"
        >
          <option value="₹">INR</option>
          <option value="$">USD</option>
          <option value="€">EUR</option>
          <option value="£">GBP</option>
        </select>

        <button type="button" onClick={onAddTransaction} className="btn-primary">
          <IconPlus size={16} />
          <span>Add entry</span>
        </button>
      </div>
    </header>
  );
}
