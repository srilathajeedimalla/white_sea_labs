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
const testimonials = isDevelopment
  ? DEVELOPMENT_SAMPLE_TESTIMONIALS
  : APPROVED_TESTIMONIALS;

export default function AiIntroVideosSection() {
  const [ref, isVisible] = useInView();

  return (
    <section id="ai-services" ref={ref} className="ai-intro-section">
      <div className="container">
        <div className={`ai-intro-globe-wrap reveal ${isVisible ? 'is-visible' : ''}`}>
          <TestimonialGlobe items={testimonials} isDevelopment={isDevelopment} />
        </div>
      </div>
    </section>
  );
}
