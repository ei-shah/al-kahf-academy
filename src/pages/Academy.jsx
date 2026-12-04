import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, BookOpen, Shield, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import CTASection from '../components/CTASection.jsx';
import AuthenticMedia from '../components/AuthenticMedia.jsx';
import '../styles/academy.css';

const TARBIYAH_PILLARS = [
  {
    icon: BookOpen,
    title: 'Quranic Connection',
    text: 'Daily engagement with Quran recitation, Tajweed care, and practical reflection builds a lifelong bond with the Book of Allah.'
  },
  {
    icon: HeartHandshake,
    title: 'Daily Adab & Etiquette',
    text: 'Students practice truthfulness, kindness, gratitude, cleanliness, and respect for teachers, peers, and family.'
  },
  {
    icon: Shield,
    title: 'Wholesome Peer Culture',
    text: 'A respectful, orderly school culture protects students from negative influences and encourages mutual support.'
  },
  {
    icon: Sparkles,
    title: 'Confidence & Expression',
    text: 'Guided classroom discussions and presentations help learners articulate ideas clearly and respectfully.'
  }
];

export default function Academy() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="The Academy Experience"
        subtitle="Cultivating an Islamic learning environment where Tarbiyah, discipline, and curiosity thrive together."
        breadcrumb="Academy"
      />

      {/* Educational Environment */}
      <section className="section section-ivory" id="environment">
        <div className="container academy-story-grid">
          <div>
            <SectionTitle
              eyebrow="Learning Atmosphere"
              title="An Environment Designed for Focus & Serenity"
            />
            <p>
              The atmosphere of a school shapes the heart and habits of every
              child who walks through its doors. At Al-Kahf Academy, classrooms
              are organized to foster calm concentration, mutual respect, and
              joy in learning.
            </p>
            <p>
              From morning assembly and daily Islamic reminders to focused
              academic periods, every part of the school day reflects order,
              warmth, and purposeful structure.
            </p>
          </div>
          <div className="editorial-image">
            <AuthenticMedia
              src="/images/academy-environment.jpg"
              alt="Al-Kahf Academy Learning Environment"
              title="Academy Environment"
              slotNote="Genuine academy photograph slot (public/images/academy-environment.jpg)"
            />
          </div>
        </div>
      </section>

      {/* Tarbiyah Approach */}
      <section className="section section-white" id="tarbiyah">
        <div className="container">
          <SectionTitle
            align="center"
            eyebrow="Character & Upbringing"
            title="Our Tarbiyah Approach"
            subtitle="Character development is woven naturally into everyday routines, mentorship, and classroom expectations."
          />

          <div className="grid-2">
            {TARBIYAH_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="tarbiyah-card">
                  <div className="tarbiyah-card-header">
                    <div className="tarbiyah-icon">
                      <Icon size={20} />
                    </div>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student Development */}
      <section className="section section-ivory" id="development">
        <div className="container">
          <SectionTitle
            eyebrow="Holistic Growth"
            title="Student Development & Campus Life"
            subtitle="Supporting balanced intellectual, moral, and social growth throughout the academic year."
          />
          <div className="grid-3">
            <div className="feature-card">
              <h3>Spiritual Mindfulness</h3>
              <p>
                Encouraging awareness of Allah, daily remembrance, and gratitude
                as natural habits of daily life.
              </p>
            </div>
            <div className="feature-card">
              <h3>Structured Study Habits</h3>
              <p>
                Guiding students to manage responsibilities, complete work with
                integrity, and take pride in honest effort.
              </p>
            </div>
            <div className="feature-card">
              <h3>Constructive Communication</h3>
              <p>
                Helping students listen attentively, speak thoughtfully, and
                collaborate with courtesy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </motion.div>
  );
}
