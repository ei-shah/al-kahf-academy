import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import CTASection from '../components/CTASection.jsx';
import AuthenticMedia from '../components/AuthenticMedia.jsx';
import '../styles/about.css';

const CORE_VALUES = [
  {
    title: 'Sincerity (Ikhlas)',
    text: 'Nurturing purity of intention in seeking knowledge, teaching, and serving others for the pleasure of Allah.'
  },
  {
    title: 'Prophetic Character (Adab)',
    text: 'Placing respect, honesty, gratitude, and courtesy at the center of daily student conduct.'
  },
  {
    title: 'Academic Diligence',
    text: 'Encouraging curiosity, disciplined study habits, and clarity of thought across all subjects.'
  },
  {
    title: 'Steadfastness & Responsibility',
    text: 'Preparing young people to remain principled, resilient, and constructive contributors to society.'
  }
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="About Al-Kahf Academy"
        subtitle="Dedicated to cultivating faithful character, moral clarity, and academic excellence in Karachi."
        breadcrumb="About"
      />

      {/* Academy Introduction */}
      <section className="section section-ivory">
        <div className="container editorial-split">
          <div>
            <SectionTitle
              eyebrow="Who We Are"
              title="A Sanctuary for Meaningful Education"
            />
            <p>
              Al-Kahf Academy was established with a clear educational purpose:
              to offer families a learning environment where Islamic identity and
              academic excellence reinforce one another naturally.
            </p>
            <p>
              In an era of rapid change and distraction, children need more
              than examination preparation—they need moral anchors, attentive
              mentors, and a peaceful environment that honours their spiritual
              and intellectual potential.
            </p>
          </div>
          <div className="editorial-image">
            <AuthenticMedia
              src="/images/about-campus.jpg"
              alt="Al-Kahf Academy Campus"
              title="Al-Kahf Academy"
              slotNote="Genuine academy photograph slot (public/images/about-campus.jpg)"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-white" id="vision">
        <div className="container">
          <SectionTitle
            align="center"
            eyebrow="Purpose & Direction"
            title="Our Vision & Mission"
          />
          <div className="grid-2">
            <div className="pillar-card">
              <h3>Our Vision</h3>
              <p>
                To nurture a generation of principled, knowledgeable, and
                compassionate Muslims who embody Quranic values, uphold noble
                character, and excel in their academic and civic pursuits.
              </p>
            </div>
            <div className="pillar-card">
              <h3>Our Mission</h3>
              <p>
                To provide a disciplined, supportive, and integrated learning
                environment that unites authentic Islamic Tarbiyah with high
                academic standards in close partnership with parents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Philosophy & Values */}
      <section className="section section-ivory" id="values">
        <div className="container">
          <SectionTitle
            eyebrow="Educational Philosophy"
            title="Values That Guide Every Classroom"
            subtitle="Our teaching approach prioritizes character formation alongside conceptual understanding."
          />

          <div className="values-list">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="value-item">
                <h4 style={{ color: 'var(--color-forest)', marginBottom: '0.4rem' }}>
                  {val.title}
                </h4>
                <p style={{ fontSize: '0.95rem' }}>{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="section section-white" id="approach">
        <div className="container">
          <SectionTitle
            eyebrow="Pedagogy"
            title="Our Teaching Approach"
          />
          <div className="grid-3">
            <div className="feature-card">
              <h3>Concept-First Instruction</h3>
              <p>
                Lessons emphasize clear comprehension, structured questioning,
                and steady skill mastery rather than rote memorization alone.
              </p>
            </div>
            <div className="feature-card">
              <h3>Mentorship by Example</h3>
              <p>
                Teachers model patience, fairness, and Islamic etiquette in
                everyday interactions with learners.
              </p>
            </div>
            <div className="feature-card">
              <h3>Individual Attentiveness</h3>
              <p>
                Careful observation of each student’s academic progress and
                personal conduct ensures timely encouragement and guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </motion.div>
  );
}
