import { motion } from 'framer-motion'
import Hero from '../components/home/Hero'
import PromotionPopup from '../components/home/PromotionPopup'
import AboutPreview from '../components/home/AboutPreview'
import SignatureDishes from '../components/home/SignatureDishes'
import Experience from '../components/home/Experience'
import Testimonials from '../components/home/Testimonials'
import ReservationCTA from '../components/home/ReservationCTA'

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PromotionPopup />
      <Hero />
      <AboutPreview />
      <SignatureDishes />
      <Experience />
      <Testimonials />
      <ReservationCTA />
    </motion.main>
  )
}