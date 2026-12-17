"use client";

import React from 'react';
import { useInView } from '../hooks/useInView';
import {
  APPROVED_TESTIMONIALS,
  DEVELOPMENT_SAMPLE_TESTIMONIALS,
  GLOBE_MARKER_PORTRAITS,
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
const servicePreviewItems = MEDIA.businessCategories.map((service, index) => ({
  id: `service-preview-${service.id}`,
  service: service.title,
  description: service.subtitle,
  image: service.src,
  markerImage: GLOBE_MARKER_PORTRAITS[index].src,
  markerImagePosition: GLOBE_MARKER_PORTRAITS[index].position,
  lat: servicePreviewPositions[index][0],
  lng: servicePreviewPositions[index][1],
}));
const isServicePreview = !isDevelopment && APPROVED_TESTIMONIALS.length === 0;
const testimonials = isDevelopment
  ? DEVELOPMENT_SAMPLE_TESTIMONIALS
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
