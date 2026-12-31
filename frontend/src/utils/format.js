export function formatCurrency(value, currency = '₹') {
  const num = Number(value) || 0;
  const locale = currency === '₹' ? 'en-IN' : 'en-US';
  const abs = Math.abs(num).toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currency}${abs}`;
}

export function formatShortCurrency(value, currency = '₹') {
  const num = Number(value) || 0;
  if (num >= 1000) {
    const k = num / 1000;
    return `${currency}${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `${currency}${Math.round(num)}`;
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '—';
  // If already formatted like "2026-10-05", convert cleanly
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr));
  if (!match) return dateStr;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  return `${months[monthIdx] || match[2]} ${day}, ${match[1]}`;
}

export function formatDateAxis(label) {
  if (!label) return '';
  const match = /^(\d{2})-(\d{2})$/.exec(String(label));
  if (!match) return label;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Number(match[1]) - 1;
  return `${months[monthIdx] || match[1]} ${Number(match[2])}`;
}

export function getTodayISO() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const SERIES_COLORS = [
  '#1f5f4a',
  '#527366',
  '#839188',
  '#a89f8d',
  '#c4bdae',
  '#dbd6cb',
];

export function normalizeCategoryLabel(name) {
  if (!name) return 'Other';
  return name
    .replace(' & Rent', '')
    .replace(' & Dining', '')
    .replace(' & Bills', '')
    .replace('Transportation', 'Transport')
    .replace('Other Expense', 'Other')
    .replace('Other Income', 'Other');
}
