"use client";

import React, { useEffect, useRef, useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import './Header.css';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? heroEl.offsetHeight - 80 : window.innerHeight * 0.75;
      setIsScrolledPastHero(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const activeNavItem = SITE_DATA.navLinks.find((item) => item.label === activeMenu);

  const handleToggleMenu = (label) => {
    setActiveMenu((prev) => (prev === label ? null : label));
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${isScrolledPastHero || activeMenu || mobileOpen ? 'is-scrolled' : 'is-transparent'}`}
    >
      <div className="header-inner">
        {/* Left: Brand Logo */}
        <a
          href="#hero"
          className="brand-logo"
          aria-label="WHITE SEA LABS Home"
          onClick={() => setActiveMenu(null)}
        >
          <img
            className="brand-icon"
            src="/assets/images/brand/white-sea-labs-mark.png"
            alt=""
          />
          <span className="brand-name">{SITE_DATA.brand.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {SITE_DATA.navLinks.map((item) => {
            const isOpen = activeMenu === item.label;
            return (
              <button
                key={item.label}
                type="button"
                className={`nav-trigger ${isOpen ? 'is-open' : ''}`}
                aria-expanded={isOpen}
                aria-controls="site-mega-menu"
                onClick={() => handleToggleMenu(item.label)}
              >
                <span>{item.label}</span>
                <svg className="chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            href={SITE_DATA.contact.form}
            className="header-cta-btn"
            onClick={() => setActiveMenu(null)}
          >
            BOOK A CONSULTATION
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h9M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mega-Menu Dropdown Panel */}
      {activeNavItem && (
        <div className="mega-menu-backdrop" onClick={() => setActiveMenu(null)}>
          <div id="site-mega-menu" className="mega-menu-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mega-menu-columns">
              {activeNavItem.columns.map((col) => (
                <div key={col.heading} className="mega-col">
                  <div className="mega-col-heading">{col.heading}</div>
                  <ul className="mega-col-list">
                    {col.links.map((link) => {
                      const isExternal = link.href.startsWith('https://');
                        return (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="mega-link"
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noopener noreferrer' : undefined}
                              onClick={() => setActiveMenu(null)}
                            >
                              {link.label}
                            </a>
                          </li>
                        );
                      })}
                  </ul>
                  {col.subSection && (
                    <div className="mega-sub-section">
                      <div className="mega-col-heading">{col.subSection.heading}</div>
                      <ul className="mega-col-list">
                        {col.subSection.links.map((link) => {
                          const isExternal = link.href.startsWith('https://');
                          return (
                            <li key={link.label}>
                              <a
                                href={link.href}
                                className="mega-link"
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                onClick={() => setActiveMenu(null)}
                              >
                                {link.label}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                  {col.footerLink && (
                    <a
                      href={col.footerLink.href}
                      className="mega-footer-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      {col.footerLink.label}
                    </a>
                  )}
                </div>
              ))}
            </div>

            {activeNavItem.cards && (
              <div className="mega-menu-cards">
                {activeNavItem.cards.map((card) => (
                  <a
                    key={card.title}
                    href={card.href}
                    className="mega-feature-card"
                    onClick={() => setActiveMenu(null)}
                  >
                    <div className="mega-card-title">{card.title}</div>
                    <div className="mega-card-desc">{card.description}</div>
                    {card.hasPromptPreview && (
                      <div className="mega-ai-pill">
                        <span className="mega-ai-dot" />
                        <span>What site sec|</span>
                      </div>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <p className="mobile-nav-eyebrow">Explore White Sea Labs</p>
          {SITE_DATA.navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              <span className="mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
          <div className="mobile-drawer-footer">
            <a
              href={SITE_DATA.contact.form}
              className="btn-primary mobile-cta"
              onClick={() => setMobileOpen(false)}
            >
              Book a call
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
