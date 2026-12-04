import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  GraduationCap,
  Compass
};

export default function CourseCard({ programme }) {
  const IconComponent = ICON_MAP[programme.icon] || BookOpen;

  return (
    <article className="course-card" id={programme.id}>
      <div>
        <div className="feature-icon">
          <IconComponent size={24} />
        </div>
        <span className="course-card-tag">{programme.tag}</span>
        <h3>{programme.title}</h3>
        <p>{programme.summary}</p>
        <ul style={{ marginTop: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {programme.highlights.map((item) => (
            <li
              key={item}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.55rem',
                fontSize: '0.92rem'
              }}
            >
              <CheckCircle2
                size={16}
                style={{ color: 'var(--color-forest)', flexShrink: 0, marginTop: '0.25rem' }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="course-card-footer">
        <Link to="/admissions" className="btn btn-outline" style={{ width: '100%' }}>
          Enquire About Programme <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
