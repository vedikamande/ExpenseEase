import React from 'react';
import { formatCurrency } from '../utils/format';

export default function StatCards({ summary, currency = '₹' }) {
  const {
    total_income = 0,
    total_expenses = 0,
    net_balance = 0,
    savings_rate = 0,
    total_transactions = 0,
  } = summary || {};

  const savings = total_income - total_expenses;
  const isPositiveBalance = net_balance >= 0;

  const stats = [
    {
      id: 'balance',
      label: 'Net balance',
      value: `${net_balance < 0 ? '-' : ''}${formatCurrency(net_balance, currency)}`,
      meta: isPositiveBalance ? 'Surplus this period' : 'Deficit this period',
      metaTone: isPositiveBalance ? 'is-positive' : 'is-negative',
      isLead: true,
    },
    {
      id: 'income',
      label: 'Income',
      value: formatCurrency(total_income, currency),
      meta: `${total_transactions} total ${total_transactions === 1 ? 'entry' : 'entries'}`,
      metaTone: 'is-muted',
    },
    {
      id: 'expenses',
      label: 'Expenses',
      value: formatCurrency(total_expenses, currency),
      meta: total_income > 0 ? `${Math.round((total_expenses / total_income) * 100)}% of income` : 'No income logged',
      metaTone: 'is-muted',
    },
    {
      id: 'savings',
      label: 'Savings rate',
      value: `${Number(savings_rate || 0).toFixed(1)}%`,
      meta: `${savings < 0 ? '-' : ''}${formatCurrency(savings, currency)} retained`,
      metaTone: savings >= 0 ? 'is-positive' : 'is-negative',
    },
  ];

  return (
    <section className="stat-grid" aria-label="Summary metrics">
      {stats.map((stat) => (
        <div key={stat.id} className={`stat-card ${stat.isLead ? 'is-lead' : ''}`}>
          <span className="stat-label">{stat.label}</span>
          <span className="stat-value mono">{stat.value}</span>
          <span className={`stat-meta ${stat.metaTone}`}>{stat.meta}</span>
        </div>
      ))}
    </section>
  );
}
