"use client";

import React from 'react';
import { useInView } from '../hooks/useInView';
import {
  APPROVED_TESTIMONIALS,
  DEVELOPMENT_SAMPLE_TESTIMONIALS,
} from '../config/testimonials';
import { TestimonialGlobe } from './ui/testimonial-globe';
import './AiIntroVideosSection.css';

const isDevelopment = process.env.NODE_ENV === 'development';
const serviceAvatarPhotos = [
  { avatar: '/assets/images/trusted/trusted-01.jpg', avatarPosition: 'center 32%' },
  { avatar: '/assets/images/trusted/trusted-02.jpg', avatarPosition: 'center 30%' },
  { avatar: '/assets/images/trusted/trusted-03.jpg', avatarPosition: 'center 30%' },
  { avatar: '/assets/images/trusted/trusted-04.jpg', avatarPosition: 'center 32%' },
  { avatar: '/assets/images/trusted/trusted-05.jpg', avatarPosition: 'center' },
];
const developmentSampleItems = DEVELOPMENT_SAMPLE_TESTIMONIALS.map((item, index) => ({
  ...item,
  ...serviceAvatarPhotos[index],
}));
const isServicePreview = !isDevelopment && APPROVED_TESTIMONIALS.length === 0;
const isSample = isDevelopment || isServicePreview;
const testimonials = isSample
  ? developmentSampleItems
  : APPROVED_TESTIMONIALS;

export default function AiIntroVideosSection() {
  const [ref, isVisible] = useInView();

  return (
    <section id="ai-services" ref={ref} className="ai-intro-section">
      <div className="container">
        <div className={`ai-intro-globe-wrap reveal ${isVisible ? 'is-visible' : ''}`}>
          <TestimonialGlobe
            items={testimonials}
            isDevelopment={isDevelopment}
            isServicePreview={isServicePreview}
            isSample={isSample}
          />
        </div>
      </div>
    </section>
  );
}
