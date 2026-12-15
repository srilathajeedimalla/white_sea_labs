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
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (!isVisible || isPausedByUser || (!shouldAutoplay && !manualPlay)) {
      video.pause();
      setIsPlaying(false);
      return undefined;
    }

    let cancelled = false;
    video.play().then(() => {
      if (!cancelled) {
        setIsPlaying(true);
        setPlaybackFailed(false);
      }
    }).catch((error) => {
      if (cancelled || error.name === 'AbortError') return;
      setIsPlaying(false);
      setIsPausedByUser(true);
      setPlaybackFailed(true);
    });

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [isVisible, isPausedByUser, manualPlay, shouldAutoplay]);

  const toggleVideo = () => {
    if (isPlaying) {
      setIsPausedByUser(true);
      setManualPlay(false);
      setIsPlaying(false);
      return;
    }

    setPlaybackFailed(false);
    setIsPausedByUser(false);
    setManualPlay(true);
  };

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
        onError={() => {
          setIsPlaying(false);
          setIsPausedByUser(true);
          setPlaybackFailed(true);
        }}
      >
        <source src={MEDIA.ctaVideo.src} type="video/mp4" />
        Your browser does not support background video.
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

      <button
        type="button"
        className="cta-video-toggle"
        aria-label={
          playbackFailed
            ? 'Try playing the background video again'
            : `${isPlaying ? 'Pause' : 'Play'} background video`
        }
        onClick={toggleVideo}
      >
        {playbackFailed ? 'Try video' : isPlaying ? 'Pause video' : 'Play video'}
      </button>
    </section>
  );
}
