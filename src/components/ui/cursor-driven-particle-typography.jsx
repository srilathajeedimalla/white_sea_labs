"use client";

import React, { useEffect, useRef, useState } from 'react';
import './cursor-driven-particle-typography.css';

class Particle {
  constructor(x, y, size, color, dispersion, returnSpeed, initialSpread, entranceDuration) {
    this.x = x + (Math.random() - 0.5) * initialSpread;
    this.y = y + (Math.random() - 0.5) * initialSpread;
    this.originX = x;
    this.originY = y;
    this.startX = this.x;
    this.startY = this.y;
    this.entranceDuration = entranceDuration;
    this.entranceStart = performance.now() + Math.random() * entranceDuration * 0.2;
    this.vx = (Math.random() - 0.5) * 1.4;
    this.vy = (Math.random() - 0.5) * 1.4;
    this.size = size;
    this.color = color;
    this.dispersion = dispersion;
    this.returnSpeed = returnSpeed;
  }

  update(mouseX, mouseY, now) {
    if (this.entranceDuration > 0) {
      const entranceProgress = Math.max(
        0,
        Math.min(1, (now - this.entranceStart) / this.entranceDuration),
      );

      if (entranceProgress < 1) {
        const easedProgress = 1 - Math.pow(1 - entranceProgress, 3);
        this.x = this.startX + (this.originX - this.startX) * easedProgress;
        this.y = this.startY + (this.originY - this.startY) * easedProgress;
        this.vx = 0;
        this.vy = 0;
        return;
      }
    }

    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const distance = Math.hypot(dx, dy);
    const interactionRadius = 110;

    if (distance > 0.001 && distance < interactionRadius) {
      const force = (interactionRadius - distance) / interactionRadius;
      this.vx -= (dx / distance) * force * this.dispersion;
      this.vy -= (dy / distance) * force * this.dispersion;
    }

    this.vx += (this.originX - this.x) * this.returnSpeed;
    this.vy += (this.originY - this.y) * this.returnSpeed;
    this.vx *= 0.85;
    this.vy *= 0.85;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(context) {
    context.fillStyle = this.color;
    context.beginPath();
    context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    context.fill();
  }
}

export function CursorDrivenParticleTypography({
  className = '',
  text = '',
  imageSrc,
  imageAlt = '',
  fontSize = 120,
  fontFamily = 'Sora, sans-serif',
  particleSize = 1.5,
  particleDensity = 6,
  dispersionStrength = 15,
  returnSpeed = 0.08,
  initialSpread = 12,
  entranceDuration = 0,
  color,
  startDelay = 0,
  ariaHidden = false,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const context = canvas?.getContext('2d', { willReadFrequently: true });

    if (!canvas || !container || !context) return undefined;

    let animationFrameId = 0;
    let initializationTimer = 0;
    let resizeTimer = 0;
    let isCancelled = false;
    let containerWidth = 0;
    let containerHeight = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let particles = [];
    const image = imageSrc ? new window.Image() : null;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawParticles = () => {
      context.clearRect(0, 0, containerWidth, containerHeight);
      const now = performance.now();
      particles.forEach((particle) => {
        if (!reducedMotion) particle.update(mouseX, mouseY, now);
        particle.draw(context);
      });

      if (!reducedMotion && document.visibilityState === 'visible') {
        animationFrameId = window.requestAnimationFrame(drawParticles);
      } else {
        animationFrameId = 0;
      }
    };

    const initialize = () => {
      if (isCancelled) return;

      containerWidth = container.clientWidth;
      containerHeight = container.clientHeight;
      if (!containerWidth || !containerHeight) return;

      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(containerWidth * devicePixelRatio);
      canvas.height = Math.round(containerHeight * devicePixelRatio);
      context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      context.clearRect(0, 0, containerWidth, containerHeight);

      const textColor = color || window.getComputedStyle(container).color || '#ffffff';
      if (image) {
        if (!image.complete || !image.naturalWidth) return;
        const scale = Math.min(
          containerWidth / image.naturalWidth,
          containerHeight / image.naturalHeight,
        );
        const width = image.naturalWidth * scale;
        const height = image.naturalHeight * scale;
        context.drawImage(image, (containerWidth - width) / 2, (containerHeight - height) / 2, width, height);
      } else {
        let effectiveFontSize = Math.min(fontSize, containerHeight * 0.72);
        context.font = `600 ${effectiveFontSize}px ${fontFamily}`;
        const availableWidth = containerWidth * 0.94;
        const measuredWidth = context.measureText(text).width;

        if (measuredWidth > availableWidth) {
          effectiveFontSize *= availableWidth / measuredWidth;
          context.font = `600 ${effectiveFontSize}px ${fontFamily}`;
        }

        context.fillStyle = textColor;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(text, containerWidth / 2, containerHeight / 2);
      }

      const sourcePixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const step = Math.max(2, Math.floor(particleDensity * devicePixelRatio));
      const particleSpread = reducedMotion ? 0 : initialSpread;
      particles = [];

      for (let y = 0; y < sourcePixels.height; y += step) {
        for (let x = 0; x < sourcePixels.width; x += step) {
          const pixelIndex = (y * sourcePixels.width + x) * 4;
          const red = sourcePixels.data[pixelIndex];
          const green = sourcePixels.data[pixelIndex + 1];
          const blue = sourcePixels.data[pixelIndex + 2];
          const alpha = sourcePixels.data[pixelIndex + 3];
          const isImageBackground = image && red > 246 && green > 246 && blue > 246;
          if (alpha > 128 && !isImageBackground) {
            particles.push(
              new Particle(
                x / devicePixelRatio,
                y / devicePixelRatio,
                particleSize,
                image ? `rgb(${red} ${green} ${blue})` : textColor,
                dispersionStrength,
                returnSpeed,
                particleSpread,
                entranceDuration,
              ),
            );
          }
        }
      }

      if (particles.length === 0) return;

      setIsReady(true);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;

      if (reducedMotion) {
        particles.forEach((particle) => {
          particle.x = particle.originX;
          particle.y = particle.originY;
        });
        drawParticles();
      } else if (document.visibilityState === 'visible') {
        animationFrameId = window.requestAnimationFrame(drawParticles);
      }
    };

    const scheduleInitialization = () => {
      initializationTimer = window.setTimeout(initialize, startDelay);
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(initialize, 100);
    };

    const handlePointerMove = (event) => {
      const bounds = canvas.getBoundingClientRect();
      mouseX = event.clientX - bounds.left;
      mouseY = event.clientY - bounds.top;
    };

    const handlePointerLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      } else if (!reducedMotion && particles.length > 0 && animationFrameId === 0) {
        animationFrameId = window.requestAnimationFrame(drawParticles);
      }
    };

