'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useState, useEffect } from 'react';
import './Navigation.css';

export default function Navigation() {
  const { getCartCount, setCartOpen, isMobileMenuOpen, setMobileMenuOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const cartCount = getCartCount();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-container">
          {/* Mobile Menu Button */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/* Logo */}
          <Link href="/" className="nav-logo">
            LANORE
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <Link href="/shop" className="nav-link">
              Shop
            </Link>
            <Link href="/collections/essentials" className="nav-link">
              Essentials
            </Link>
            <Link href="/collections/tailored" className="nav-link">
              Tailored
            </Link>
            <Link href="/collections/limited" className="nav-link">
              Limited
            </Link>
            <Link href="/about" className="nav-link">
              About
            </Link>
          </div>

          {/* Actions */}
          <div className="nav-actions">
            <Link href="/search" className="nav-icon" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </Link>

            <Link href="/account" className="nav-icon" aria-label="Account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>

            <button
              className="nav-icon cart-trigger"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu animate-fade-in">
          <div className="mobile-menu-content">
            <Link href="/shop" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              Shop All
            </Link>
            <Link href="/collections/essentials" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              Signature Essentials
            </Link>
            <Link href="/collections/tailored" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              Urban Tailored
            </Link>
            <Link href="/collections/lounge" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              Lounge & Travel
            </Link>
            <Link href="/collections/limited" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              Limited Drops
            </Link>
            <div className="mobile-menu-divider"></div>
            <Link href="/about" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
