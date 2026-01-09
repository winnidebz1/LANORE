'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { formatPrice, isValidEmail, isValidPhone, generateOrderId } from '@/lib/utils';
import Link from 'next/link';
import toast from 'react-hot-toast';
import './checkout.css';

type CheckoutStep = 'cart' | 'shipping' | 'payment' | 'confirmation';

interface ShippingInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, getCartTotal, clearCart } = useStore();
    const [currentStep, setCurrentStep] = useState<CheckoutStep>('cart');
    const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'United States',
    });
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'paystack'>('card');
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderId, setOrderId] = useState('');

    const subtotal = getCartTotal();
    const shipping = subtotal > 200 ? 0 : 15;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    const validateShipping = (): boolean => {
        if (!shippingInfo.firstName || !shippingInfo.lastName) {
            toast.error('Please enter your full name');
            return false;
        }
        if (!isValidEmail(shippingInfo.email)) {
            toast.error('Please enter a valid email');
            return false;
        }
        if (!isValidPhone(shippingInfo.phone)) {
            toast.error('Please enter a valid phone number');
            return false;
        }
        if (!shippingInfo.address || !shippingInfo.city || !shippingInfo.state) {
            toast.error('Please complete your shipping address');
            return false;
        }
        return true;
    };

    const handleContinueToShipping = () => {
        if (cart.length === 0) {
            toast.error('Your cart is empty');
            return;
        }
        setCurrentStep('shipping');
    };

    const handleContinueToPayment = () => {
        if (!validateShipping()) return;
        setCurrentStep('payment');
    };

    const handlePlaceOrder = async () => {
        setIsProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            const newOrderId = generateOrderId();
            setOrderId(newOrderId);

            // In production, you would:
            // 1. Process payment via Paystack
            // 2. Save order to database
            // 3. Send confirmation email

            clearCart();
            setCurrentStep('confirmation');
            setIsProcessing(false);
            toast.success('Order placed successfully!');
        }, 2000);
    };

    if (cart.length === 0 && currentStep !== 'confirmation') {
        return (
            <div className="checkout-empty">
                <h1>Your Cart is Empty</h1>
                <p>Add some items to your cart to continue shopping</p>
                <Link href="/shop" className="btn btn-primary">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <div className="container">
                <h1 className="checkout-title">Checkout</h1>

                {/* Progress Steps */}
                <div className="checkout-steps">
                    <div className={`step ${currentStep === 'cart' ? 'active' : 'completed'}`}>
                        <div className="step-number">1</div>
                        <div className="step-label">Cart</div>
                    </div>
                    <div className={`step ${currentStep === 'shipping' ? 'active' : currentStep === 'payment' || currentStep === 'confirmation' ? 'completed' : ''}`}>
                        <div className="step-number">2</div>
                        <div className="step-label">Shipping</div>
                    </div>
                    <div className={`step ${currentStep === 'payment' ? 'active' : currentStep === 'confirmation' ? 'completed' : ''}`}>
                        <div className="step-number">3</div>
                        <div className="step-label">Payment</div>
                    </div>
                    <div className={`step ${currentStep === 'confirmation' ? 'active' : ''}`}>
                        <div className="step-number">4</div>
                        <div className="step-label">Confirmation</div>
                    </div>
                </div>

                <div className="checkout-content">
                    {/* Cart Review */}
                    {currentStep === 'cart' && (
                        <div className="checkout-section">
                            <h2>Review Your Items</h2>
                            <div className="cart-items-list">
                                {cart.map((item, index) => (
                                    <div key={index} className="cart-item-row">
                                        <div className="item-image-placeholder">
                                            <span>LANORE</span>
                                        </div>
                                        <div className="item-info">
                                            <h4>{item.product.name}</h4>
                                            <p className="item-details">{item.color} / {item.size}</p>
                                            <p className="item-quantity">Qty: {item.quantity}</p>
                                        </div>
                                        <div className="item-price">
                                            {formatPrice(item.product.price * item.quantity)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={handleContinueToShipping}
                                className="btn btn-primary btn-full"
                            >
                                Continue to Shipping
                            </button>
                        </div>
                    )}

                    {/* Shipping Information */}
                    {currentStep === 'shipping' && (
                        <div className="checkout-section">
                            <h2>Shipping Information</h2>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>First Name *</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.firstName}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Last Name *</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.lastName}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group form-full">
                                    <label>Email *</label>
                                    <input
                                        type="email"
                                        value={shippingInfo.email}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group form-full">
                                    <label>Phone *</label>
                                    <input
                                        type="tel"
                                        value={shippingInfo.phone}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group form-full">
                                    <label>Address *</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.address}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>City *</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.city}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>State *</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.state}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Postal Code</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.postalCode}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Country *</label>
                                    <select
                                        value={shippingInfo.country}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                                        className="input-field"
                                    >
                                        <option>United States</option>
                                        <option>Canada</option>
                                        <option>United Kingdom</option>
                                        <option>Ghana</option>
                                        <option>Nigeria</option>
                                    </select>
                                </div>
                            </div>
                            <div className="checkout-buttons">
                                <button
                                    onClick={() => setCurrentStep('cart')}
                                    className="btn btn-secondary"
                                >
                                    Back to Cart
                                </button>
                                <button
                                    onClick={handleContinueToPayment}
                                    className="btn btn-primary"
                                >
                                    Continue to Payment
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Payment */}
                    {currentStep === 'payment' && (
                        <div className="checkout-section">
                            <h2>Payment Method</h2>
                            <div className="payment-methods">
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        value="card"
                                        checked={paymentMethod === 'card'}
                                        onChange={() => setPaymentMethod('card')}
                                    />
                                    <div className="payment-label">
                                        <span>Credit / Debit Card</span>
                                        <div className="card-icons">
                                            <span>VISA</span>
                                            <span>MC</span>
                                            <span>AMEX</span>
                                        </div>
                                    </div>
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        value="paystack"
                                        checked={paymentMethod === 'paystack'}
                                        onChange={() => setPaymentMethod('paystack')}
                                    />
                                    <div className="payment-label">
                                        <span>Paystack (Mobile Money, Cards)</span>
                                    </div>
                                </label>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="card-form">
                                    <div className="form-group">
                                        <label>Card Number</label>
                                        <input type="text" className="input-field" placeholder="1234 5678 9012 3456" />
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Expiry Date</label>
                                            <input type="text" className="input-field" placeholder="MM/YY" />
                                        </div>
                                        <div className="form-group">
                                            <label>CVV</label>
                                            <input type="text" className="input-field" placeholder="123" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="checkout-buttons">
                                <button
                                    onClick={() => setCurrentStep('shipping')}
                                    className="btn btn-secondary"
                                >
                                    Back to Shipping
                                </button>
                                <button
                                    onClick={handlePlaceOrder}
                                    className="btn btn-primary"
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? 'Processing...' : `Place Order - ${formatPrice(total)}`}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Confirmation */}
                    {currentStep === 'confirmation' && (
                        <div className="checkout-section confirmation">
                            <div className="confirmation-icon">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </div>
                            <h2>Order Confirmed!</h2>
                            <p className="confirmation-text">
                                Thank you for your order. We've sent a confirmation email to <strong>{shippingInfo.email}</strong>
                            </p>
                            <div className="order-details">
                                <p><strong>Order Number:</strong> {orderId}</p>
                                <p><strong>Total:</strong> {formatPrice(total)}</p>
                            </div>
                            <div className="confirmation-buttons">
                                <Link href="/shop" className="btn btn-primary">
                                    Continue Shopping
                                </Link>
                                <Link href="/account/orders" className="btn btn-secondary">
                                    View Orders
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* Order Summary Sidebar */}
                    {currentStep !== 'confirmation' && (
                        <div className="order-summary">
                            <h3>Order Summary</h3>
                            <div className="summary-row">
                                <span>Subtotal ({cart.length} items)</span>
                                <span>{formatPrice(subtotal)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Tax</span>
                                <span>{formatPrice(tax)}</span>
                            </div>
                            <div className="summary-divider"></div>
                            <div className="summary-row summary-total">
                                <span>Total</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            {shipping > 0 && (
                                <p className="free-shipping-note">
                                    Add {formatPrice(200 - subtotal)} more for free shipping
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
