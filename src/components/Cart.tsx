'use client';

import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

export default function Cart() {
    const { cart, isCartOpen, setCartOpen, updateQuantity, removeFromCart, getCartTotal } = useStore();

    if (!isCartOpen) return null;

    const total = getCartTotal();
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <>
            {/* Overlay */}
            <div className="cart-overlay" onClick={() => setCartOpen(false)} />

            {/* Cart Panel */}
            <div className="cart-panel animate-fade-in">
                <div className="cart-header">
                    <h2>Shopping Cart</h2>
                    <button onClick={() => setCartOpen(false)} className="cart-close" aria-label="Close cart">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        <p className="cart-empty-text">Your cart is empty</p>
                        <Link href="/shop" className="btn btn-primary" onClick={() => setCartOpen(false)}>
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cart.map((item) => (
                                <div key={`${item.product.id}-${item.size}-${item.color}`} className="cart-item">
                                    <div className="cart-item-image">
                                        <Image
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            width={100}
                                            height={120}
                                            className="img-cover"
                                        />
                                    </div>

                                    <div className="cart-item-details">
                                        <div>
                                            <h4 className="cart-item-name">{item.product.name}</h4>
                                            <p className="cart-item-variant">
                                                {item.color} / {item.size}
                                            </p>
                                            <p className="cart-item-price">{formatPrice(item.product.price)}</p>
                                        </div>

                                        <div className="cart-item-actions">
                                            <div className="quantity-controls">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    aria-label="Decrease quantity"
                                                >
                                                    −
                                                </button>
                                                <span>{item.quantity}</span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    aria-label="Increase quantity"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    removeFromCart(item.product.id, item.size, item.color)
                                                }
                                                className="cart-item-remove"
                                                aria-label="Remove item"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-subtotal">
                                <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                                <span className="cart-total-price">{formatPrice(total)}</span>
                            </div>

                            <p className="cart-shipping-note">Shipping calculated at checkout</p>

                            <Link href="/checkout" className="btn btn-primary w-full" onClick={() => setCartOpen(false)}>
                                Checkout
                            </Link>

                            <Link
                                href="/shop"
                                className="btn btn-ghost w-full"
                                onClick={() => setCartOpen(false)}
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </>
                )}
            </div>

            <style jsx>{`
        .cart-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.4);
          z-index: 1999;
          animation: fadeIn 0.3s ease-out;
        }

        .cart-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          max-width: 480px;
          background-color: var(--color-white);
          z-index: 2000;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-xl);
          animation: slideInRight 0.3s ease-out;
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .cart-header {
          padding: var(--spacing-md);
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cart-header h2 {
          font-size: 1.5rem;
          margin: 0;
        }

        .cart-close {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          color: var(--color-charcoal);
          transition: opacity var(--transition-base);
        }

        .cart-close:hover {
          opacity: 0.6;
        }

        .cart-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-md);
          padding: var(--spacing-lg);
          text-align: center;
        }

        .cart-empty svg {
          color: var(--color-olive);
          opacity: 0.3;
        }

        .cart-empty-text {
          font-size: 1.1rem;
          color: var(--color-olive);
        }

        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: var(--spacing-md);
        }

        .cart-item {
          display: flex;
          gap: var(--spacing-sm);
          padding: var(--spacing-md) 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item-image {
          width: 100px;
          height: 120px;
          flex-shrink: 0;
          background-color: var(--color-bone);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .cart-item-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .cart-item-name {
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          font-weight: 500;
          margin: 0 0 0.25rem 0;
          color: var(--color-charcoal);
        }

        .cart-item-variant {
          font-size: 0.85rem;
          color: var(--color-olive);
          margin: 0 0 0.5rem 0;
        }

        .cart-item-price {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--color-charcoal);
          margin: 0;
        }

        .cart-item-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--spacing-sm);
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: var(--radius-sm);
          padding: 0.25rem;
        }

        .quantity-controls button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem 0.75rem;
          font-size: 1.1rem;
          color: var(--color-charcoal);
          transition: background-color var(--transition-base);
          border-radius: var(--radius-sm);
        }

        .quantity-controls button:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .quantity-controls span {
          min-width: 30px;
          text-align: center;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .cart-item-remove {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.85rem;
          color: var(--color-olive);
          text-decoration: underline;
          padding: 0.25rem 0.5rem;
        }

        .cart-item-remove:hover {
          color: var(--color-error);
        }

        .cart-footer {
          padding: var(--spacing-md);
          border-top: 1px solid rgba(0, 0, 0, 0.06);
          background-color: var(--color-off-white);
        }

        .cart-subtotal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-sm);
          font-size: 1.1rem;
        }

        .cart-total-price {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 500;
          color: var(--color-charcoal);
        }

        .cart-shipping-note {
          font-size: 0.85rem;
          color: var(--color-olive);
          margin-bottom: var(--spacing-md);
          text-align: center;
        }

        .w-full {
          width: 100%;
          margin-top: 0.75rem;
        }

        @media (max-width: 480px) {
          .cart-panel {
            max-width: 100%;
          }
        }
      `}</style>
        </>
    );
}
