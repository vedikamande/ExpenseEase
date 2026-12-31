import React, { useState } from 'react';
import { formatCurrency, formatShortCurrency, formatDateAxis } from '../utils/format';

export default function ExpensesTrend({ summary, currency = '₹' }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const rawPoints = summary?.expenses_trend || [];
  const data = rawPoints.length >= 2
    ? rawPoints.map((p) => ({
        label: formatDateAxis(p.label),
        amount: Number(p.amount) || 0,
      }))
    : [
        { label: 'Oct 2', amount: 1200.0 },
        { label: 'Oct 5', amount: 1385.5 },
        { label: 'Oct 10', amount: 1505.5 },
        { label: 'Oct 12', amount: 1565.5 },
        { label: 'Oct 20', amount: 1639.75 },
        { label: 'Oct 24', amount: 1684.75 },
      ];

  const width = 640;
  const height = 240;
  const padLeft = 56;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(...data.map((d) => d.amount), 100);
  // Nice rounded upper bound
  const stepUnit = maxVal > 2000 ? 500 : maxVal > 500 ? 250 : 100;
  const yMax = Math.ceil((maxVal * 1.1) / stepUnit) * stepUnit;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(yMax * t));

  const coords = data.map((d, i) => {
    const x = padLeft + (data.length === 1 ? plotW / 2 : (i / (data.length - 1)) * plotW);
    const y = padTop + plotH - (d.amount / yMax) * plotH;
    return { ...d, x, y };
  });

  // Smooth monotone-ish cubic path
  const linePath = coords.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padTop + plotH} L ${coords[0].x} ${padTop + plotH} Z`;
  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : coords[coords.length - 1];

  return (
    <section className="card trend-card" aria-label="Cumulative spending trend">
      <div className="card-header">
        <div>
          <h2 className="card-title">Cumulative spending</h2>
          <p className="card-caption">Running expense total across logged dates</p>
        </div>
        <div className="trend-readout">
          <span className="trend-readout-date mono">{activePoint.label}</span>
          <span className="trend-readout-value mono">{formatCurrency(activePoint.amount, currency)}</span>
        </div>
      </div>

      <div className="trend-svg-wrap">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="trend-svg"
          role="img"
          aria-label="Cumulative spending line chart"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="ledgerArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1f5f4a" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#1f5f4a" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {ticks.map((tick) => {
            const y = padTop + plotH - (tick / yMax) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="rgba(26, 25, 23, 0.07)"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="chart-axis-text"
                >
                  {formatShortCurrency(tick, currency)}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#ledgerArea)" />
          <path
            d={linePath}
            fill="none"
            stroke="#1f5f4a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Vertical hairline on active point */}
          {hoveredIdx !== null && (
            <line
              x1={activePoint.x}
              y1={padTop}
              x2={activePoint.x}
              y2={padTop + plotH}
              stroke="rgba(31, 95, 74, 0.25)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
          )}

          {/* X-axis labels (show evenly spaced so they never overlap) */}
          {coords.map((pt, i) => {
            const shouldShow =
              coords.length <= 6 ||
              i === 0 ||
              i === coords.length - 1 ||
              i % Math.ceil(coords.length / 5) === 0;
            if (!shouldShow) return null;
            return (
              <text
                key={`${pt.label}-${i}`}
                x={pt.x}
                y={height - 10}
                textAnchor="middle"
                className="chart-axis-text"
              >
                {pt.label}
              </text>
            );
          })}

          {/* Interactive hit targets & points */}
          {coords.map((pt, i) => {
            const isActive = activePoint === pt;
            return (
              <g
                key={`pt-${i}`}
                onMouseEnter={() => setHoveredIdx(i)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={pt.x - plotW / Math.max(coords.length * 2, 4)}
                  y={padTop}
                  width={plotW / Math.max(coords.length, 2)}
                  height={plotH}
                  fill="transparent"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4.5 : 3}
                  fill={isActive ? '#1f5f4a' : '#ffffff'}
                  stroke="#1f5f4a"
                  strokeWidth="1.75"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
