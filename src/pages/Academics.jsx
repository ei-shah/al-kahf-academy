import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import CourseCard from '../components/CourseCard.jsx';
import CTASection from '../components/CTASection.jsx';
import { ACADEMIC_PROGRAMMES } from '../data/courses.js';
import '../styles/academics.css';

export default function Academics() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="Academic Programmes"
        subtitle="Integrating Quranic and Islamic foundations with disciplined contemporary education."
        breadcrumb="Academics"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="academics-intro-box">
            <h3 style={{ marginBottom: '0.6rem' }}>Integrated Educational Framework</h3>
            <p>
              Al-Kahf Academy structures its academic offerings to ensure that
              students receive coherent instruction in both core academic
              subjects and Islamic studies without compromising the quality of
              either pillar.
            </p>
          </div>

          <SectionTitle
            align="center"
            eyebrow="Core Pathways"
            title="Educational Pillars at Al-Kahf Academy"
            subtitle="Explore our foundational learning tracks below or contact our admissions office for current class availability."
          />

          <div className="grid-3">
            {ACADEMIC_PROGRAMMES.map((programme) => (
              <CourseCard key={programme.id} programme={programme} />
            ))}
          </div>

          <div className="academics-note">
            <div>
              <h4 style={{ color: 'var(--color-navy)', marginBottom: '0.3rem' }}>
                Need Grade-Specific Placement Details?
              </h4>
              <p style={{ fontSize: '0.94rem' }}>
                For exact grade levels, session timings, and seat availability for
                the current academic session, please connect directly with our
                North Nazimabad admissions office.
              </p>
            </div>
            <Link to="/admissions" className="btn btn-primary">
              Request Programme Details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </motion.div>
  );
}
