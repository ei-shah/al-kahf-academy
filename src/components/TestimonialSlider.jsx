import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote } from 'lucide-react';

/**
 * Renders verified parent/community reflections ONLY when supplied.
 * Never fabricates fictional parent names or reviews.
 */
export default function TestimonialSlider({ testimonials = [] }) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      spaceBetween={24}
      slidesPerView={1}
      breakpoints={{
        768: { slidesPerView: 2 }
      }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      style={{ paddingBottom: '2.75rem' }}
    >
      {testimonials.map((item, idx) => (
        <SwiperSlide key={idx}>
          <div className="feature-card">
            <Quote size={28} style={{ color: 'var(--color-gold)', marginBottom: '0.85rem' }} />
            <p style={{ fontStyle: 'italic' }}>"{item.quote}"</p>
            <div style={{ marginTop: '1.15rem', fontWeight: 600, color: 'var(--color-navy)' }}>
              {item.author}
            </div>
            {item.role && (
              <div style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>{item.role}</div>
            )}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
