'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage() {
    const params = useParams();
    const product = getProductById(params.id as string);
    const { addItem } = useCart();

    const [selectedSize, setSelectedSize] = useState<string>('');
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);

    if (!product) {
        return (
            <div className="pt-32 pb-16 text-center">
                <div className="text-6xl mb-4">😵</div>
                <h1 className="text-2xl font-bold mb-2">Product not found</h1>
                <p className="text-muted-text mb-6">
                    This product might have sold out or doesn&apos;t exist.
                </p>
                <Link href="/shop" className="btn-primary">
                    Back to Shop
                </Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!selectedSize || !selectedColor) {
            alert('Please select size and color');
            return;
        }
        addItem(product, selectedSize, selectedColor, quantity);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    // Get related products (same category, different product)
    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-muted-text mb-8">
                    <Link href="/" className="hover:text-white transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/shop" className="hover:text-white transition-colors">
                        Shop
                    </Link>
                    <span>/</span>
                    <span className="text-white">{product.name}</span>
                </nav>

                {/* Product Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
                    {/* Image Section */}
                    <div className="space-y-4">
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-dark-elevated">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Badges */}
                            <div className="absolute top-4 left-4 flex flex-col gap-2">
                                {product.isNew && (
                                    <span className="badge badge-new">New</span>
                                )}
                                {product.isSale && (
                                    <span className="badge badge-sale">Sale</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Info Section */}
                    <div className="flex flex-col">
                        {/* Category */}
                        <span className="text-sm text-neon-pink uppercase tracking-wider font-medium">
                            {product.category}
                        </span>

                        {/* Name */}
                        <h1 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
                            {product.name}
                        </h1>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl font-bold">
                                ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice && (
                                <>
                                    <span className="text-xl text-muted-text line-through">
                                        ${product.originalPrice.toFixed(2)}
                                    </span>
                                    <span className="badge badge-sale">
                                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-muted-text mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Color Selection */}
                        <div className="mb-6">
                            <h3 className="text-sm font-medium mb-3">
                                Color: <span className="text-muted-text">{selectedColor || 'Select one'}</span>
                            </h3>
                            <div className="flex gap-3">
                                {product.colors.map(color => (
                                    <button
                                        key={color.name}
                                        onClick={() => setSelectedColor(color.name)}
                                        className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color.name
                                                ? 'border-neon-pink scale-110'
                                                : 'border-white/20 hover:border-white/50'
                                            }`}
                                        style={{ backgroundColor: color.hex }}
                                        title={color.name}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size Selection */}
                        <div className="mb-8">
                            <h3 className="text-sm font-medium mb-3">
                                Size: <span className="text-muted-text">{selectedSize || 'Select one'}</span>
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`min-w-[3rem] px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedSize === size
                                                ? 'bg-gradient-to-r from-neon-pink to-electric-purple text-white'
                                                : 'bg-white/5 hover:bg-white/10 text-muted-text hover:text-white border border-white/10'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="mb-8">
                            <h3 className="text-sm font-medium mb-3">Quantity</h3>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-white/10 rounded-lg">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-10 h-10 flex items-center justify-center hover:bg-white/5 transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-10 h-10 flex items-center justify-center hover:bg-white/5 transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                            onClick={handleAddToCart}
                            disabled={isAdded}
                            className={`btn-primary w-full py-4 text-lg ${isAdded ? 'opacity-80' : ''
                                }`}
                        >
                            {isAdded ? '✓ Added to Bag!' : 'Add to Bag'}
                        </button>

                        {/* Additional Info */}
                        <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                            <div className="flex items-center gap-3 text-sm text-muted-text">
                                <span>🚚</span>
                                <span>Free shipping on orders over $100</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-text">
                                <span>↩️</span>
                                <span>Free returns within 30 days</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-text">
                                <span>💳</span>
                                <span>Secure checkout powered by Stripe</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold mb-8">
                            You Might Also <span className="gradient-text">Like</span>
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
