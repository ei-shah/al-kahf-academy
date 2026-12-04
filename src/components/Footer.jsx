import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { OFFICIAL_CONTACT } from '../data/campuses.js';
import '../styles/footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" aria-label="Al-Kahf Academy Home">
            <BrandLogo />
          </Link>
          <p>
            Al-Kahf Academy is dedicated to nurturing morally grounded,
            intellectually capable learners by harmonizing authentic Islamic
            values and Tarbiyah with disciplined contemporary education.
          </p>
        </div>

        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/academy">The Academy</Link></li>
            <li><Link to="/campuses">Campuses</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Academics & Admissions</h4>
          <ul className="footer-links">
            <li><Link to="/academics">Academic Programmes</Link></li>
            <li><Link to="/academics#islamic-studies">Integrated Islamic Studies</Link></li>
            <li><Link to="/academics#hifz-nazirah">Nazirah & Hifz Support</Link></li>
            <li><Link to="/admissions">Admission Process</Link></li>
            <li><Link to="/admissions#enquiry-form">Online Enquiry Form</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Verified Contact</h4>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin size={18} />
              <span>{OFFICIAL_CONTACT.location}</span>
            </li>
            <li className="footer-contact-item">
              <Phone size={18} />
              <a href={OFFICIAL_CONTACT.phoneHref}>{OFFICIAL_CONTACT.phoneDisplay}</a>
            </li>
            <li className="footer-contact-item">
              <ExternalLink size={18} />
              <a
                href={OFFICIAL_CONTACT.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Location on Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {currentYear} Al-Kahf Academy. All rights reserved.</span>
        <Link to="/admin">Staff Portal</Link>
      </div>
    </footer>
  );
}
