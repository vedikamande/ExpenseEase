import React from 'react';
import { formatCurrency } from '../utils/format';

export default function BudgetsSection({ summary, currency = '₹', onViewAll, showHeading = true }) {
  const budgets = summary?.budgets || [];

  return (
    <section className="card" aria-label="Monthly budgets">
      {showHeading && (
        <div className="card-header">
          <div>
            <h2 className="card-title">Monthly budgets</h2>
            <p className="card-caption">Category spend compared to monthly caps</p>
          </div>
          {onViewAll && (
            <button type="button" onClick={onViewAll} className="text-link">
              View all
            </button>
          )}
        </div>
      )}

      {budgets.length === 0 ? (
        <div className="empty-inline">
          <p>No active budget caps configured</p>
        </div>
      ) : (
        <div className="budget-list">
          {budgets.map((b) => {
            const rawPct = b.limit > 0 ? (Number(b.spent) / Number(b.limit)) * 100 : 0;
            const fillPct = Math.min(Math.max(rawPct, 0), 100);
            const state =
              rawPct >= 100 ? 'is-over' : rawPct >= 80 ? 'is-warn' : 'is-ok';

            return (
              <div key={b.category} className="budget-row">
                <div className="budget-meta">
                  <span className="budget-label">{b.category}</span>
                  <span className="budget-ratio mono">
                    {formatCurrency(b.spent, currency)}
                    <span className="budget-cap"> / {formatCurrency(b.limit, currency)}</span>
                  </span>
                </div>

                <div className="budget-bar-wrap">
                  <div className="meter-track">
                    <div
                      className={`meter-fill ${state}`}
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </div>

                <span className={`budget-pct mono ${state}`}>{rawPct.toFixed(1)}%</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
