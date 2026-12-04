import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import AuthenticMedia from './AuthenticMedia.jsx';

export default function GallerySlider({ items = [] }) {
  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      spaceBetween={24}
      slidesPerView={1}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }}
      autoplay={{ delay: 4200, disableOnInteraction: false }}
      navigation
      pagination={{ clickable: true }}
      style={{ paddingBottom: '2.75rem' }}
    >
      {items.map((item) => (
        <SwiperSlide key={item.id}>
          <div
            style={{
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-white)',
              height: '290px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <AuthenticMedia
                src={item.src}
                alt={item.caption}
                title={item.caption}
                slotNote={`Genuine academy photo slot: public${item.src}`}
              />
            </div>
            <div
              style={{
                padding: '0.85rem 1.1rem',
                fontSize: '0.92rem',
                fontWeight: 500,
                color: 'var(--color-navy)',
                borderTop: '1px solid var(--color-border)'
              }}
            >
              {item.caption}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
