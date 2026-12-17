"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import { CursorDrivenParticleTypography } from './ui/cursor-driven-particle-typography';
import './IntroAnimation.css';

const INTRO_DURATION = 4000;
const EXIT_DURATION = 850;

export default function IntroAnimation() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const phaseRef = useRef('playing');
  const exitTimerRef = useRef(null);
  const restorePageRef = useRef(null);
  const introTitleRef = useRef(null);

  const finishIntro = useCallback(() => {
    if (phaseRef.current !== 'playing') return;

    phaseRef.current = 'leaving';
    setIsLeaving(true);
    exitTimerRef.current = window.setTimeout(() => {
      phaseRef.current = 'done';
      restorePageRef.current?.();
      setIsComplete(true);
    }, EXIT_DURATION);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      phaseRef.current = 'done';
      setIsComplete(true);
      return undefined;
    }

    const bodyOverflow = document.body.style.overflow;
    const previouslyFocusedElement = document.activeElement;
    const pageElements = Array.from(
      document.querySelectorAll('.site-header, main, footer, .contact-floating-button'),
    );
    const inertStates = pageElements.map((element) => element.inert);

    pageElements.forEach((element) => {
      element.inert = true;
    });
    document.body.style.overflow = 'hidden';

    restorePageRef.current = () => {
      document.body.style.overflow = bodyOverflow;
      pageElements.forEach((element, index) => {
        element.inert = inertStates[index];
      });
      if (previouslyFocusedElement instanceof HTMLElement && previouslyFocusedElement.isConnected) {
        previouslyFocusedElement.focus({ preventScroll: true });
      }
    };

    introTitleRef.current?.focus({ preventScroll: true });
    const introTimer = window.setTimeout(finishIntro, INTRO_DURATION);

    return () => {
      window.clearTimeout(introTimer);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      restorePageRef.current?.();
    };
  }, [finishIntro]);

  if (isComplete) return null;

  return (
    <div
      className={`site-intro${isLeaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-intro-title"
    >
      <div className="site-intro-brand">
        <div className="site-intro-emblem">
          <CursorDrivenParticleTypography
            imageSrc="/assets/images/brand/white-sea-labs-mark.webp"
            imageAlt="White Sea Labs logo"
            particleSize={1.5}
            particleDensity={4}
            dispersionStrength={18}
            returnSpeed={0.1}
            initialSpread={72}
            entranceDuration={1200}
            startDelay={0}
            ariaHidden
          />
        </div>
        <span
          ref={introTitleRef}
          id="site-intro-title"
          className="site-intro-accessible-title"
          tabIndex={-1}
        >
          {SITE_DATA.brand.name}
        </span>
        <div className="site-intro-wordmark" aria-hidden="true">
          <CursorDrivenParticleTypography
            text={SITE_DATA.brand.name}
            fontSize={72}
            fontFamily="Sora, sans-serif"
            particleSize={1.5}
            particleDensity={4}
            dispersionStrength={18}
            returnSpeed={0.1}
            initialSpread={190}
            entranceDuration={1200}
            color="#f8f6f1"
            startDelay={0}
            ariaHidden
          />
        </div>
      </div>
    </div>
  );
}
