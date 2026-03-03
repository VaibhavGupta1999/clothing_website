import Link from 'next/link';
import ProductCard from './ProductCard';
import { getTrendingProducts } from '@/data/products';

export default function FeaturedProducts() {
    const trendingProducts = getTrendingProducts();

    return (
        <section className="py-24 relative">
            {/* Subtle Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-purple/5 to-transparent pointer-events-none" />

            <div className="container-custom relative">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                    <div>
                        <span className="text-sm font-medium text-neon-pink uppercase tracking-wider">
                            What&apos;s Hot Right Now
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                            Trending <span className="gradient-text">Picks</span> 🔥
                        </h2>
                    </div>
                    <Link
                        href="/shop"
                        className="group inline-flex items-center gap-2 text-sm font-medium hover:text-neon-pink transition-colors"
                    >
                        View All Products
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trendingProducts.slice(0, 4).map((product, index) => (
                        <div
                            key={product.id}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* CTA Banner */}
                <div className="mt-16 glass-card p-8 md:p-12 text-center relative overflow-hidden">
                    {/* Background Decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-neon-pink/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyber-blue/20 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">
                            New drops every week ✨
                        </h3>
                        <p className="text-muted-text max-w-lg mx-auto mb-6">
                            Be the first to cop the latest styles. Follow us on socials and never miss a drop.
                        </p>
                        <Link href="/shop" className="btn-primary">
                            Explore Collection
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
