import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import StatCards from './components/StatCards';
import ExpensesOverview from './components/ExpensesOverview';
import ExpensesTrend from './components/ExpensesTrend';
import BudgetsSection from './components/BudgetsSection';
import RecentTransactionsSection from './components/RecentTransactionsSection';
import TransactionsView from './components/TransactionsView';
import {
  CategoriesView,
  BudgetsView,
  ReportsView,
  GoalsView,
  SettingsView,
} from './components/SecondaryViews';
import TransactionModal from './components/TransactionModal';
import NotificationToast from './components/NotificationToast';
import { api } from './services/api';
import './App.css';

// Matches backend/database.py seed records so offline preview stays truthful
const FALLBACK_SUMMARY = {
  total_income: 4250.0,
  total_expenses: 1684.75,
  net_balance: 2565.25,
  savings_rate: 60.4,
  total_transactions: 8,
  category_breakdown: [
    { category: 'Housing & Rent', total: 1200.0, count: 1, percentage: 71.2 },
    { category: 'Food & Dining', total: 259.75, count: 2, percentage: 15.4 },
    { category: 'Utilities & Bills', total: 120.0, count: 1, percentage: 7.1 },
    { category: 'Transportation', total: 60.0, count: 1, percentage: 3.6 },
    { category: 'Education', total: 45.0, count: 1, percentage: 2.7 },
  ],
  monthly_trend: [
    { month: '2026-10', income: 4250.0, expense: 1684.75, balance: 2565.25 },
  ],
  budgets: [
    { category: 'Housing', spent: 1200.0, limit: 1500.0, percentage: 80.0 },
    { category: 'Food', spent: 259.75, limit: 600.0, percentage: 43.3 },
    { category: 'Transport', spent: 60.0, limit: 250.0, percentage: 24.0 },
    { category: 'Utilities', spent: 120.0, limit: 300.0, percentage: 40.0 },
  ],
  expenses_trend: [
    { label: '10-02', amount: 1200.0 },
    { label: '10-05', amount: 1385.5 },
    { label: '10-10', amount: 1505.5 },
    { label: '10-12', amount: 1565.5 },
    { label: '10-20', amount: 1639.75 },
    { label: '10-24', amount: 1684.75 },
  ],
};

const FALLBACK_CATEGORIES = [
  { id: 1, name: 'Salary', type: 'income' },
  { id: 2, name: 'Freelance', type: 'income' },
  { id: 3, name: 'Investments', type: 'income' },
  { id: 4, name: 'Housing & Rent', type: 'expense' },
  { id: 5, name: 'Food & Dining', type: 'expense' },
  { id: 6, name: 'Utilities & Bills', type: 'expense' },
  { id: 7, name: 'Transportation', type: 'expense' },
  { id: 8, name: 'Entertainment', type: 'expense' },
  { id: 9, name: 'Education', type: 'expense' },
];

