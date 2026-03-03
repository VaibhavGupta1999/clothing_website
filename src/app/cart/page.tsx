'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="pt-32 pb-16">
                <div className="container-custom text-center">
                    <div className="text-8xl mb-6">🛒</div>
                    <h1 className="text-3xl font-bold mb-4">Your bag is empty</h1>
                    <p className="text-muted-text max-w-md mx-auto mb-8">
                        Looks like you haven&apos;t added anything yet. Time to find your next favorite fit!
                    </p>
                    <Link href="/shop" className="btn-primary">
                        Start Shopping ✨
                    </Link>
                </div>
            </div>
        );
    }

    const subtotal = totalPrice;
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const total = subtotal + shipping;

    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                {/* Page Header */}
                <div className="mb-12">
                    <h1 className="text-3xl sm:text-4xl font-bold">
                        Your <span className="gradient-text">Bag</span>
                    </h1>
                    <p className="text-muted-text mt-2">
                        {items.length} {items.length === 1 ? 'item' : 'items'} in your bag
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item, index) => (
                            <div
                                key={`${item.product.id}-${item.size}-${item.color}`}
                                className="glass-card p-4 sm:p-6 flex gap-4 sm:gap-6 animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                {/* Product Image */}
                                <div className="relative w-24 h-32 sm:w-32 sm:h-40 flex-shrink-0 rounded-xl overflow-hidden bg-dark-elevated">
                                    <Image
                                        src={item.product.image}
                                        alt={item.product.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Product Details */}
                                <div className="flex-1 min-w-0 flex flex-col">
                                    <div className="flex justify-between gap-4">
                                        <div>
                                            <Link
                                                href={`/shop/${item.product.id}`}
                                                className="font-semibold hover:text-neon-pink transition-colors line-clamp-1"
                                            >
                                                {item.product.name}
                                            </Link>
                                            <p className="text-sm text-muted-text mt-1">
                                                {item.size} / {item.color}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() =>
                                                removeItem(item.product.id, item.size, item.color)
                                            }
                                            className="text-muted-text hover:text-red-400 transition-colors p-1"
                                            aria-label="Remove item"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M6 18L18 6M6 6l12 12"
                                                />
                                            </svg>
                                        </button>
                                    </div>

                                    <div className="mt-auto flex items-end justify-between gap-4">
                                        {/* Quantity Controls */}
                                        <div className="flex items-center border border-white/10 rounded-lg">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.product.id,
                                                        item.size,
                                                        item.color,
                                                        item.quantity - 1
                                                    )
                                                }
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white/5 transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="w-10 text-center text-sm font-medium">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.product.id,
                                                        item.size,
                                                        item.color,
                                                        item.quantity + 1
                                                    )
                                                }
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white/5 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>

                                        {/* Price */}
                                        <div className="text-right">
                                            <p className="text-lg font-bold">
                                                ${(item.product.price * item.quantity).toFixed(2)}
                                            </p>
                                            {item.quantity > 1 && (
                                                <p className="text-xs text-muted-text">
                                                    ${item.product.price.toFixed(2)} each
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Clear Cart Button */}
                        <button
                            onClick={clearCart}
                            className="text-sm text-muted-text hover:text-red-400 transition-colors"
                        >
                            Clear all items
                        </button>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="glass-card p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-text">Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-text">Shipping</span>
                                    <span>
                                        {shipping === 0 ? (
                                            <span className="text-green-400">FREE</span>
                                        ) : (
                                            `$${shipping.toFixed(2)}`
                                        )}
                                    </span>
                                </div>
                                {subtotal < 100 && (
                                    <p className="text-xs text-muted-text">
                                        Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                                    </p>
                                )}
                                <div className="border-t border-white/10 pt-4 flex justify-between">
                                    <span className="font-semibold">Total</span>
                                    <span className="text-xl font-bold">${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link href="/checkout" className="btn-primary w-full py-4 mb-4 block text-center">
                                Proceed to Checkout
                            </Link>

                            <div className="text-center">
                                <Link
                                    href="/shop"
                                    className="text-sm text-muted-text hover:text-white transition-colors"
                                >
                                    ← Continue Shopping
                                </Link>
                            </div>

                            {/* Trust Badges */}
                            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                                <div className="flex items-center gap-3 text-xs text-muted-text">
                                    <span>🔒</span>
                                    <span>Secure 256-bit SSL encryption</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-muted-text">
                                    <span>↩️</span>
                                    <span>30-day hassle-free returns</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-muted-text">
                                    <span>💳</span>
                                    <span>All major cards accepted</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
