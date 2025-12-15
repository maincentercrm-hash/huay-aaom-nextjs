'use client'

import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/swiper-bundle.css';
import { useConfig } from '../context/configContext';

const SwiperSlider = () => {
  const { config } = useConfig();

  const swiperStyle = {
    '--swiper-pagination-color': '#000',
    '--swiper-pagination-bullet-inactive-color': '#999',
  } as React.CSSProperties;

  const slideStyle = {
    boxShadow: 'none',
  };

  const listSlider = config?.siteTemplate?.slider.images;

  return (
    <div className=''>
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className='my-4'
        modules={[Autoplay]}
        style={swiperStyle}
      >
        {/* Loop through listSlider to create SwiperSlide dynamically */}
        {listSlider?.map((slide, index) => (
          <SwiperSlide key={index} style={slideStyle}>
            <a href={slide.link} target="_blank" rel="noopener noreferrer">
              <Image
                src={slide.url}
                width={400}
                height={200}
                style={{ width: '100%', height: 'auto' }}
                alt={`slider image ${index + 1}`}

              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperSlider;
