import { motion } from 'framer-motion'
import Button from '../ui/Button'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Luxury fine dining experience at AURUM restaurant"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-700/80 via-dark-700/40 to-dark-700" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-700/60 via-transparent to-dark-700/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-gold/[0.06] rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-32 right-16 w-20 h-20 border border-gold/[0.08] rounded-full animate-float animation-delay-400 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 container-luxury px-4 sm:px-6 lg:px-8 text-center">
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-gold/20 bg-gold/[0.05]">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="font-accent text-gold text-sm tracking-[0.2em] uppercase">
              Michelin-Inspired Excellence
            </span>
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.9] mb-6 text-shadow-luxury"
        >
          <span className="block text-cream">Where</span>
          <span className="block gold-text-gradient mt-2">Culinary Art</span>
          <span className="block text-cream mt-2">Meets Soul</span>
        </motion.h2>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl mx-auto text-white/50 text-base md:text-lg font-light leading-relaxed mb-10"
        >
          Embark on an extraordinary culinary journey where every dish is a masterpiece,
          every ingredient tells a story, and every moment is an unforgettable experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" to="/reservations">
            Reserve a Table
          </Button>
          <Button variant="outline" size="lg" to="/menu">
            Explore Menu
          </Button>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 flex items-center justify-center gap-8 md:gap-16"
        >
          {[
            { number: '15+', label: 'Years of Excellence' },
            { number: '4.9', label: 'Guest Rating' },
            { number: '50K+', label: 'Guests Served' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-bold gold-text-gradient">
                {stat.number}
              </div>
              <div className="text-white/30 text-xs tracking-wider uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/20 text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 rounded-full bg-gold"
          />
        </div>
      </motion.div>
    </section>
  )
}