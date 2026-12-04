import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <section className="page-header">
      <div className="container">
        <div className="page-header-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>{breadcrumb || title}</span>
        </div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
