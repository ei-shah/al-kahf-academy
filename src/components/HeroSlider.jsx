import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import { ArrowRight, BookOpen } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'Al-Kahf Academy • Karachi',
    title: 'Nurturing Faith, Character & Academic Excellence',
    description:
      'An integrated educational environment where timeless Islamic values, Quranic guidance, and rigorous academic scholarship grow side by side.',
    image: '/images/hero-1.jpg',
    primaryCta: { label: 'Apply for Admission', to: '/admissions' },
    secondaryCta: { label: 'Explore Academics', to: '/academics' }
  },
  {
    id: 'slide-2',
    badge: 'Holistic Tarbiyah & Scholarship',
    title: 'Rooted in Prophetic Adab, Prepared for Tomorrow',
    description:
      'Guiding young minds with purposeful mentorship, disciplined classrooms, and a caring partnership between educators and families.',
    image: '/images/hero-2.jpg',
    primaryCta: { label: 'Discover The Academy', to: '/academy' },
    secondaryCta: { label: 'Our Vision & Mission', to: '/about' }
  },
  {
    id: 'slide-3',
    badge: 'North Nazimabad Campus',
    title: 'A Serene Sanctuary for Purposeful Learning',
    description:
      'Visit our North Nazimabad campus in Karachi to experience an atmosphere built on sincerity, respect, and intellectual curiosity.',
    image: '/images/hero-3.jpg',
    primaryCta: { label: 'View Campus Details', to: '/campuses' },
    secondaryCta: { label: 'Contact Admissions', to: '/contact' }
  }
];

export default function HeroSlider() {
  return (
    <section className="hero-section" aria-label="Featured Highlights">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect="fade"
        speed={850}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="hero-swiper"
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="hero-slide">
              <img
                src={slide.image}
                alt=""
                className="hero-slide-bg"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="hero-slide-overlay" />
              <div className="container hero-slide-content">
                <span className="hero-badge">
                  <BookOpen size={14} /> {slide.badge}
                </span>
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <div className="hero-actions">
                  <Link to={slide.primaryCta.to} className="btn btn-gold">
                    {slide.primaryCta.label} <ArrowRight size={16} />
                  </Link>
                  <Link to={slide.secondaryCta.to} className="btn btn-outline-light">
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
