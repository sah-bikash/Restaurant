import { motion } from 'framer-motion'
import Button from '../ui/Button'
import AnimatedSection from '../ui/AnimatedSection'

export default function ReservationCTA() {
  return (
    <section className="relative py-32 overflow-hidden" aria-label="Reserve a table">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=1920&q=60"
          alt="AURUM dining experience"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-dark-700/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-700/50 via-transparent to-dark-700/50" />
      </div>

      <div className="container-luxury relative text-center px-4">
        <AnimatedSection>
          <span className="font-accent text-gold text-lg italic tracking-wide mb-4 block">
            Begin Your Journey
          </span>

          <div className="gold-divider mb-6">
            <svg width="20" height="20" viewBox="0 0 20 20" className="text-gold">
              <path d="M10 0L12.245 7.755L20 10L12.245 12.245L10 20L7.755 12.245L0 10L7.755 7.755L10 0Z" fill="currentColor" opacity="0.6"/>
            </svg>
          </div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="text-cream">Reserve Your</span>{' '}
            <span className="gold-text-gradient">Golden Table</span>
          </h2>

          <p className="max-w-xl mx-auto text-white/50 text-base md:text-lg leading-relaxed mb-10">
            Every evening at AURUM is a celebration. Secure your place for an unforgettable
            experience that will linger in your memory long after the last course.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="xl" to="/reservations">
              Reserve a Table
            </Button>
            <Button variant="ghost" size="lg" href="tel:+15554876200">
              Or Call Us Directly
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-8 mt-12 flex-wrap">
            {['Michelin Guide', 'James Beard Award', 'Wine Spectator', 'Forbes Travel Guide'].map((badge) => (
              <span key={badge} className="text-white/20 text-xs tracking-wider uppercase">
                {badge}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}