import React, { useState } from 'react';
import { getTodayISO } from '../utils/format';
import { IconX, IconAlertCircle } from './Icons';

function TransactionModalInner({
  onClose,
  onSubmit,
  transaction,
  categories = [],
  currency = '₹',
}) {
  const isEditMode = Boolean(transaction);

  const initialCategory = transaction?.category
    || categories.find((c) => c.type === 'expense')?.name
    || 'Food & Dining';

  const [formData, setFormData] = useState({
    title: transaction?.title || '',
    amount: transaction?.amount !== undefined ? String(transaction.amount) : '',
    type: transaction?.type || 'expense',
    category: initialCategory,
    date: transaction?.date && /^\d{4}-\d{2}-\d{2}$/.test(transaction.date)
      ? transaction.date
      : getTodayISO(),
    notes: transaction?.notes || '',
  });

  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredCategories = categories.filter((c) => c.type === formData.type);

  const handleTypeSwitch = (newType) => {
    const defaultForType = categories.find((c) => c.type === newType)?.name || '';
    setFormData((prev) => ({
      ...prev,
      type: newType,
      category: defaultForType,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.title.trim()) {
      setFormError('Enter a description for this entry');
      return;
    }

    const numAmount = parseFloat(formData.amount);
    if (Number.isNaN(numAmount) || numAmount <= 0) {
      setFormError('Enter an amount greater than 0');
      return;
    }

    if (!formData.category) {
      setFormError('Select a category');
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        amount: numAmount,
        notes: formData.notes.trim(),
      });
      onClose();
    } catch (err) {
      setFormError(err.message || 'Could not save entry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tx-modal-title"
      >
        <div className="modal-header">
          <h2 id="tx-modal-title" className="modal-title">
            {isEditMode ? 'Edit entry' : 'New entry'}
          </h2>
          <button type="button" onClick={onClose} className="row-icon-btn" aria-label="Close">
            <IconX size={18} />
          </button>
        </div>

        {formError && (
          <div className="modal-error" role="alert">
            <IconAlertCircle size={16} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="field">
            <label className="field-label">Type</label>
            <div className="segmented is-full" role="group" aria-label="Entry type">
              <button
                type="button"
                className={`segmented-btn ${formData.type === 'expense' ? 'is-active' : ''}`}
                onClick={() => handleTypeSwitch('expense')}
                aria-pressed={formData.type === 'expense'}
              >
                Expense
              </button>
              <button
                type="button"
                className={`segmented-btn ${formData.type === 'income' ? 'is-active' : ''}`}
                onClick={() => handleTypeSwitch('income')}
                aria-pressed={formData.type === 'income'}
              >
                Income
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="tx-title" className="field-label">Description</label>
            <input
              id="tx-title"
              type="text"
              placeholder="Grocery store, monthly rent, salary"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="field-input"
              required
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="tx-amount" className="field-label">Amount ({currency})</label>
              <input
                id="tx-amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="field-input mono"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="tx-date" className="field-label">Date</label>
              <input
                id="tx-date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="field-input mono"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="tx-category" className="field-label">Category</label>
            <select
              id="tx-category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="field-input"
              required
            >
              {filteredCategories.length > 0 ? (
                filteredCategories.map((c) => (
                  <option key={c.id || c.name} value={c.name}>
                    {c.name}
                  </option>
                ))
              ) : (
                <>
                  <option value="Housing & Rent">Housing & Rent</option>
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Utilities & Bills">Utilities & Bills</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Salary">Salary</option>
                  <option value="Other Expense">Other Expense</option>
                </>
              )}
            </select>
          </div>

          <div className="field">
            <label htmlFor="tx-notes" className="field-label">Notes (optional)</label>
            <textarea
              id="tx-notes"
              rows="2"
              placeholder="Payment method or short memo"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="field-input field-textarea"
            />
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary" disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Saving' : isEditMode ? 'Save changes' : 'Add entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function TransactionModal(props) {
  if (!props.isOpen) return null;
  const key = props.transaction ? `edit-${props.transaction.id}` : 'new';
  return <TransactionModalInner key={key} {...props} />;
}
