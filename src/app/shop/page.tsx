'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, categories, getProductsByCategory } from '@/data/products';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'name';

export default function ShopPage() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [sortBy, setSortBy] = useState<SortOption>('newest');

    const filteredProducts = useMemo(() => {
        let result = getProductsByCategory(activeCategory);

        // Sort products
        switch (sortBy) {
            case 'price-low':
                result = [...result].sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result = [...result].sort((a, b) => b.price - a.price);
                break;
            case 'name':
                result = [...result].sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
            default:
                result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
        }

        return result;
    }, [activeCategory, sortBy]);

    return (
        <div className="pt-24 pb-12">
            {/* Page Header */}
            <section className="py-12 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative z-10 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        Shop <span className="gradient-text">All Styles</span>
                    </h1>
                    <p className="text-muted-text max-w-lg mx-auto">
                        {products.length} pieces of pure fire. Find your next main character outfit.
                    </p>
                </div>
            </section>

            <div className="container-custom">
                {/* Filters Bar */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category.id
                                        ? 'bg-gradient-to-r from-neon-pink to-electric-purple text-white'
                                        : 'bg-white/5 hover:bg-white/10 text-muted-text hover:text-white'
                                    }`}
                            >
                                <span className="mr-1">{category.icon}</span>
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {/* Sort Dropdown */}
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-text">Sort by:</span>
                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value as SortOption)}
                            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-pink transition-colors cursor-pointer"
                        >
                            <option value="newest">Newest First</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name">Name: A-Z</option>
                        </select>
                    </div>
                </div>

                {/* Results Count */}
                <p className="text-sm text-muted-text mb-6">
                    Showing {filteredProducts.length} products
                </p>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-6xl mb-4">😢</div>
                        <h3 className="text-xl font-semibold mb-2">No products found</h3>
                        <p className="text-muted-text">
                            Try a different category or check back later for new drops!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
