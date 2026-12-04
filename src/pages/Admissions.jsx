import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { ACADEMIC_PROGRAMMES } from '../data/courses.js';
import { OFFICIAL_CONTACT } from '../data/campuses.js';
import { validateAdmissionForm, saveEnquiryRecord } from '../utils/validation.js';
import '../styles/admissions.css';

const INITIAL_FORM = {
  studentName: '',
  parentName: '',
  email: '',
  phone: '',
  programme: '',
  message: ''
};

export default function Admissions() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateAdmissionForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    saveEnquiryRecord({
      type: 'Admission Enquiry',
      ...values
    });

    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_FORM);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="Admissions"
        subtitle="We welcome families seeking a balanced, faith-rooted, and academically disciplined education for their children."
        breadcrumb="Admissions"
      />

      <section className="section section-ivory">
        <div className="container admissions-layout">
          {/* Admission Steps */}
          <div>
            <SectionTitle
              eyebrow="How to Apply"
              title="Admission Process"
              subtitle="Our admissions team guides parents through a clear, welcoming, and transparent process."
            />

            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <div>
                  <h4>Submit an Enquiry</h4>
                  <p style={{ fontSize: '0.93rem' }}>
                    Complete the online enquiry form or call our admissions desk
                    at {OFFICIAL_CONTACT.phoneDisplay}.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="step-number">2</div>
                <div>
                  <h4>Campus Visit & Parent Interaction</h4>
                  <p style={{ fontSize: '0.93rem' }}>
                    Visit our North Nazimabad campus to discuss our educational
                    philosophy, expectations, and your child’s learning needs.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="step-number">3</div>
                <div>
                  <h4>Student Interaction & Placement</h4>
                  <p style={{ fontSize: '0.93rem' }}>
                    A supportive introductory interaction helps ensure appropriate
                    academic and Quranic placement.
                  </p>
                </div>
              </div>

              <div className="process-step">
                <div className="step-number">4</div>
                <div>
                  <h4>Registration Confirmation</h4>
                  <p style={{ fontSize: '0.93rem' }}>
                    Upon confirmation, parents receive onboarding instructions
                    and orientation details from the administration office.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="form-card" id="enquiry-form">
            <h3 style={{ marginBottom: '0.4rem' }}>Online Admission Enquiry</h3>
            <p style={{ fontSize: '0.94rem', color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
              Fill in the details below and our admissions team will follow up
              with you.
            </p>

            {submitted && (
              <div className="alert-box alert-success" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontWeight: 600 }}>
                  <CheckCircle2 size={18} />
                  <span>Enquiry Recorded Successfully</span>
                </div>
                <p style={{ fontSize: '0.9rem', marginTop: '0.35rem' }}>
                  Your enquiry has been validated and saved in this browser’s
                  local enquiry log. Because no live backend server is currently
                  connected, please also call or WhatsApp{' '}
                  <strong>{OFFICIAL_CONTACT.phoneDisplay}</strong> for immediate
                  confirmation.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="studentName">Student Name *</label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    className="form-control"
                    value={values.studentName}
                    onChange={handleChange}
                    placeholder="Enter student's full name"
                  />
                  {errors.studentName && (
                    <span className="form-error">{errors.studentName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="parentName">Parent / Guardian Name *</label>
                  <input
                    id="parentName"
                    name="parentName"
                    type="text"
                    className="form-control"
                    value={values.parentName}
                    onChange={handleChange}
                    placeholder="Enter parent or guardian name"
                  />
                  {errors.parentName && (
                    <span className="form-error">{errors.parentName}</span>
                  )}
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="parent@example.com"
                  />
                  {errors.email && (
                    <span className="form-error">{errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone / WhatsApp Number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="form-control"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="+92 300 0000000"
                  />
                  {errors.phone && (
                    <span className="form-error">{errors.phone}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="programme">Programme of Interest *</label>
                <select
                  id="programme"
                  name="programme"
                  className="form-control"
                  value={values.programme}
                  onChange={handleChange}
                >
                  <option value="">Select a programme</option>
                  {ACADEMIC_PROGRAMMES.map((prog) => (
                    <option key={prog.id} value={prog.title}>
                      {prog.title}
                    </option>
                  ))}
                  <option value="General Admission Enquiry">
                    General Admission Enquiry
                  </option>
                </select>
                {errors.programme && (
                  <span className="form-error">{errors.programme}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message / Student Grade Details *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className="form-control"
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Share the student's current grade level or any questions for our admissions office..."
                />
                {errors.message && (
                  <span className="form-error">{errors.message}</span>
                )}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Submit Admission Enquiry <Send size={16} />
              </button>

            
            </form>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
