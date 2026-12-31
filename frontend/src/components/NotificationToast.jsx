import React, { useEffect } from 'react';
import { IconCheckCircle, IconAlertCircle, IconX } from './Icons';

export default function NotificationToast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 3600);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      className={`toast ${isError ? 'is-error' : 'is-success'}`}
      role={isError ? 'alert' : 'status'}
    >
      <span className="toast-icon">
        {isError ? <IconAlertCircle size={16} /> : <IconCheckCircle size={16} />}
      </span>
      <span className="toast-message">{toast.message}</span>
      <button type="button" onClick={onDismiss} className="row-icon-btn" aria-label="Dismiss">
        <IconX size={14} />
      </button>
    </div>
  );
}
