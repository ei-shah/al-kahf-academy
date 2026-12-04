import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import StatsCard from './components/StatsCard.jsx';
import EnquiryTable from './components/EnquiryTable.jsx';
import { getSavedEnquiries } from '../utils/validation.js';
import { ACADEMIC_PROGRAMMES } from '../data/courses.js';
import { CAMPUSES_DATA } from '../data/campuses.js';
import '../styles/admin.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const authed = sessionStorage.getItem('alkahf_admin_auth');
    if (!authed) {
      navigate('/admin');
      return;
    }
    setEnquiries(getSavedEnquiries());
  }, [navigate]);

  const admissionCount = enquiries.filter(
    (e) => e.type === 'Admission Enquiry'
  ).length;

  return (
    <div className="admin-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="admin-main">
        <div style={{ marginBottom: '2rem' }}>
          <h2>
            {activeTab === 'overview'
              ? 'Academy Dashboard Overview'
              : 'Submitted Enquiries'}
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.94rem' }}>
            Local frontend preview synced with submissions from the Admissions and
            Contact forms.
          </p>
        </div>

        <div className="stats-grid">
          <StatsCard
            label="Total Recorded Enquiries"
            value={enquiries.length}
            note="Stored in local browser session"
          />
          <StatsCard
            label="Admission Enquiries"
            value={admissionCount}
            note="From online admissions form"
          />
          <StatsCard
            label="Academic Pathways"
            value={ACADEMIC_PROGRAMMES.length}
            note="Active curriculum tracks"
          />
          <StatsCard
            label="Verified Campuses"
            value={CAMPUSES_DATA.length}
            note="North Nazimabad, Karachi"
          />
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Recent Form Submissions</h3>
          <EnquiryTable enquiries={enquiries} />
        </div>
      </div>
    </div>
  );
}
