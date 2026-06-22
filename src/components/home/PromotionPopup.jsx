import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import Button from '../ui/Button'

export default function PromotionPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Check if already dismissed in this session
    const dismissed = sessionStorage.getItem('aurum-promo-dismissed')
    if (dismissed) return

    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    sessionStorage.setItem('aurum-promo-dismissed', 'true')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="relative w-full max-w-lg bg-dark-600 rounded-2xl overflow-hidden border border-gold/10 luxury-shadow"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 text-white/60 flex items-center justify-center hover:text-white transition-colors"
              aria-label="Close promotion"
            >
              <FiX size={18} />
            </button>

            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80"
                alt="Seasonal tasting menu at AURUM"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-600 via-transparent" />
              <div className="absolute bottom-4 left-6">
                <span className="inline-block px-3 py-1 bg-gold text-dark-700 text-xs font-bold tracking-wider uppercase rounded-full">
                  Limited Time
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 pt-4 text-center">
              <h3 className="font-display text-2xl font-bold gold-text-gradient mb-2">
                Winter Tasting Experience
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                Indulge in our exclusive 7-course winter tasting menu featuring seasonal truffles,
                wild game, and artisan desserts. Paired with wines selected by our sommelier.
              </p>
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="text-white/30 text-lg line-through">$350</span>
                <span className="font-display text-3xl font-bold text-gold">$250</span>
                <span className="text-white/40 text-sm">per person</span>
              </div>
              <Button variant="primary" size="lg" to="/reservations" onClick={handleClose} className="w-full">
                Reserve Your Experience
              </Button>
              <button
                onClick={handleClose}
                className="mt-3 text-white/30 text-xs hover:text-white/50 transition-colors"
              >
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}