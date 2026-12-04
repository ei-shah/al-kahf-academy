import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import AuthenticMedia from './AuthenticMedia.jsx';

export default function CampusCard({ campus }) {
  return (
    <article className="campus-card">
      <div className="campus-card-media">
        <AuthenticMedia
          src={campus.image}
          alt={campus.name}
          title={campus.name}
          slotNote={`Add genuine campus photograph at public${campus.image}`}
        />
      </div>
      <div className="campus-card-body">
        <span className="course-card-tag">{campus.city}</span>
        <h3>{campus.name}</h3>
        <p style={{ marginTop: '0.5rem' }}>{campus.description}</p>

        <div className="campus-meta-list">
          <div className="campus-meta-item">
            <MapPin size={18} />
            <span>{campus.address}</span>
          </div>
          <div className="campus-meta-item">
            <Phone size={18} />
            <a href={`tel:${campus.phone.replace(/\s+/g, '')}`}>{campus.phone}</a>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href={campus.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Google Maps <ExternalLink size={15} />
          </a>
          <Link to="/admissions" className="btn btn-primary">
            Admissions Enquiry
          </Link>
        </div>
      </div>
    </article>
  );
}
