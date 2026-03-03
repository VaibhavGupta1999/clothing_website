'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartSidebar() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                onClick={closeCart}
            />

            {/* Sidebar */}
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-dark-surface border-l border-white/10 z-50 flex flex-col animate-slide-in-right">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <h2 className="text-xl font-bold">
                        Your Bag <span className="text-muted-text">({items.length})</span>
                    </h2>
                    <button
                        onClick={closeCart}
                        className="p-2 hover:bg-white/5 rounded-full transition-colors"
                        aria-label="Close cart"
                    >
                        <svg
                            className="w-6 h-6"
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

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <div className="text-6xl mb-4">🛒</div>
                            <h3 className="text-lg font-semibold mb-2">Your bag is empty</h3>
                            <p className="text-muted-text text-sm">
                                Looks like you haven&apos;t added anything yet. Go find some fire fits!
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {items.map((item, index) => (
                                <div
                                    key={`${item.product.id}-${item.size}-${item.color}`}
                                    className="flex gap-4 pb-6 border-b border-white/10 animate-fade-in-up"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    {/* Product Image */}
                                    <div className="relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-dark-elevated">
                                        <Image
                                            src={item.product.image}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Product Details */}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-sm line-clamp-1">
                                            {item.product.name}
                                        </h4>
                                        <p className="text-xs text-muted-text mt-0.5">
                                            {item.size} / {item.color}
                                        </p>
                                        <p className="text-sm font-semibold mt-1">
                                            ${item.product.price.toFixed(2)}
                                        </p>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-3 mt-2">
                                            <div className="flex items-center border border-white/10 rounded-full">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="w-7 h-7 flex items-center justify-center hover:bg-white/5 rounded-l-full transition-colors"
                                                >
                                                    −
                                                </button>
                                                <span className="w-8 text-center text-sm">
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
                                                    className="w-7 h-7 flex items-center justify-center hover:bg-white/5 rounded-r-full transition-colors"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    removeItem(item.product.id, item.size, item.color)
                                                }
                                                className="text-xs text-muted-text hover:text-red-400 transition-colors"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-6 border-t border-white/10 bg-dark-bg/50">
                        {/* Subtotal */}
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-muted-text">Subtotal</span>
                            <span className="text-xl font-bold">${totalPrice.toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-muted-text mb-4">
                            Shipping & taxes calculated at checkout
                        </p>

                        {/* Checkout Button */}
                        <Link
                            href="/checkout"
                            onClick={closeCart}
                            className="btn-primary w-full text-center py-4 block"
                        >
                            Checkout
                        </Link>

                        {/* Continue Shopping */}
                        <button
                            onClick={closeCart}
                            className="w-full mt-3 py-3 text-sm text-muted-text hover:text-white transition-colors"
                        >
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>

        </>
    );
}
