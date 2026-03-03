'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        // Add with first available size and color
        const defaultSize = product.sizes[0];
        const defaultColor = product.colors[0]?.name || 'Default';
        addItem(product, defaultSize, defaultColor);
    };

    return (
        <Link href={`/shop/${product.id}`} className="group block">
            <div className="glass-card glass-card-hover overflow-hidden">
                {/* Image Container */}
                <div className="relative aspect-[3/4] img-zoom-container bg-dark-elevated">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover img-zoom"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.isNew && (
                            <span className="badge badge-new">New</span>
                        )}
                        {product.isSale && (
                            <span className="badge badge-sale">Sale</span>
                        )}
                        {product.isTrending && !product.isNew && !product.isSale && (
                            <span className="badge bg-electric-purple text-white">🔥 Hot</span>
                        )}
                    </div>

                    {/* Quick Add Button - appears on hover */}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                            onClick={handleQuickAdd}
                            className="w-full py-3 bg-white text-black font-semibold rounded-full hover:bg-neon-pink hover:text-white transition-colors"
                        >
                            Quick Add +
                        </button>
                    </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                    {/* Category */}
                    <p className="text-xs text-muted-text uppercase tracking-wider mb-1">
                        {product.category}
                    </p>

                    {/* Name */}
                    <h3 className="font-semibold text-white group-hover:text-neon-pink transition-colors line-clamp-1">
                        {product.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg font-bold">
                            ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-sm text-muted-text line-through">
                                ${product.originalPrice.toFixed(2)}
                            </span>
                        )}
                        {product.originalPrice && (
                            <span className="text-xs text-green-400 font-medium">
                                {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                            </span>
                        )}
                    </div>

                    {/* Colors */}
                    <div className="flex items-center gap-1.5 mt-3">
                        {product.colors.map((color, index) => (
                            <div
                                key={index}
                                className="w-4 h-4 rounded-full border border-white/20"
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Link>
    );
}
