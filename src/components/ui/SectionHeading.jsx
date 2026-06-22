import { motion } from 'framer-motion'

/**
 * Reusable luxury section heading with ornamental divider
 */
export default function SectionHeading({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
}) {
  const alignClass = {
    center: 'text-center mx-auto',
    left: 'text-left',
    right: 'text-right ml-auto',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`max-w-2xl mb-16 ${alignClass[align]}`}
    >
      {/* Subtitle */}
      {subtitle && (
        <span className="inline-block font-accent text-gold text-lg md:text-xl italic tracking-wide mb-3">
          {subtitle}
        </span>
      )}

      {/* Decorative Divider */}
      <div className={`gold-divider ${align === 'center' ? '' : 'justify-start'}`}>
        <svg width="20" height="20" viewBox="0 0 20 20" className="text-gold">
          <path
            d="M10 0L12.245 7.755L20 10L12.245 12.245L10 20L7.755 12.245L0 10L7.755 7.755L10 0Z"
            fill="currentColor"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Title */}
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5 ${
          light ? 'text-cream' : 'gold-text-gradient'
        }`}
      >
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className="text-white/50 text-base md:text-lg leading-relaxed font-light">
          {description}
        </p>
      )}
    </motion.div>
  )
}