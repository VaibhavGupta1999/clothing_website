'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        country: 'United States',
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: '',
    });

    const [isProcessing, setIsProcessing] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);

    const subtotal = totalPrice;
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setOrderComplete(true);
        clearCart();
    };

    if (items.length === 0 && !orderComplete) {
        return (
            <div className="pt-32 pb-16">
                <div className="container-custom text-center">
                    <div className="text-8xl mb-6">🛒</div>
                    <h1 className="text-3xl font-bold mb-4">Your bag is empty</h1>
                    <p className="text-muted-text max-w-md mx-auto mb-8">
                        Add some items to your bag before checking out.
                    </p>
                    <Link href="/shop" className="btn-primary">
                        Start Shopping ✨
                    </Link>
                </div>
            </div>
        );
    }

    if (orderComplete) {
        return (
            <div className="pt-32 pb-16">
                <div className="container-custom text-center max-w-lg mx-auto">
                    <div className="glass-card p-12 animate-scale-in">
                        <div className="text-8xl mb-6">🎉</div>
                        <h1 className="text-3xl font-bold mb-4 gradient-text">Order Confirmed!</h1>
                        <p className="text-muted-text mb-8">
                            Thanks for shopping with Clothing Store! Your order is being processed and you&apos;ll receive a confirmation email shortly.
                        </p>
                        <div className="text-sm text-muted-text mb-8">
                            Order #VB{Math.random().toString(36).substring(2, 8).toUpperCase()}
                        </div>
                        <Link href="/shop" className="btn-primary">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                {/* Page Header */}
                <div className="mb-8">
                    <Link href="/cart" className="text-sm text-muted-text hover:text-white transition-colors mb-4 inline-block">
                        ← Back to Cart
                    </Link>
                    <h1 className="text-3xl sm:text-4xl font-bold">
                        <span className="gradient-text">Checkout</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Contact Info */}
                        <div className="glass-card p-6">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-pink to-electric-purple flex items-center justify-center text-sm font-bold">1</span>
                                Contact Information
                            </h2>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email address"
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                            />
                            <p className="text-xs text-muted-text mt-2">
                                We&apos;ll send your order confirmation here
                            </p>
                        </div>

                        {/* Shipping Info */}
                        <div className="glass-card p-6">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-pink to-electric-purple flex items-center justify-center text-sm font-bold">2</span>
                                Shipping Address
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="First name"
                                    required
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder="Last name"
                                    required
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Address"
                                    required
                                    className="sm:col-span-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="City"
                                    required
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="State"
                                    required
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <input
                                    type="text"
                                    name="zip"
                                    value={formData.zip}
                                    onChange={handleChange}
                                    placeholder="ZIP Code"
                                    required
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors cursor-pointer"
                                >
                                    <option value="United States">United States</option>
                                    <option value="Canada">Canada</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                    <option value="Australia">Australia</option>
                                </select>
                            </div>
                        </div>

                        {/* Payment Info */}
                        <div className="glass-card p-6">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-pink to-electric-purple flex items-center justify-center text-sm font-bold">3</span>
                                Payment Details
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex gap-2">
                                        {['💳', '🏦', '📱'].map((icon, i) => (
                                            <div key={i} className="w-12 h-8 glass-card flex items-center justify-center text-lg">
                                                {icon}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleChange}
                                    placeholder="Card number"
                                    required
                                    maxLength={19}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <input
                                    type="text"
                                    name="cardName"
                                    value={formData.cardName}
                                    onChange={handleChange}
                                    placeholder="Name on card"
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="expiry"
                                        value={formData.expiry}
                                        onChange={handleChange}
                                        placeholder="MM/YY"
                                        required
                                        maxLength={5}
                                        className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                    />
                                    <input
                                        type="text"
                                        name="cvv"
                                        value={formData.cvv}
                                        onChange={handleChange}
                                        placeholder="CVV"
                                        required
                                        maxLength={4}
                                        className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-pink transition-colors"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="glass-card p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                            {/* Items */}
                            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                                {items.map((item) => (
                                    <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-3">
                                        <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-dark-elevated flex-shrink-0">
                                            <Image
                                                src={item.product.image}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                            />
                                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-neon-pink rounded-full flex items-center justify-center text-xs font-bold">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                                            <p className="text-xs text-muted-text">{item.size} / {item.color}</p>
                                            <p className="text-sm font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-white/10 pt-4 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-text">Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-text">Shipping</span>
                                    <span>{shipping === 0 ? <span className="text-green-400">FREE</span> : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-text">Tax</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-white/10 pt-3 flex justify-between">
                                    <span className="font-semibold">Total</span>
                                    <span className="text-xl font-bold gradient-text">${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="btn-primary w-full py-4 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isProcessing ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Processing...
                                    </span>
                                ) : (
                                    `Pay $${total.toFixed(2)}`
                                )}
                            </button>

                            <div className="mt-4 text-center text-xs text-muted-text">
                                🔒 Secured by 256-bit encryption
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