const FALLBACK_TRANSACTIONS = [
  { id: 8, title: 'Books & Courses', amount: 45.0, type: 'expense', category: 'Education', date: '2026-10-24', notes: 'React & Python ebooks' },
  { id: 7, title: 'Dining with Friends', amount: 74.25, type: 'expense', category: 'Food & Dining', date: '2026-10-20', notes: 'Weekend dinner' },
  { id: 2, title: 'Freelance Web Design', amount: 750.0, type: 'income', category: 'Freelance', date: '2026-10-15', notes: 'Client landing page payment' },
  { id: 6, title: 'Metro Subway Pass', amount: 60.0, type: 'expense', category: 'Transportation', date: '2026-10-12', notes: 'Monthly public transit card' },
  { id: 5, title: 'Electricity & Internet', amount: 120.0, type: 'expense', category: 'Utilities & Bills', date: '2026-10-10', notes: 'Monthly utility bills' },
  { id: 4, title: 'Grocery Supermarket', amount: 185.5, type: 'expense', category: 'Food & Dining', date: '2026-10-05', notes: 'Weekly groceries & household items' },
  { id: 3, title: 'Apartment Rent', amount: 1200.0, type: 'expense', category: 'Housing & Rent', date: '2026-10-02', notes: 'October rent payment' },
  { id: 1, title: 'Monthly Salary', amount: 3500.0, type: 'income', category: 'Salary', date: '2026-10-01', notes: 'October main salary direct deposit' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPeriod, setSelectedPeriod] = useState('October 2026');
  const [currency, setCurrency] = useState('₹');
  const [isOnline, setIsOnline] = useState(false);
  const [loading, setLoading] = useState(true);

  const [transactions, setTransactions] = useState(FALLBACK_TRANSACTIONS);
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [summary, setSummary] = useState(FALLBACK_SUMMARY);

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const fetchData = useCallback(async (activeFilters) => {
    try {
      const health = await api.checkHealth();
      const online = Boolean(health && health.status === 'healthy');
      if (online) {
        const [sumData, catData, txData] = await Promise.all([
          api.getSummary(),
          api.getCategories(),
          api.getTransactions(activeFilters),
        ]);
        return { online: true, summary: sumData, categories: catData || [], transactions: txData || [] };
      }
      return { online: false, summary: FALLBACK_SUMMARY, categories: FALLBACK_CATEGORIES, transactions: FALLBACK_TRANSACTIONS };
    } catch {
      return { online: false, summary: FALLBACK_SUMMARY, categories: FALLBACK_CATEGORIES, transactions: FALLBACK_TRANSACTIONS };
    }
  }, []);

  const applyFiltersOffline = useCallback((list, activeFilters) => {
    return list.filter((tx) => {
      if (activeFilters.type !== 'all' && tx.type !== activeFilters.type) return false;
      if (activeFilters.category !== 'all' && tx.category !== activeFilters.category) return false;
      if (activeFilters.search) {
        const q = activeFilters.search.toLowerCase();
        const matchTitle = (tx.title || '').toLowerCase().includes(q);
        const matchNotes = (tx.notes || '').toLowerCase().includes(q);
        if (!matchTitle && !matchNotes) return false;
      }
      return true;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchData(filters).then((result) => {
      if (cancelled) return;
      setIsOnline(result.online);
      setSummary(result.summary);
      setCategories(result.categories);
      setTransactions(
        result.online ? result.transactions : applyFiltersOffline(result.transactions, filters)
      );
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [filters, fetchData, applyFiltersOffline]);

  const handleRefresh = async () => {
    setLoading(true);
    const result = await fetchData(filters);
    setIsOnline(result.online);
    setSummary(result.summary);
    setCategories(result.categories);
    setTransactions(
      result.online ? result.transactions : applyFiltersOffline(result.transactions, filters)
    );
    setLoading(false);
  };

  const handleOpenAddModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (tx) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleSubmitTransaction = async (formData) => {
    if (editingTransaction) {
      await api.updateTransaction(editingTransaction.id, formData);
      showToast('Entry updated');
    } else {
      await api.createTransaction(formData);
      showToast('Entry added');
    }
    await handleRefresh();
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Delete this entry from your ledger?')) return;
    try {
      await api.deleteTransaction(id);
      showToast('Entry deleted');
      await handleRefresh();
    } catch (err) {
      showToast(err.message || 'Could not delete entry', 'error');
    }
  };

  const handleExportCsv = () => {
    if (!transactions.length) {
      showToast('No entries to export', 'error');
      return;
    }
    const headers = ['ID', 'Date', 'Description', 'Type', 'Category', 'Amount', 'Notes'];
    const rows = transactions.map((t) => [
      t.id,
      t.date,
      `"${(t.title || '').replace(/"/g, '""')}"`,
      t.type,
      `"${(t.category || '').replace(/"/g, '""')}"`,
      t.amount,
      `"${(t.notes || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ExpenseEase_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported CSV');
  };

  const handleDismissToast = useCallback(() => setToast(null), []);

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isOnline={isOnline}
        onRefresh={handleRefresh}
      />

      <main className="app-main">
        <div className="app-content" key={activeTab}>
          {activeTab === 'dashboard' && (
            <div className="view-stack">
              <DashboardHeader
                currency={currency}
                onCurrencyChange={setCurrency}
                onAddTransaction={handleOpenAddModal}
                selectedPeriod={selectedPeriod}
                onPeriodChange={setSelectedPeriod}
                transactionCount={summary?.total_transactions ?? transactions.length}
              />

              <StatCards summary={summary} currency={currency} />

              <div className="analytics-split">
                <ExpensesTrend summary={summary} currency={currency} />
                <ExpensesOverview
                  summary={summary}
                  currency={currency}
                  onViewAll={() => setActiveTab('categories')}
                />
              </div>

              <BudgetsSection
                summary={summary}
                currency={currency}
                onViewAll={() => setActiveTab('budgets')}
              />

              <RecentTransactionsSection
                transactions={transactions}
                currency={currency}
                onAddTransaction={handleOpenAddModal}
                onEdit={handleOpenEditModal}
                onViewAll={() => setActiveTab('transactions')}
              />
            </div>
          )}

          {activeTab === 'transactions' && (
            <TransactionsView
              transactions={transactions}
              categories={categories}
              currency={currency}
              loading={loading}
              filters={filters}
              onFilterChange={setFilters}
              onExportCsv={handleExportCsv}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteTransaction}
              onAddTransaction={handleOpenAddModal}
            />
          )}

          {activeTab === 'categories' && (
            <CategoriesView
              summary={summary}
              categories={categories}
              currency={currency}
            />
          )}

          {activeTab === 'budgets' && (
            <BudgetsView summary={summary} currency={currency} />
          )}

          {activeTab === 'reports' && (
            <ReportsView
              summary={summary}
              currency={currency}
              onExportCsv={handleExportCsv}
            />
          )}

          {activeTab === 'goals' && (
            <GoalsView summary={summary} currency={currency} />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              currency={currency}
              onCurrencyChange={setCurrency}
              isOnline={isOnline}
              onRefresh={handleRefresh}
              onExportCsv={handleExportCsv}
            />
          )}
        </div>
      </main>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitTransaction}
        transaction={editingTransaction}
        categories={categories}
        currency={currency}
      />

      <NotificationToast toast={toast} onDismiss={handleDismissToast} />
    </div>
  );
}
