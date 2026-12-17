"use client";

import React from 'react';
import { useInView } from '../hooks/useInView';
import {
  APPROVED_TESTIMONIALS,
  DEVELOPMENT_SAMPLE_TESTIMONIALS,
} from '../config/testimonials';
import { MEDIA } from '../config/media';
import { TestimonialGlobe } from './ui/testimonial-globe';
import './AiIntroVideosSection.css';

const isDevelopment = process.env.NODE_ENV === 'development';
// These positions are decorative only and do not represent client locations.
const servicePreviewPositions = [
  [16, 24],
  [-12, 82],
  [29, 144],
  [-28, -112],
  [42, -52],
];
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
const servicePreviewItems = MEDIA.businessCategories.map((service, index) => ({
  id: `service-preview-${service.id}`,
  service: service.title,
  description: service.subtitle,
  image: service.src,
  ...serviceAvatarPhotos[index],
  lat: servicePreviewPositions[index][0],
  lng: servicePreviewPositions[index][1],
}));
const isServicePreview = !isDevelopment && APPROVED_TESTIMONIALS.length === 0;
const testimonials = isDevelopment
  ? developmentSampleItems
  : isServicePreview
    ? servicePreviewItems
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
          />
        </div>
      </div>
    </section>
  );
}
