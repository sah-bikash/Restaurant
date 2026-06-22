import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa'
import { FiArrowRight, FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi'

const socialLinks = [
  { icon: <FaFacebookF />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
  { icon: <FaTiktok />, href: 'https://tiktok.com', label: 'TikTok' },
  { icon: <FaYoutube />, href: 'https://youtube.com', label: 'YouTube' },
]

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Reservations', path: '/reservations' },
  { name: 'Contact', path: '/contact' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  return (
    <footer className="relative bg-dark-800 border-t border-white/[0.04]" role="contentinfo">
      {/* Top Decorative Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container-luxury section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-gold rounded-lg flex items-center justify-center">
                  <span className="font-display text-gold text-xl font-bold">A</span>
                </div>
                <div>
                  <h3 className="font-display text-xl tracking-[0.3em] text-gold font-semibold leading-none">
                    AURUM
                  </h3>
                  <span className="font-accent text-[10px] tracking-[0.2em] text-white/40 uppercase">
                    Fine Dining
                  </span>
                </div>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              An extraordinary culinary journey where every dish tells a story and every moment becomes a cherished memory.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 hover:bg-gold/[0.06] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm tracking-[0.15em] uppercase text-gold mb-6">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-white/40 text-sm hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 group-hover:w-3 h-px bg-gold transition-all duration-300" />
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-sm tracking-[0.15em] uppercase text-gold mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/40 text-sm hover:text-gold/70 transition-colors"
              >
                <FiMapPin className="mt-0.5 shrink-0 text-gold/60" />
                <span>124 Golden Avenue<br />New York, NY 10001</span>
              </a>
              <a
                href="tel:+15554876200"
                className="flex items-center gap-3 text-white/40 text-sm hover:text-gold/70 transition-colors"
              >
                <FiPhone className="shrink-0 text-gold/60" />
                <span>+1 (555) AURUM-00</span>
              </a>
              <a
                href="mailto:hello@aurum-restaurant.com"
                className="flex items-center gap-3 text-white/40 text-sm hover:text-gold/70 transition-colors"
              >
                <FiMail className="shrink-0 text-gold/60" />
                <span>hello@aurum-restaurant.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/40 text-sm">
                <FiClock className="mt-0.5 shrink-0 text-gold/60" />
                <div>
                  <p>Tue – Sat: 5:00 PM – 11:00 PM</p>
                  <p>Sunday: 11:00 AM – 10:00 PM</p>
                  <p>Monday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-sm tracking-[0.15em] uppercase text-gold mb-6">
              Newsletter
            </h4>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Subscribe for exclusive dining events, seasonal menus, and special offers.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 pr-12 text-cream text-sm placeholder:text-white/25 focus:outline-none focus:border-gold/40 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gold/20 text-gold flex items-center justify-center hover:bg-gold/30 transition-colors"
                aria-label="Subscribe"
              >
                <FiArrowRight size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="text-gold/80 text-xs mt-2 animate-fade-in">
                ✓ Welcome to the AURUM family!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/25 text-xs tracking-wide">
              © {new Date().getFullYear()} AURUM Fine Dining. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-white/25 text-xs">
              <a href="#" className="hover:text-gold/50 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold/50 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gold/50 transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}