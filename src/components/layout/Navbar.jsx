import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Reservations', path: '/reservations' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location])

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dark-700/90 backdrop-blur-xl border-b border-white/[0.05] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-luxury flex items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="relative z-10 group" aria-label="AURUM Home">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-gold rounded-lg flex items-center justify-center group-hover:bg-gold/10 transition-colors duration-300">
                <span className="font-display text-gold text-xl font-bold">A</span>
              </div>
              <div>
                <h1 className="font-display text-xl tracking-[0.3em] text-gold font-semibold leading-none">
                  AURUM
                </h1>
                <span className="font-accent text-[10px] tracking-[0.2em] text-white/40 uppercase">
                  Fine Dining
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-300 rounded-lg
                  ${
                    location.pathname === link.path
                      ? 'text-gold'
                      : 'text-white/60 hover:text-gold/80'
                  }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-gold rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/reservations"
            className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-gold via-gold-light to-gold text-dark-700 text-xs tracking-[0.15em] uppercase font-semibold rounded-lg hover:shadow-[0_0_25px_rgba(212,168,67,0.3)] transition-all duration-500 hover:scale-[1.02]"
          >
            Reserve
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden relative z-10 p-2 text-gold"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-dark-600/95 backdrop-blur-xl border-l border-white/[0.05]"
            >
              <div className="flex flex-col h-full pt-24 px-8 pb-8">
                <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Link
                        to={link.path}
                        className={`block py-3.5 px-4 text-sm tracking-[0.15em] uppercase font-medium rounded-xl transition-all duration-300
                          ${
                            location.pathname === link.path
                              ? 'text-gold bg-gold/[0.08]'
                              : 'text-white/60 hover:text-gold hover:bg-white/[0.03]'
                          }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-auto">
                  <div className="h-px bg-white/[0.06] mb-6" />
                  <Link
                    to="/reservations"
                    className="block w-full py-4 text-center bg-gradient-to-r from-gold via-gold-light to-gold text-dark-700 text-sm tracking-[0.15em] uppercase font-semibold rounded-xl"
                  >
                    Reserve a Table
                  </Link>
                  <div className="mt-6 text-center">
                    <a href="tel:+15554876200" className="text-white/40 text-sm hover:text-gold transition-colors">
                      +1 (555) AURUM-00
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}