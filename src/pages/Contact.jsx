import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, ExternalLink, Send, CheckCircle2, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { OFFICIAL_CONTACT } from '../data/campuses.js';
import { validateContactForm, saveEnquiryRecord } from '../utils/validation.js';
import '../styles/contact.css';
import '../styles/admissions.css';

const INITIAL_CONTACT = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
};

export default function Contact() {
  const [values, setValues] = useState(INITIAL_CONTACT);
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
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    saveEnquiryRecord({
      type: 'General Contact',
      studentName: values.subject,
      parentName: values.fullName,
      email: values.email,
      phone: values.phone,
      programme: values.subject,
      message: values.message
    });

    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_CONTACT);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="Contact Us"
        subtitle="We welcome your questions regarding admissions, academic programmes, and campus visits."
        breadcrumb="Contact"
      />

      <section className="section section-ivory">
        <div className="container contact-grid">
          <div>
            <SectionTitle
              eyebrow="Get In Touch"
              title="Official Academy Contact"
              subtitle="Reach our team directly via phone, WhatsApp, or a visit to North Nazimabad, Karachi."
            />

            <div className="contact-info-cards">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Official Phone & WhatsApp</h4>
                  <p style={{ marginTop: '0.25rem' }}>
                    <a href={OFFICIAL_CONTACT.phoneHref}>
                      {OFFICIAL_CONTACT.phoneDisplay}
                    </a>
                  </p>
                  <a
                    href={OFFICIAL_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--color-forest)',
                      fontWeight: 600
                    }}
                  >
                    Message on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Campus Location</h4>
                  <p style={{ marginTop: '0.25rem' }}>
                    {OFFICIAL_CONTACT.location}
                  </p>
                  <a
                    href={OFFICIAL_CONTACT.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.88rem',
                      color: 'var(--color-forest)',
                      fontWeight: 600
                    }}
                  >
                    Open in Google Maps <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="map-embed-card">
              <iframe
                title="Al-Kahf Academy North Nazimabad Karachi Map"
                src={OFFICIAL_CONTACT.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="form-card">
            <h3 style={{ marginBottom: '0.4rem' }}>Send a Message</h3>
            <p style={{ fontSize: '0.94rem', color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
              Have a question for our administration? Complete the form below.
            </p>

            {submitted && (
              <div className="alert-box alert-success" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontWeight: 600 }}>
                  <CheckCircle2 size={18} />
                  <span>Message Recorded</span>
                </div>
                
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="fullName">Your Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className="form-control"
                  value={values.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
                {errors.fullName && (
                  <span className="form-error">{errors.fullName}</span>
                )}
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
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <span className="form-error">{errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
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
                <label htmlFor="subject">Subject *</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-control"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="How can we assist you?"
                />
                {errors.subject && (
                  <span className="form-error">{errors.subject}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className="form-control"
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                />
                {errors.message && (
                  <span className="form-error">{errors.message}</span>
                )}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message <Send size={16} />
              </button>

             
            </form>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
