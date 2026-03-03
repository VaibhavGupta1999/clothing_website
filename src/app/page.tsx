import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Brand Values Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-electric-purple uppercase tracking-wider">
              Why Clothing Store?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Built Different, <span className="gradient-text">For Real</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                emoji: "🌱",
                title: "Sustainable AF",
                description:
                  "We care about the planet as much as we care about looking fire. Eco-friendly materials, ethical production.",
              },
              {
                emoji: "✨",
                title: "Limited Drops",
                description:
                  "No mass production. Each piece is part of a limited run, so your fit stays rare and unique.",
              },
              {
                emoji: "💜",
                title: "Community First",
                description:
                  "We're built by Gen-Z, for Gen-Z. Your voice shapes our collections. This is your brand.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="glass-card glass-card-hover p-8 text-center"
              >
                <div className="text-5xl mb-4">{value.emoji}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-text">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Section (Mock) */}
      <section className="py-24 bg-gradient-to-b from-dark-bg to-dark-surface">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">
              See It In <span className="gradient-text">Action</span> 📸
            </h2>
            <p className="text-muted-text mt-2">
              Tag us @vibestreetwear for a chance to be featured
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((_, index) => (
              <div
                key={index}
                className="aspect-square rounded-xl overflow-hidden bg-dark-elevated relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-electric-purple/20" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/50 transition-opacity">
                  <span className="text-sm font-medium">@glarusfashion</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-50">
                  📷
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-neon-pink transition-colors"
            >
              Follow us on Instagram
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-neon-pink/30 to-electric-purple/30 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Ready to <span className="gradient-text">Level Up</span>?
          </h2>
          <p className="text-lg text-muted-text max-w-xl mx-auto mb-8">
            Join 50,000+ people who refuse to blend in. Your next favorite outfit is waiting.
          </p>
          <Link href="/shop" className="btn-primary text-lg px-10 py-5">
            Start Shopping ✨
          </Link>
        </div>
      </section>
    </>
  );
}