    if (image) {
      image.onload = () => {
        if (!isCancelled) scheduleInitialization();
      };
      image.src = imageSrc;
    } else if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isCancelled) scheduleInitialization();
      });
    } else {
      scheduleInitialization();
    }

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointercancel', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize);

    return () => {
      isCancelled = true;
      window.clearTimeout(initializationTimer);
      window.clearTimeout(resizeTimer);
      window.cancelAnimationFrame(animationFrameId);
      if (image) image.onload = null;
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointercancel', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, [
    color,
    dispersionStrength,
    fontFamily,
    fontSize,
    particleDensity,
    particleSize,
    returnSpeed,
    initialSpread,
    entranceDuration,
    startDelay,
    text,
    imageAlt,
    imageSrc,
  ]);

  const classNames = ['cursor-driven-particle-typography', isReady && 'is-ready', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={containerRef}
      className={classNames}
      role={ariaHidden ? undefined : 'img'}
      aria-label={ariaHidden ? undefined : imageSrc ? imageAlt : text}
      aria-hidden={ariaHidden ? 'true' : undefined}
    >
      {imageSrc ? (
        <img
          className="cursor-driven-particle-typography__fallback-image"
          src={imageSrc}
          alt=""
          aria-hidden="true"
        />
      ) : (
        <span className="cursor-driven-particle-typography__fallback" aria-hidden="true">
          {text}
        </span>
      )}
      <canvas ref={canvasRef} className="cursor-driven-particle-typography__canvas" aria-hidden="true" />
    </div>
  );
}
