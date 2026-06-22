import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import StarRating from '../ui/StarRating'
import { testimonials } from '../../data/testimonialsData'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="section-padding bg-dark-800 relative overflow-hidden" aria-label="Testimonials">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,67,0.03)_0%,transparent_70%)]" />

      <div className="container-luxury relative">
        <SectionHeading
          subtitle="Guest Voices"
          title="What Our Guests Say"
          description="Every review is a testament to our dedication to culinary perfection."
        />

        {/* Carousel */}
        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="glass-card-gold p-8 md:p-12 text-center"
            >
              {/* Quote Mark */}
              <div className="font-display text-6xl text-gold/20 leading-none mb-4">"</div>

              {/* Review */}
              <p className="text-white/60 text-base md:text-lg leading-relaxed italic font-accent mb-8">
                {testimonials[current].review}
              </p>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                <StarRating rating={testimonials[current].rating} size="lg" />
              </div>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold/30"
                  loading="lazy"
                />
                <div className="text-left">
                  <h4 className="font-display text-cream font-semibold">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-white/40 text-sm">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-gold' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all"
              aria-label="Next testimonial"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}