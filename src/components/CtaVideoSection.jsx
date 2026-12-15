"use client";

import React, { useEffect, useRef, useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import { useShouldAutoplay } from '../hooks/useShouldAutoplay';
import './CtaVideoSection.css';

export default function CtaVideoSection() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.1, once: false });
  const videoRef = useRef(null);
  const shouldAutoplay = useShouldAutoplay({ allowUnknownMobile: true });
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (!isVisible || !shouldAutoplay) {
      video.pause();
      return undefined;
    }

    let cancelled = false;
    video.play().then(() => {
      if (!cancelled) {
        setPlaybackFailed(false);
      }
    }).catch((error) => {
      if (cancelled || error.name === 'AbortError') return;
      setPlaybackFailed(true);
    });

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [isVisible, shouldAutoplay]);

  return (
    <section
      ref={sectionRef}
      className="cta-video-section"
      aria-labelledby="cta-video-title"
    >
      <video
        ref={videoRef}
        className="cta-video-background"
        poster={MEDIA.ctaVideo.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onError={() => setPlaybackFailed(true)}
      >
        <source src={MEDIA.ctaVideo.src} type="video/mp4" />
      </video>
      <div className="cta-video-overlay" aria-hidden="true" />

      <div className="cta-video-content">
        <p className="cta-video-eyebrow">Have a digital project in mind?</p>
        <h2 id="cta-video-title">Let’s make your next idea useful.</h2>
        <p className="cta-video-description">
          Tell us what you want to build or improve. We’ll help shape a clear next step.
        </p>
        <a className="cta-video-link" href={SITE_DATA.contact.form}>
          Book a call <span aria-hidden="true">↗</span>
        </a>
      </div>
      {playbackFailed && (
        <p className="cta-video-status" role="status">
          Background video unavailable; the poster image remains visible.
        </p>
      )}
    </section>
  );
}
