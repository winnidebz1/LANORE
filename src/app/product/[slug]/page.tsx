'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { sampleProducts } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/lib/store';
import toast from 'react-hot-toast';
import './product-detail.css';

export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { addToCart, addToWishlist, isInWishlist } = useStore();

    const product = sampleProducts.find(p => p.slug === params.slug);

    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="product-not-found">
                <h1>Product Not Found</h1>
                <Link href="/shop" className="btn btn-primary">Back to Shop</Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error('Please select a size');
            return;
        }
        if (!selectedColor) {
            toast.error('Please select a color');
            return;
        }

        addToCart(product, selectedSize, selectedColor, quantity);
        toast.success(`Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart`);
    };

    const handleWishlist = () => {
        if (isInWishlist(product.id)) {
            toast('Already in wishlist');
        } else {
            addToWishlist(product.id);
            toast.success('Added to wishlist');
        }
    };

    return (
        <div className="product-detail">
            <div className="container">
                {/* Breadcrumb */}
                <nav className="breadcrumb">
                    <Link href="/">Home</Link>
                    <span>/</span>
                    <Link href="/shop">Shop</Link>
                    <span>/</span>
                    <Link href={`/collections/${product.category}`}>{product.category}</Link>
                    <span>/</span>
                    <span>{product.name}</span>
                </nav>

                <div className="product-detail-grid">
                    {/* Image Gallery */}
                    <div className="product-gallery">
                        <div className="product-main-image">
                            <div className="product-image-placeholder">
                                <span>LANORE</span>
                                <p className="image-index">{selectedImage + 1} / {product.images.length}</p>
                            </div>
                        </div>
                        <div className="product-thumbnails">
                            {product.images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                                >
                                    <div className="thumbnail-placeholder">
                                        <span>{index + 1}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="product-info">
                        <div className="product-header">
                            <div>
                                <p className="product-category-label">{product.subcategory}</p>
                                <h1 className="product-title">{product.name}</h1>
                                <p className="product-price-large">{formatPrice(product.price)}</p>
                            </div>
                            <button
                                onClick={handleWishlist}
                                className="wishlist-btn"
                                aria-label="Add to wishlist"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill={isInWishlist(product.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                        </div>

                        <p className="product-description">{product.description}</p>

                        {/* Stock Status */}
                        <div className="stock-status">
                            {product.stock > 0 ? (
                                product.stock <= 5 ? (
                                    <span className="stock-low">Only {product.stock} left in stock</span>
                                ) : (
                                    <span className="stock-available">In Stock</span>
                                )
                            ) : (
                                <span className="stock-out">Out of Stock</span>
                            )}
                        </div>

                        {/* Size Selection */}
                        <div className="product-option">
                            <label className="option-label">Size</label>
                            <div className="size-grid">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`size-option ${selectedSize === size ? 'active' : ''}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                            <Link href="/size-guide" className="size-guide-link">Size Guide</Link>
                        </div>

                        {/* Color Selection */}
                        <div className="product-option">
                            <label className="option-label">Color: {selectedColor && <span className="selected-value">{selectedColor}</span>}</label>
                            <div className="color-grid">
                                {product.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`color-option ${selectedColor === color ? 'active' : ''}`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="product-option">
                            <label className="option-label">Quantity</label>
                            <div className="quantity-selector">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                >
                                    −
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    min="1"
                                    max={product.stock}
                                />
                                <button
                                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                    disabled={quantity >= product.stock}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="product-actions">
                            <button
                                onClick={handleAddToCart}
                                className="btn btn-primary btn-large"
                                disabled={product.stock === 0}
                            >
                                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                            </button>
                            <Link href="/checkout" className="btn btn-secondary btn-large">
                                Buy Now
                            </Link>
                        </div>

                        {/* Product Features */}
                        <div className="product-features">
                            <div className="feature-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>Free shipping on orders over $200</span>
                            </div>
                            <div className="feature-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="23 4 23 10 17 10" />
                                    <polyline points="1 20 1 14 7 14" />
                                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                                </svg>
                                <span>30-day easy returns</span>
                            </div>
                            <div className="feature-item">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>Secure checkout</span>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="product-details-accordion">
                            <details open>
                                <summary>Product Details</summary>
                                <div className="details-content">
                                    <ul>
                                        <li><strong>Material:</strong> Premium cotton blend</li>
                                        <li><strong>Fit:</strong> Relaxed, true to size</li>
                                        <li><strong>Made in:</strong> Responsibly sourced</li>
                                        <li><strong>SKU:</strong> {product.id}</li>
                                    </ul>
                                </div>
                            </details>
                            <details>
                                <summary>Care Instructions</summary>
                                <div className="details-content">
                                    <ul>
                                        <li>Machine wash cold with like colors</li>
                                        <li>Tumble dry low or hang to dry</li>
                                        <li>Iron on low heat if needed</li>
                                        <li>Do not bleach</li>
                                    </ul>
                                </div>
                            </details>
                            <details>
                                <summary>Shipping & Returns</summary>
                                <div className="details-content">
                                    <p>
                                        Free standard shipping on orders over $200. Orders typically ship within 2-3 business days.
                                        We offer hassle-free returns within 30 days of purchase.
                                    </p>
                                </div>
                            </details>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <section className="related-products">
                    <h2>You May Also Like</h2>
                    <div className="related-grid">
                        {sampleProducts
                            .filter(p => p.category === product.category && p.id !== product.id)
                            .slice(0, 4)
                            .map((relatedProduct) => (
                                <Link
                                    key={relatedProduct.id}
                                    href={`/product/${relatedProduct.slug}`}
                                    className="related-product-card"
                                >
                                    <div className="related-product-image">
                                        <div className="product-image-placeholder">
                                            <span>LANORE</span>
                                        </div>
                                    </div>
                                    <h3>{relatedProduct.name}</h3>
                                    <p>{formatPrice(relatedProduct.price)}</p>
                                </Link>
                            ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
