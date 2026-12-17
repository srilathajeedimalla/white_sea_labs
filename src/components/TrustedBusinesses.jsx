"use client";

import React from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './TrustedBusinesses.css';

export default function TrustedBusinesses() {
  const [ref, isVisible] = useInView();

  return (
    <section id="trusted" ref={ref} className="trusted-section">
      <div className="container">
        <div className={`trusted-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="trusted-avatars" aria-hidden="true">
            {MEDIA.trustedBusinesses.map((biz, idx) => (
              <div key={biz.id} className="trusted-avatar" style={{ zIndex: 10 - idx }}>
                <img src={biz.src} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
          <h2 className="trusted-title">We will build technical layers for your business</h2>
          <p className="trusted-description">A comprehensive look at our services and capabilities</p>
        </div>
      </div>
    </section>
  );
}
