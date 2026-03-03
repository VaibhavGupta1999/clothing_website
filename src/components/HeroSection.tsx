'use client';

import Link from 'next/link';

export default function HeroSection() {
    return (
        <section
            className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
            style={{
                backgroundImage: 'url(/hero-bg.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center top',
                backgroundRepeat: 'no-repeat',
            }}
        >
            {/* Dark Gradient Overlay */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `linear-gradient(to bottom, 
                        rgba(0,0,0,0.75) 0%, 
                        rgba(10,10,30,0.6) 50%, 
                        rgba(0,0,0,0.85) 100%)`,
                }}
            />

            {/* Subtle Grain Effect (Optional) */}
            <div className="absolute inset-0 z-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

            {/* Floating Decorative Elements */}
            <div className="absolute top-24 right-16 text-6xl animate-float opacity-70 z-10">✨</div>
            <div className="absolute bottom-32 left-16 text-5xl animate-float-delayed opacity-70 z-10">💫</div>
            <div className="absolute top-1/3 right-1/4 text-4xl animate-float opacity-50 z-10">⚡</div>

            {/* Content */}
            <div className="container-custom relative z-10 text-center">
                <div className="max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card mb-8 animate-fade-in-up backdrop-blur-md bg-white/5 border border-white/20">
                        <span className="animate-pulse-glow">🔥</span>
                        <span className="text-sm font-medium text-white/90">New Collection Just Dropped</span>
                    </div>

                    {/* Main Headline */}
                    <h1
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in-up text-white drop-shadow-lg"
                        style={{ animationDelay: '0.1s' }}
                    >
                        Style That <br />
                        <span className="gradient-text neon-glow">Slaps Different</span>
                    </h1>

                    <p
                        className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto animate-fade-in-up leading-relaxed"
                        style={{ animationDelay: '0.2s' }}
                    >
                        Unapologetically bold. Effortlessly cool. Shop the latest trends in streetwear,
                        Y2K styles, and statement pieces that make you the main character.
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
                        style={{ animationDelay: '0.3s' }}
                    >
                        <Link
                            href="/shop"
                            className="btn-primary min-w-[180px] shadow-lg shadow-neon-pink/20 hover:shadow-neon-pink/40"
                        >
                            Shop the Drop 🚀
                        </Link>
                        <Link
                            href="/about"
                            className="btn-secondary min-w-[180px] bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-sm"
                        >
                            Our Vibe ✌️
                        </Link>
                    </div>

                    {/* Stats */}
                    <div
                        className="grid grid-cols-3 gap-8 mt-20 max-w-md mx-auto animate-fade-in-up"
                        style={{ animationDelay: '0.4s' }}
                    >
                        {[
                            { value: '50K+', label: 'Happy Customers' },
                            { value: '100+', label: 'Unique Styles' },
                            { value: '4.9★', label: 'Average Rating' },
                        ].map((stat, index) => (
                            <div key={index} className="text-center glass-card p-4 rounded-xl">
                                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm text-white/70 mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
                <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
                    <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
