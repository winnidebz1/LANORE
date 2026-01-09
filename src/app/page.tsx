'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { sampleProducts, categories } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/lib/store';
import toast from 'react-hot-toast';
import './page.css';

export default function HomePage() {
  const { addToCart, addToWishlist, isInWishlist } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const featuredProducts = sampleProducts.filter(p => p.featured);

  const handleAddToCart = (product: any) => {
    if (!selectedSize || !selectedColor) {
      toast.error('Please select size and color');
      return;
    }
    addToCart(product, selectedSize, selectedColor, 1);
    toast.success('Added to cart');
    setSelectedProduct(null);
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="homepage-hero">
        <div className="homepage-hero-image">
          <Image
            src="/images/hero.png"
            alt="LANORE - Luxury you live in"
            fill
            priority
            className="img-cover"
          />
          <div className="homepage-hero-overlay" />
        </div>
        <div className="homepage-hero-content">
          <h1 className="homepage-hero-title animate-fade-in-up">Luxury you live in</h1>
          <p className="homepage-hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Designed for those who move quietly but confidently
          </p>
          <Link
            href="/shop"
            className="btn btn-primary animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Explore Collection
          </Link>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="section homepage-philosophy">
        <div className="container-sm text-center">
          <h2 className="animate-fade-in-up">Not loud. Not trendy. Not fast fashion.</h2>
          <p className="homepage-philosophy-text animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            LANORE was created for those who move quietly but confidently. Every piece is designed to feel natural on the body,
            refined in appearance, and timeless in purpose. We don't chase trends — we build staples.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section homepage-categories">
        <div className="container">
          <h2 className="section-title text-center">Collections</h2>
          <div className="homepage-categories-grid">
            {categories.map((category) => (
              <Link
                href={`/collections/${category.slug}`}
                key={category.id}
                className="homepage-category-card"
              >
                <div className="homepage-category-image">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="img-cover"
                  />
                  <div className="homepage-category-overlay" />
                </div>
                <div className="homepage-category-content">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="homepage-category-cta">Shop Now →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section homepage-featured">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured</h2>
            <Link href="/shop" className="btn btn-ghost">View All</Link>
          </div>
          <div className="homepage-products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="homepage-product-card">
                <div className="homepage-product-image-wrapper">
                  <div className="homepage-product-image">
                    <div className="homepage-product-placeholder">
                      <span>LAN ORE</span>
                    </div>
                  </div>
                  <div className="homepage-product-actions">
                    <button
                      onClick={() => {
                        if (isInWishlist(product.id)) {
                          toast('Already in wishlist');
                        } else {
                          addToWishlist(product.id);
                          toast.success('Added to wishlist');
                        }
                      }}
                      className="homepage-product-action-btn"
                      aria-label="Add to wishlist"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill={isInWishlist(product.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProduct(product);
                        setSelectedSize(product.sizes[0]);
                        setSelectedColor(product.colors[0]);
                      }}
                      className="homepage-product-action-btn"
                      aria-label="Quick add"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="homepage-product-details">
                  <Link href={`/product/${product.slug}`} className="homepage-product-name">
                    {product.name}
                  </Link>
                  <p className="homepage-product-category">{product.subcategory}</p>
                  <p className="homepage-product-price">{formatPrice(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Taglines Section */}
      <section className="section homepage-taglines">
        <div className="container">
          <div className="homepage-taglines-grid">
            <div className="homepage-tagline-item">
              <h3>Everyday, refined</h3>
              <p>Premium materials. Timeless cuts. Built to last.</p>
            </div>
            <div className="homepage-tagline-item">
              <h3>Designed for movement</h3>
              <p>Comfort-first silhouettes. Natural on the body.</p>
            </div>
            <div className="homepage-tagline-item">
              <h3>Wear the calm</h3>
              <p>Quiet confidence. Not flashy. Always intentional.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Add Modal */}
      {selectedProduct && (
        <>
          <div className="homepage-modal-overlay" onClick={() => setSelectedProduct(null)} />
          <div className="homepage-modal animate-scale-in">
            <button
              onClick={() => setSelectedProduct(null)}
              className="homepage-modal-close"
              aria-label="Close"
            >
              ×
            </button>
            <h3>{selectedProduct.name}</h3>
            <p className="homepage-modal-price">{formatPrice(selectedProduct.price)}</p>

            <div className="homepage-modal-section">
              <label className="homepage-modal-label">Size</label>
              <div className="homepage-size-options">
                {selectedProduct.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`homepage-size-btn ${selectedSize === size ? 'active' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="homepage-modal-section">
              <label className="homepage-modal-label">Color</label>
              <div className="homepage-color-options">
                {selectedProduct.colors.map((color: string) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`homepage-color-btn ${selectedColor === color ? 'active' : ''}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleAddToCart(selectedProduct)}
              className="btn btn-primary homepage-w-full"
            >
              Add to Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
