import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { OFFICIAL_CONTACT } from '../data/campuses.js';

export default function CTASection({
  title = 'Begin Your Child’s Journey at Al-Kahf Academy',
  subtitle = 'Connect with our admissions team to learn more about our integrated Islamic and academic learning environment in North Nazimabad, Karachi.'
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="cta-band-actions">
          <Link to="/admissions" className="btn btn-gold">
            Submit Admission Enquiry <ArrowRight size={16} />
          </Link>
          <a href={OFFICIAL_CONTACT.phoneHref} className="btn btn-outline-light">
            <Phone size={16} /> {OFFICIAL_CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
