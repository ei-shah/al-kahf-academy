import React from 'react';

export default function StatsCard({ label, value, note }) {
  return (
    <div className="stat-card">
      <div style={{ fontSize: '0.86rem', color: 'var(--color-muted)', fontWeight: 600 }}>
        {label}
      </div>
      <div className="stat-value">{value}</div>
      {note && (
        <div style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginTop: '0.35rem' }}>
          {note}
        </div>
      )}
    </div>
  );
}
