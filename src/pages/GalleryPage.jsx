import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import AnimatedSection from '../components/ui/AnimatedSection'
import Lightbox from '../components/ui/Lightbox'
import { galleryImages, galleryCategories } from '../data/galleryData'

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filtered = useMemo(() => {
    return activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filtered.length)
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24"
    >
      <section className="section-padding bg-dark-700">
        <div className="container-luxury">
          <SectionHeading
            subtitle="Visual Story"
            title="Gallery"
            description="A glimpse into the artistry, ambiance, and unforgettable moments at AURUM."
          />

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-xs tracking-[0.1em] uppercase font-medium rounded-xl border transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gold/10 border-gold/40 text-gold'
                    : 'bg-transparent border-white/[0.06] text-white/40 hover:border-white/20 hover:text-white/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((image, i) => (
              <AnimatedSection key={image.id} delay={(i % 6) * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid group cursor-pointer relative rounded-2xl overflow-hidden"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-dark-700/0 group-hover:bg-dark-700/50 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                      <div className="w-12 h-12 mx-auto rounded-full border-2 border-gold/60 flex items-center justify-center mb-2">
                        <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                      <span className="text-white/80 text-xs uppercase tracking-wider">{image.category}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={filtered}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </motion.main>
  )
}