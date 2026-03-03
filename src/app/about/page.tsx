import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
    const teamValues = [
        {
            title: 'Authenticity First',
            description: 'We don\'t chase trends—we set them. Every piece in our collection reflects real style from real people.',
            icon: '💯',
        },
        {
            title: 'Sustainability Matters',
            description: 'From eco-friendly packaging to ethical manufacturing, we\'re committed to fashion that doesn\'t cost the earth.',
            icon: '🌍',
        },
        {
            title: 'Community Driven',
            description: 'Built by Gen-Z, for Gen-Z. Your feedback shapes our drops. Your voice is our compass.',
            icon: '🤝',
        },
        {
            title: 'Quality Over Quantity',
            description: 'Limited drops mean each piece is special. We\'d rather have you love a few pieces than forget a hundred.',
            icon: '⭐',
        },
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <span className="text-sm font-medium text-neon-pink uppercase tracking-wider">
                            Our Story
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-4 mb-6">
                            We&apos;re Not Like <span className="gradient-text">Other Brands</span>
                        </h1>
                        <p className="text-lg text-muted-text leading-relaxed">
                            Clothing Store was born from a simple idea: fashion should be as unique as you are.
                            We started as a group of friends tired of seeing the same boring clothes everywhere.
                            So we decided to create what we actually wanted to wear.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-24 bg-gradient-to-b from-transparent to-dark-surface">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-sm font-medium text-electric-purple uppercase tracking-wider">
                                Our Mission
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6">
                                Fashion That Gets You
                            </h2>
                            <div className="space-y-4 text-muted-text">
                                <p>
                                    We believe your clothes should tell your story. Not someone else&apos;s idea
                                    of what you should look like, but YOUR vibe, YOUR energy, YOUR moment.
                                </p>
                                <p>
                                    Every piece we create is designed for the main characters—the ones who
                                    don&apos;t wait for permission to stand out, who know that confidence is the
                                    best accessory, and who understand that looking fire isn&apos;t about following
                                    rules.
                                </p>
                                <p>
                                    We&apos;re here to help you express yourself unapologetically. Whether you&apos;re
                                    hitting the streets, the club, or just living your best life, Clothing Store is
                                    your partner in making every moment iconic.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square rounded-3xl overflow-hidden bg-dark-elevated relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/30 to-electric-purple/30" />
                                <div className="absolute inset-0 flex items-center justify-center text-8xl">
                                    ✨
                                </div>
                            </div>
                            {/* Floating decorative elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-pink to-electric-purple animate-float" />
                            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-gradient-to-br from-cyber-blue to-lime-green animate-float-delayed" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <span className="text-sm font-medium text-cyber-blue uppercase tracking-wider">
                            What We Stand For
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                            Our <span className="gradient-text">Values</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {teamValues.map((value, index) => (
                            <div
                                key={index}
                                className="glass-card glass-card-hover p-8"
                            >
                                <div className="text-4xl mb-4">{value.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                <p className="text-muted-text">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 bg-gradient-to-r from-neon-pink/10 via-electric-purple/10 to-cyber-blue/10">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '2024', label: 'Founded' },
                            { value: '50K+', label: 'Happy Customers' },
                            { value: '15+', label: 'Countries' },
                            { value: '100%', label: 'Authentic' },
                        ].map((stat, index) => (
                            <div key={index}>
                                <div className="text-4xl md:text-5xl font-bold gradient-text">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-text mt-2">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Us CTA */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-neon-pink/20 to-electric-purple/20 rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative z-10 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                        Join the <span className="gradient-text">Movement</span>
                    </h2>
                    <p className="text-muted-text max-w-lg mx-auto mb-8">
                        Be part of a community that celebrates individuality. Follow us on socials,
                        shop our latest drops, and show us how you vibe.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/shop" className="btn-primary">
                            Shop Now ✨
                        </Link>
                        <a href="#" className="btn-secondary">
                            Follow @glarusfashion
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
