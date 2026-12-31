import React from 'react';
import {
  IconLedgerMark,
  IconDashboard,
  IconTransactions,
  IconCategories,
  IconBudgets,
  IconReports,
  IconGoals,
  IconSettings,
} from './Icons';

const overviewLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: IconDashboard },
  { id: 'transactions', label: 'Transactions', icon: IconTransactions },
  { id: 'categories', label: 'Categories', icon: IconCategories },
  { id: 'budgets', label: 'Budgets', icon: IconBudgets },
];

const planningLinks = [
  { id: 'reports', label: 'Reports', icon: IconReports },
  { id: 'goals', label: 'Goals', icon: IconGoals },
  { id: 'settings', label: 'Settings', icon: IconSettings },
];

export default function Sidebar({ activeTab, onTabChange, isOnline, onRefresh }) {
  const renderGroup = (items) =>
    items.map(({ id, label, icon: Icon }) => {
      const isActive = activeTab === id;
      return (
        <button
          key={id}
          type="button"
          onClick={() => onTabChange(id)}
          className={`nav-item ${isActive ? 'is-active' : ''}`}
          aria-current={isActive ? 'page' : undefined}
        >
          <span className="nav-icon">
            <Icon size={16} />
          </span>
          <span className="nav-label">{label}</span>
        </button>
      );
    });

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <button
        type="button"
        className="sidebar-brand"
        onClick={() => onTabChange('dashboard')}
      >
        <IconLedgerMark size={24} />
        <span className="brand-wordmark">ExpenseEase</span>
      </button>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-label">Ledger</div>
          <div className="nav-list">{renderGroup(overviewLinks)}</div>
        </div>

        <div className="nav-section">
          <div className="nav-section-label">Planning</div>
          <div className="nav-list">{renderGroup(planningLinks)}</div>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button
          type="button"
          onClick={onRefresh}
          className="connection-row"
          title={isOnline ? 'Connected to Flask API and SQLite database' : 'Backend offline — showing sample October ledger'}
        >
          <span className={`status-dot ${isOnline ? 'is-live' : 'is-offline'}`} />
          <span className="connection-label">
            {isOnline ? 'SQLite connected' : 'Offline preview'}
          </span>
        </button>

        <div className="workspace-meta">
          <div className="workspace-avatar" aria-hidden="true">VM</div>
          <div className="workspace-info">
            <span className="workspace-name">Vedika Mande</span>
            <span className="workspace-sub mono">Personal ledger</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
