import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import GallerySlider from '../components/GallerySlider.jsx';
import AuthenticMedia from '../components/AuthenticMedia.jsx';
import CTASection from '../components/CTASection.jsx';
import '../styles/gallery.css';

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: '/images/gallery-1.jpg',
    caption: 'Classroom Learning & Academic Focus'
  },
  {
    id: 'gal-2',
    src: '/images/gallery-2.jpg',
    caption: 'Quranic Recitation & Tajweed Study'
  },
  {
    id: 'gal-3',
    src: '/images/gallery-3.jpg',
    caption: 'Student Participation & Mentorship'
  },
  {
    id: 'gal-4',
    src: '/images/gallery-4.jpg',
    caption: 'North Nazimabad Campus Environment'
  },
  {
    id: 'gal-5',
    src: '/images/gallery-5.jpg',
    caption: 'Tarbiyah & Character Sessions'
  },
  {
    id: 'gal-6',
    src: '/images/gallery-6.jpg',
    caption: 'Academy Gatherings & Events'
  }
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        title="Academy Gallery"
        subtitle="Authentic glimpses of campus life, classrooms, and student learning at Al-Kahf Academy."
        breadcrumb="Gallery"
      />

      <section className="section section-ivory">
        <div className="container">
          <SectionTitle
            align="center"
            eyebrow="Visual Showcase"
            title="Moments from Al-Kahf Academy"
            subtitle="Place genuine academy photographs in /public/images/ to display them across the slider and lightbox grid."
          />

          <GallerySlider items={GALLERY_ITEMS} />

          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="gallery-item"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedItem(item);
                }}
              >
                <AuthenticMedia
                  src={item.src}
                  alt={item.caption}
                  title={item.caption}
                  slotNote={`Genuine academy photo slot: public${item.src}`}
                />
                <div className="gallery-item-caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close image preview"
              onClick={() => setSelectedItem(null)}
            >
              <X size={20} />
            </button>
            <div style={{ minHeight: '420px', maxHeight: '75vh', overflow: 'hidden' }}>
              <AuthenticMedia
                src={selectedItem.src}
                alt={selectedItem.caption}
                title={selectedItem.caption}
                slotNote={`Genuine academy photo slot: public${selectedItem.src}`}
              />
            </div>
            <div style={{ padding: '1.15rem 1.5rem', backgroundColor: 'var(--color-white)' }}>
              <h4 style={{ color: 'var(--color-navy)' }}>{selectedItem.caption}</h4>
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </motion.div>
  );
}
