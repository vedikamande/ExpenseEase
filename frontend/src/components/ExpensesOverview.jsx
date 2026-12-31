import React from 'react';
import { formatCurrency, SERIES_COLORS, normalizeCategoryLabel } from '../utils/format';

export default function ExpensesOverview({ summary, currency = '$', onViewAll }) {
  const breakdown = summary?.category_breakdown || [];
  const totalExpenses = Number(summary?.total_expenses) || 0;

  return (
    <section className="card share-card" aria-label="Spending by category">
      <div className="card-header">
        <div>
          <h2 className="card-title">By category</h2>
          <p className="card-caption">
            <span className="mono">{formatCurrency(totalExpenses, currency)}</span> total spent
          </p>
        </div>
        {onViewAll && (
          <button type="button" onClick={onViewAll} className="text-link">
            View all
          </button>
        )}
      </div>

      {breakdown.length === 0 ? (
        <div className="empty-inline">
          <p>No expenses recorded yet</p>
        </div>
      ) : (
        <div className="share-list">
          {breakdown.slice(0, 6).map((item, idx) => {
            const barColor = SERIES_COLORS[idx] || SERIES_COLORS[SERIES_COLORS.length - 1];
            const pct = Math.max(0, Math.min(Number(item.percentage) || 0, 100));
            return (
              <div key={item.category} className="share-row">
                <div className="share-row-top">
                  <span className="share-name-group">
                    <span
                      className="cat-dot"
                      style={{ backgroundColor: barColor }}
                      aria-hidden="true"
                    />
                    <span className="share-name">{normalizeCategoryLabel(item.category)}</span>
                  </span>
                  <span className="share-figures mono">
                    <span className="share-amount">{formatCurrency(item.total, currency)}</span>
                    <span className="share-pct">{pct.toFixed(1)}%</span>
                  </span>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill"
                    style={{ width: `${pct}%`, backgroundColor: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
