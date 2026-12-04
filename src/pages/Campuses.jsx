import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import CampusCard from '../components/CampusCard.jsx';
import CTASection from '../components/CTASection.jsx';
import { CAMPUSES_DATA } from '../data/campuses.js';
import '../styles/campuses.css';

export default function Campuses() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="Our Campuses"
        subtitle="Verified campus location and contact information for Al-Kahf Academy."
        breadcrumb="Campuses"
      />

      <section className="section section-ivory">
        <div className="container">
          <SectionTitle
            eyebrow="Campus Directory"
            title="Al-Kahf Academy Location"
            subtitle="Reach out to schedule a campus visit or speak with our administration team."
          />

          <div className="campuses-grid">
            {CAMPUSES_DATA.map((campus) => (
              <CampusCard key={campus.id} campus={campus} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </motion.div>
  );
}
