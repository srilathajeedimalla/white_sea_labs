
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './MadeWithSection.css';

export default function MadeWithSection() {
  const stageRef = useRef(null);
  const animateRef = useRef(null);
  const targetRef = useRef({ rotation: 0, tilt: 0 });
  const pointerRef = useRef(null);
  const lastInteractionRef = useRef(0);
  const [sectionRef, isVisible] = useInView({
    threshold: 0,
    rootMargin: '120px 0px',
    once: false,
  });
  const cards = [
    ...MEDIA.businessCategories.map((item) => ({
      id: item.id,
      src: item.src,
      alt: item.title,
    })),
    ...MEDIA.features.map((item) => ({
      id: item.id,
      src: item.src,
      alt: item.title,
    })),
    ...MEDIA.gallery.map((item) => ({
      id: item.id,
      src: item.src,
      alt: item.alt,
    })),
    ...MEDIA.showcase.map((item) => ({
      id: item.id,
      src: item.src,
      alt: `${item.category} digital experience`,
    })),
  ];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !isVisible) return undefined;

    let frameId;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cardElements = Array.from(stage.children);
    const animate = () => {
      const { rotation, tilt } = targetRef.current;
      const currentRotation = Number.parseFloat(
        stage.style.getPropertyValue('--orbit-rotation'),
      ) || 0;
      const currentTilt = Number.parseFloat(
        stage.style.getPropertyValue('--orbit-tilt'),
      ) || 0;
      const easing = motionPreference.matches ? 1 : 0.075;
      const nextRotation = currentRotation + (rotation - currentRotation) * easing;
      const nextTilt = currentTilt + (tilt - currentTilt) * easing;
      const yaw = (nextRotation * Math.PI) / 180;
      const pitch = (nextTilt * Math.PI) / 180;

      stage.style.setProperty('--orbit-rotation', `${nextRotation}deg`);
      stage.style.setProperty('--orbit-tilt', `${nextTilt}deg`);
      cardElements.forEach((card) => {
        const x = Number(card.dataset.sphereX);
        const y = Number(card.dataset.sphereY);
        const z = Number(card.dataset.sphereZ);
        const rotatedX = Math.cos(yaw) * x + Math.sin(yaw) * z;
        const rotatedZ = -Math.sin(yaw) * x + Math.cos(yaw) * z;
        const projectedY = Math.cos(pitch) * y - Math.sin(pitch) * rotatedZ;
        const frontFacing = Math.sin(pitch) * y + Math.cos(pitch) * rotatedZ;
        const scale = 0.72 + Math.max(0, frontFacing) * 0.38;
        const opacity = Math.max(0, Math.min(1, (frontFacing - 0.04) * 2.4));

        card.style.left = `${50 + rotatedX * 49}%`;
        card.style.top = `${50 - projectedY * 47}%`;
        card.style.setProperty('--image-scale', String(scale));
        card.style.opacity = String(opacity);
        card.style.zIndex = String(Math.round((frontFacing + 1) * 100));
      });
      if (Math.abs(rotation - nextRotation) > 0.01 || Math.abs(tilt - nextTilt) > 0.01) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        frameId = null;
      }
    };

    animateRef.current = () => {
      if (frameId === null || frameId === undefined) {
        frameId = window.requestAnimationFrame(animate);
      }
    };
    animateRef.current();
    return () => {
      if (frameId !== null && frameId !== undefined) window.cancelAnimationFrame(frameId);
      animateRef.current = null;
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return undefined;

    const mobile = window.matchMedia('(max-width: 600px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let intervalId;

    const updateAutoplay = () => {
      window.clearInterval(intervalId);
      if (!mobile.matches || reducedMotion.matches) return;

      intervalId = window.setInterval(() => {
        if (Date.now() - lastInteractionRef.current < 4000) return;
        targetRef.current.rotation += 14;
        animateRef.current?.();
      }, 3200);
    };

    updateAutoplay();
    mobile.addEventListener('change', updateAutoplay);
    reducedMotion.addEventListener('change', updateAutoplay);
    return () => {
      window.clearInterval(intervalId);
      mobile.removeEventListener('change', updateAutoplay);
      reducedMotion.removeEventListener('change', updateAutoplay);
    };
  }, [isVisible]);

  const handlePointerMove = (event) => {
    lastInteractionRef.current = Date.now();
    if (pointerRef.current) {
      targetRef.current.rotation += (event.clientX - pointerRef.current.x) * 0.35;
      targetRef.current.tilt = Math.max(
        -75,
        Math.min(75, targetRef.current.tilt - (event.clientY - pointerRef.current.y) * 0.25),
      );
    }

    pointerRef.current = { x: event.clientX, y: event.clientY };
    animateRef.current?.();
  };

  const handlePointerLeave = () => {
    pointerRef.current = null;
  };

  const handleKeyDown = (event) => {
    const rotationStep = 12;
    const tiltStep = 10;

    switch (event.key) {
      case 'ArrowLeft':
        targetRef.current.rotation -= rotationStep;
        break;
      case 'ArrowRight':
        targetRef.current.rotation += rotationStep;
        break;
      case 'ArrowUp':
        targetRef.current.tilt = Math.min(75, targetRef.current.tilt + tiltStep);
        break;
      case 'ArrowDown':
        targetRef.current.tilt = Math.max(-75, targetRef.current.tilt - tiltStep);
        break;
      default:
        return;
    }

    event.preventDefault();
    lastInteractionRef.current = Date.now();
    animateRef.current?.();
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="madewith-section"
      aria-labelledby="showcase-title"
      aria-describedby="showcase-interaction-help"
      aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerUp={(event) => {
        if (event.pointerType === 'touch') pointerRef.current = null;
      }}
    >
      <span id="showcase-interaction-help" className="madewith-interaction-help">
        Move the pointer or swipe to rotate the images. Use the arrow keys when this section is focused.
      </span>
      <div className="madewith-stage">
        <div className="madewith-cards" ref={stageRef}>
          {cards.map((item, index) => {
            const verticalPosition = 1 - (2 * (index + 0.5)) / cards.length;
            const latitude = Math.asin(verticalPosition);
            const longitude = (index * 137.508 * Math.PI) / 180;
            const sphereX = Number((Math.cos(latitude) * Math.sin(longitude)).toFixed(5));
            const sphereY = Number(Math.sin(latitude).toFixed(5));
            const sphereZ = Number((Math.cos(latitude) * Math.cos(longitude)).toFixed(5));
            const initialOpacity = Number(
              Math.max(0, Math.min(1, (sphereZ - 0.04) * 2.4)).toFixed(5),
            );

            return (
              <article
                key={item.id}
                className="floating-showcase-card"
                data-sphere-x={sphereX.toFixed(5)}
                data-sphere-y={sphereY.toFixed(5)}
                data-sphere-z={sphereZ.toFixed(5)}
                style={{
                  left: `${(50 + sphereX * 49).toFixed(5)}%`,
                  top: `${(50 - sphereY * 47).toFixed(5)}%`,
                  opacity: initialOpacity,
                  zIndex: Math.round((sphereZ + 1) * 100),
                  '--card-width': `${[250, 290, 270, 230, 310][index % 5]}px`,
                  '--image-scale': (0.72 + Math.max(0, sphereZ) * 0.38).toFixed(5),
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="floating-showcase-image"
                  loading="eager"
                  decoding="async"
                />
              </article>
            );
          })}
        </div>

        <div className="madewith-center-content">
          <p className="madewith-eyebrow">WEB · MOBILE · AI · SEARCH</p>
          <h2 id="showcase-title">
            Digital experiences,
            <span> shaped around you</span>
          </h2>
          <p className="madewith-description">
            Web, mobile, AI, automation, and search experiences shaped around real user needs.
          </p>
        </div>
      </div>
    </section>
  );
}
