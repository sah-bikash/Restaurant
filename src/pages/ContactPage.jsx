import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import AnimatedSection from '../components/ui/AnimatedSection'
import ContactForm from '../components/forms/ContactForm'
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi'
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa'

const contactDetails = [
  {
    icon: <FiMapPin />,
    title: 'Visit Us',
    lines: ['124 Golden Avenue', 'New York, NY 10001'],
  },
  {
    icon: <FiPhone />,
    title: 'Call Us',
    lines: ['+1 (555) AURUM-00', '+1 (555) 487-6201'],
  },
  {
    icon: <FiMail />,
    title: 'Email Us',
    lines: ['hello@aurum-restaurant.com', 'events@aurum-restaurant.com'],
  },
  {
    icon: <FiClock />,
    title: 'Business Hours',
    lines: ['Tue – Sat: 5:00 PM – 11:00 PM', 'Sunday: 11:00 AM – 10:00 PM', 'Monday: Closed'],
  },
]

const socials = [
  { icon: <FaFacebookF />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
  { icon: <FaTiktok />, href: 'https://tiktok.com', label: 'TikTok' },
  { icon: <FaYoutube />, href: 'https://youtube.com', label: 'YouTube' },
]

export default function ContactPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24"
    >
      {/* Header */}
      <section className="section-padding bg-dark-700">
        <div className="container-luxury">
          <SectionHeading
            subtitle="Get in Touch"
            title="Contact Us"
            description="We'd love to hear from you. Reach out for reservations, events, or any inquiry."
          />
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding pt-0 bg-dark-700">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Info */}
            <div className="space-y-6">
              {contactDetails.map((item, i) => (
                <AnimatedSection key={item.title} delay={i * 0.1} direction="left">
                  <div className="glass-card p-6 flex items-start gap-4 hover:border-gold/15 transition-colors duration-300">
                    <div className="w-10 h-10 rounded-xl bg-gold/[0.08] border border-gold/[0.15] flex items-center justify-center text-gold shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-cream text-sm font-semibold mb-1">{item.title}</h4>
                      {item.lines.map((line, j) => (
                        <p key={j} className="text-white/40 text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}

              {/* Social Media */}
              <AnimatedSection delay={0.4} direction="left">
                <div className="glass-card p-6">
                  <h4 className="font-display text-cream text-sm font-semibold mb-4">Follow Us</h4>
                  <div className="flex items-center gap-3">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 hover:bg-gold/[0.06] transition-all duration-300"
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              {/* Map */}
              <AnimatedSection delay={0.5} direction="left">
                <div className="glass-card overflow-hidden rounded-2xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1619524992238!5m2!1sen!2sus"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AURUM restaurant location"
                    className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  />
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Form */}
            <AnimatedSection direction="right">
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </motion.main>
  )
}