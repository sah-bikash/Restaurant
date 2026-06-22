import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

export default function AboutPreview() {
  return (
    <section className="section-padding bg-dark-700 relative overflow-hidden" aria-label="About preview">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="container-luxury relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <AnimatedSection direction="left" className="relative">
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden luxury-shadow">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&q=80"
                  alt="AURUM restaurant interior showcasing elegant dining atmosphere"
                  className="w-full aspect-[4/5] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-700/40 via-transparent" />
              </div>

              {/* Floating Secondary Image */}
              <div className="absolute -bottom-6 -right-6 w-48 h-64 rounded-xl overflow-hidden border-4 border-dark-700 luxury-shadow hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=80"
                  alt="Head Chef at AURUM"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-dark-600 border border-gold/20 flex flex-col items-center justify-center gold-glow hidden md:flex">
                <span className="font-display text-2xl font-bold text-gold">15+</span>
                <span className="text-white/40 text-[10px] uppercase tracking-wider">Years</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection direction="right">
            <span className="font-accent text-gold text-lg italic tracking-wide">
              Our Story
            </span>

            <div className="gold-divider justify-start my-4">
              <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold">
                <path d="M10 0L12.245 7.755L20 10L12.245 12.245L10 20L7.755 12.245L0 10L7.755 7.755L10 0Z" fill="currentColor" opacity="0.6"/>
              </svg>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              <span className="text-cream">A Legacy of</span>{' '}
              <span className="gold-text-gradient">Culinary Excellence</span>
            </h2>

            <p className="text-white/50 text-base leading-relaxed mb-4">
              Founded in 2010 by visionary Chef Antoine Laurent, AURUM was born from a singular dream:
              to create a dining experience that transcends the ordinary and transforms every meal into
              an unforgettable journey of the senses.
            </p>

            <p className="text-white/40 text-base leading-relaxed mb-8">
              Our name, inspired by the Latin word for gold, reflects our commitment to the highest
              standards — in our ingredients, our craft, our service, and the golden moments we
              create for every guest who walks through our doors.
            </p>

            {/* Philosophy Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Farm to Table', desc: 'Locally sourced ingredients' },
                { label: 'Artisan Craft', desc: 'Handcrafted with passion' },
                { label: 'Zero Waste', desc: 'Sustainable practices' },
                { label: 'Wine Excellence', desc: '2000+ curated bottles' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold mt-2 shrink-0" />
                  <div>
                    <p className="text-cream text-sm font-medium">{item.label}</p>
                    <p className="text-white/30 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" to="/about">
              Discover Our Story
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}