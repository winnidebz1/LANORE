'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-column">
            <h3 className="footer-logo">LANORE</h3>
            <p className="footer-tagline">Luxury you live in.</p>
            <p className="footer-description">
              Designed for those who move quietly but confidently. Every piece is crafted to feel natural on the body, refined in appearance, and timeless in purpose.
            </p>
          </div>

          {/* Shop Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Shop</h4>
            <nav className="footer-links">
              <Link href="/shop">All Products</Link>
              <Link href="/collections/essentials">Signature Essentials</Link>
              <Link href="/collections/tailored">Urban Tailored</Link>
              <Link href="/collections/lounge">Lounge & Travel</Link>
              <Link href="/collections/limited">Limited Drops</Link>
            </nav>
          </div>

          {/* Company Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <nav className="footer-links">
              <Link href="/about">About Us</Link>
              <Link href="/story">Our Story</Link>
              <Link href="/sustainability">Sustainability</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/careers">Careers</Link>
            </nav>
          </div>

          {/* Customer Care */}
          <div className="footer-column">
            <h4 className="footer-heading">Customer Care</h4>
            <nav className="footer-links">
              <Link href="/shipping">Shipping & Returns</Link>
              <Link href="/size-guide">Size Guide</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/care">Product Care</Link>
              <Link href="/terms">Terms & Conditions</Link>
              <Link href="/privacy">Privacy Policy</Link>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="footer-column">
            <h4 className="footer-heading">Stay Connected</h4>
            <p className="footer-newsletter-text">
              Join our community. Receive updates on new collections, exclusive offers, and stories.
            </p>
            <form className="footer-newsletter">
              <input
                type="email"
                placeholder="Your email"
                className="footer-input"
                aria-label="Email address"
              />
              <button type="submit" className="footer-submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} LANORE. All rights reserved.
            </p>

            <div className="footer-social">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12c0-2.2 1.8-4 4-4 2.2 0 4 1.8 4 4 0 1.7-1 3.1-2.5 3.7-.3-.8-.5-2 .1-2.8.6-.9 1.7-1.5 1.7-2.6 0-1.2-1-2.2-2.2-2.2-1.7 0-2.5 1.2-2.5 2.3 0 .6.2 1.4.8 1.7-.1.4-.6 2.4-.6 2.7-.1.4 0 .8.1 1.2" />
                </svg>
              </a>
            </div>

            <div className="footer-payment">
              <span className="footer-payment-text">We accept</span>
              <div className="footer-payment-icons">
                <span>VISA</span>
                <span>MC</span>
                <span>AMEX</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--color-charcoal);
          color: var(--color-bone);
          padding: var(--spacing-2xl) 0 var(--spacing-md);
          margin-top: var(--spacing-2xl);
        }

        .footer-container {
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 var(--spacing-md);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr 1.25fr;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-xl);
        }

        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: var(--color-bone);
          margin-bottom: var(--spacing-sm);
        }

        .footer-tagline {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-sand);
          margin-bottom: var(--spacing-sm);
        }

        .footer-description {
          font-size: 0.9rem;
          line-height: 1.7;
          color: var(--color-sand);
          opacity: 0.8;
        }

        .footer-heading {
          font-family: 'Inter', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-bone);
          margin-bottom: var(--spacing-sm);
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          font-size: 0.9rem;
          color: var(--color-sand);
          text-decoration: none;
          transition: all var(--transition-base);
          opacity: 0.8;
        }

        .footer-links a:hover {
          opacity: 1;
          padding-left: 0.5rem;
        }

        .footer-newsletter-text {
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--color-sand);
          opacity: 0.8;
          margin-bottom: var(--spacing-sm);
        }

        .footer-newsletter {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-input {
          padding: 0.875rem 1rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          background-color: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-sm);
          color: var(--color-bone);
          transition: all var(--transition-base);
        }

        .footer-input::placeholder {
          color: var(--color-sand);
          opacity: 0.5;
        }

        .footer-input:focus {
          outline: none;
          background-color: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .footer-submit {
          padding: 0.875rem 1rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          background-color: var(--color-bone);
          color: var(--color-charcoal);
          border: none;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .footer-submit:hover {
          background-color: var(--color-white);
          transform: translateY(-2px);
        }

        .footer-bottom {
          padding-top: var(--spacing-lg);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-bottom-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--spacing-md);
        }

        .footer-copyright {
          font-size: 0.85rem;
          color: var(--color-sand);
          opacity: 0.7;
        }

        .footer-social {
          display: flex;
          gap: 1.25rem;
        }

        .footer-social a {
          color: var(--color-sand);
          opacity: 0.7;
          transition: opacity var(--transition-base);
        }

        .footer-social a:hover {
          opacity: 1;
        }

        .footer-payment {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .footer-payment-text {
          font-size: 0.85rem;
          color: var(--color-sand);
          opacity: 0.7;
        }

        .footer-payment-icons {
          display: flex;
          gap: 0.5rem;
        }

        .footer-payment-icons span {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.25rem 0.5rem;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
          color: var(--color-bone);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr 1fr;
            gap: var(--spacing-md);
          }

          .footer-column:first-child {
            grid-column: 1 / -1;
          }

          .footer-column:last-child {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 768px) {
          .footer {
            padding: var(--spacing-lg) 0 var(--spacing-sm);
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }

          .footer-column {
            grid-column: 1;
          }

          .footer-bottom-content {
            flex-direction: column;
            text-align: center;
            gap: var(--spacing-sm);
          }

          .footer-social {
            order: -1;
          }
        }
      `}</style>
    </footer>
  );
}
