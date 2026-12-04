import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  ShieldCheck,
  Users,
  Sparkles,
  Building2,
  ArrowRight
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import CourseCard from '../components/CourseCard.jsx';
import CampusCard from '../components/CampusCard.jsx';
import GallerySlider from '../components/GallerySlider.jsx';
import CTASection from '../components/CTASection.jsx';
import AuthenticMedia from '../components/AuthenticMedia.jsx';
import { ACADEMIC_PROGRAMMES } from '../data/courses.js';
import { CAMPUSES_DATA } from '../data/campuses.js';
import '../styles/home.css';

const WHY_CHOOSE = [
  {
    icon: BookOpen,
    title: 'Integrated Quranic & Academic Learning',
    text: 'Students build fluency in Quranic recitation and Islamic studies alongside a structured contemporary academic curriculum.'
  },
  {
    icon: Compass,
    title: 'Purposeful Tarbiyah & Adab',
    text: 'Daily mentorship cultivates sincerity, respect for parents and elders, self-discipline, and prophetic manners.'
  },
  {
    icon: Users,
    title: 'Dedicated & Caring Faculty',
    text: 'Educators serve as positive role models who nurture each student’s intellectual curiosity and personal character.'
  },
  {
    icon: ShieldCheck,
    title: 'Safe, Disciplined Environment',
    text: 'A calm, values-centered campus atmosphere where learners feel respected, supported, and focused.'
  },
  {
    icon: Sparkles,
    title: 'Balanced Holistic Growth',
    text: 'Equal care is devoted to spiritual grounding, analytical reasoning, clear communication, and moral responsibility.'
  },
  {
    icon: Building2,
    title: 'Strong Home–Academy Partnership',
    text: 'Open communication with parents ensures consistent guidance between school life and family values.'
  }
];

const GALLERY_PREVIEW = [
  { id: 'g1', src: '/images/gallery-1.jpg', caption: 'Learning & Classroom Environment' },
  { id: 'g2', src: '/images/gallery-2.jpg', caption: 'Quranic Recitation & Study' },
  { id: 'g3', src: '/images/gallery-3.jpg', caption: 'Student Engagement & Activities' },
  { id: 'g4', src: '/images/gallery-4.jpg', caption: 'North Nazimabad Campus' }
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Welcome & Introduction */}
      <section className="section section-ivory">
        <div className="container welcome-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionTitle
              eyebrow="Welcome to Al-Kahf Academy"
              title="Where Sacred Guidance Meets Purposeful Scholarship"
              subtitle="Al-Kahf Academy provides a thoughtful educational sanctuary in Karachi where students grow in both faith and academic competence."
            />
            <p>
              Inspired by the timeless lessons of Surah Al-Kahf—steadfastness in
              faith, clarity of purpose, and seeking beneficial knowledge—our
              academy nurtures young learners to carry Islamic character with
              confidence and humility.
            </p>
            <p>
              Rather than treating religious upbringing and modern academics as
              separate worlds, we weave Tarbiyah, Quranic literacy, and core
              academic subjects into a cohesive daily experience.
            </p>

            <div className="welcome-highlights">
              <div className="welcome-highlight-item">
                <h4>Faith & Tarbiyah</h4>
                <p style={{ fontSize: '0.92rem' }}>
                  Grounded in Quranic values, daily Adab, and sincere moral conduct.
                </p>
              </div>
              <div className="welcome-highlight-item">
                <h4>Academic Rigour</h4>
                <p style={{ fontSize: '0.92rem' }}>
                  Structured concept-based teaching fostering analytical clarity.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-primary">
                Learn More About Us <ArrowRight size={16} />
              </Link>
              <Link to="/academy" className="btn btn-outline">
                Explore Our Philosophy
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="welcome-media-frame"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <AuthenticMedia
              src="/images/about-campus.jpg"
              alt="Al-Kahf Academy Learning Environment"
              title="Al-Kahf Academy"
              slotNote="Genuine academy photograph slot (public/images/about-campus.jpg)"
            />
          </motion.div>
        </div>
      </section>

      {/* 3. Featured Academic Programmes */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            align="center"
            eyebrow="Academic Pathways"
            title="Balanced & Integrated Educational Programmes"
            subtitle="Designed to cultivate strong foundational academics alongside authentic Quranic and Islamic education."
          />

          <div className="grid-3">
            {ACADEMIC_PROGRAMMES.map((programme) => (
              <CourseCard key={programme.id} programme={programme} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Al-Kahf Academy */}
      <section className="section section-ivory">
        <div className="container">
          <SectionTitle
            align="center"
            eyebrow="Why Choose Us"
            title="An Environment Built Around Character & Clarity"
            subtitle="Every aspect of our academy is structured to support intellectual growth, spiritual mindfulness, and disciplined habits."
          />

          <div className="grid-3">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Campus Highlights */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="Our Campus"
            title="Serving Families in North Nazimabad, Karachi"
            subtitle="Discover our verified campus location and get in touch with our admissions office."
          />
          <div style={{ maxWidth: '540px' }}>
            {CAMPUSES_DATA.map((campus) => (
              <CampusCard key={campus.id} campus={campus} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="section section-ivory">
        <div className="container">
          <SectionTitle
            align="center"
            eyebrow="Campus Life"
            title="Glimpses of Al-Kahf Academy"
            subtitle="Moments from our classrooms, Quranic sessions, and student learning environment."
          />
          <GallerySlider items={GALLERY_PREVIEW} />
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link to="/gallery" className="btn btn-outline">
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Admission CTA */}
      <CTASection />
    </motion.div>
  );
}
