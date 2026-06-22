import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import AnimatedSection from '../components/ui/AnimatedSection'
import ReservationForm from '../components/forms/ReservationForm'
import { FiClock, FiUsers, FiStar, FiPhone } from 'react-icons/fi'

const info = [
  { icon: <FiClock />, title: 'Hours', desc: 'Tue–Sat 5PM–11PM\nSun 11AM–10PM' },
  { icon: <FiUsers />, title: 'Private Dining', desc: 'Available for groups\nof 10–50 guests' },
  { icon: <FiStar />, title: 'Dress Code', desc: 'Smart casual to\nformal attire' },
  { icon: <FiPhone />, title: 'Call Us', desc: '+1 (555) AURUM-00\nFor immediate assistance' },
]

export default function ReservationPage() {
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
            subtitle="Join Us"
            title="Reserve Your Table"
            description="Secure your place for an unforgettable dining experience at AURUM."
          />
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding pt-0 bg-dark-700">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar Info */}
            <div className="lg:col-span-1 space-y-4">
              {info.map((item) => (
                <AnimatedSection key={item.title} direction="left">
                  <div className="glass-card p-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/[0.08] border border-gold/[0.15] flex items-center justify-center text-gold shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-cream text-sm font-semibold">{item.title}</h4>
                      <p className="text-white/40 text-sm whitespace-pre-line mt-1">{item.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}

              {/* Map Preview */}
              <AnimatedSection direction="left" delay={0.3}>
                <div className="glass-card overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1619524992238!5m2!1sen!2sus"
                    width="100%"
                    height="200"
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

            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatedSection direction="right">
                <ReservationForm />
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  )
}