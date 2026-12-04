import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section
      className="section section-ivory"
      style={{ paddingTop: '11rem', paddingBottom: '7rem', textAlign: 'center' }}
    >
      <div className="container" style={{ maxWidth: '600px' }}>
        <span className="section-eyebrow">Page Not Found</span>
        <h1 style={{ marginBottom: '1rem' }}>404</h1>
        <p style={{ marginBottom: '2rem' }}>
          The page you are looking for may have been moved or does not exist.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} /> Return to Homepage
        </Link>
      </div>
    </section>
  );
}
