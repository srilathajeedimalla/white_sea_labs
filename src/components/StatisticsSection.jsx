"use client";

import React, { useEffect, useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import { useInView } from '../hooks/useInView';
import './StatisticsSection.css';

function AnimatedNumber({ target, prefix = '', suffix = '', start }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  return (
    <span>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function StatisticsSection() {
  const [ref, isVisible] = useInView({ threshold: 0.25 });

  return (
    <section id="statistics" ref={ref} className="statistics-section">
      <div className="container">
        <p className={`statistics-intro reveal ${isVisible ? 'is-visible' : ''}`}>
          {SITE_DATA.statistics.intro}
        </p>

        <div className="statistics-grid">
          {SITE_DATA.statistics.items.map((stat, idx) => (
            <div
              key={stat.id}
              className={`stat-item reveal ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <div className="stat-number">
                <AnimatedNumber
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  start={isVisible}
                />
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
