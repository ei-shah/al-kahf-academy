import React from 'react';

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false
}) {
  return (
    <div
      className={`section-title-wrap ${align === 'center' ? 'center' : ''} ${
        dark ? 'dark' : ''
      }`}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <div className="gold-divider" />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
