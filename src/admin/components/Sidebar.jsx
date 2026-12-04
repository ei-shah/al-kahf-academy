import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Inbox, LogOut, Globe } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('alkahf_admin_auth');
    navigate('/admin');
  };

  return (
    <aside className="admin-sidebar">
      <div>
        <div style={{ paddingBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
          <h3 style={{ color: 'var(--color-white)', fontSize: '1.35rem' }}>
            Al-Kahf Academy
          </h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-gold-light)' }}>
            Administration Portal
          </span>
        </div>

        <nav className="admin-sidebar-nav" aria-label="Admin Navigation">
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <LayoutDashboard size={18} /> Overview
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'enquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('enquiries')}
          >
            <Inbox size={18} /> Enquiries
          </button>
          <Link to="/" className="admin-nav-btn">
            <Globe size={18} /> View Public Website
          </Link>
        </nav>
      </div>

      <button type="button" className="admin-nav-btn" onClick={handleLogout}>
        <LogOut size={18} /> Sign Out
      </button>
    </aside>
  );
}
