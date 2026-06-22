import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import AnimatedSection from '../ui/AnimatedSection'
import { FiAward, FiHeart, FiStar, FiUsers } from 'react-icons/fi'

const experiences = [
  {
    icon: <FiHeart />,
    title: 'Premium Ingredients',
    description: 'We source the finest ingredients from trusted artisan producers worldwide, ensuring every dish reflects uncompromising quality.',
    stat: '100%',
    statLabel: 'Organic & Local',
  },
  {
    icon: <FiAward />,
    title: 'Master Chefs',
    description: 'Our culinary team, led by Chef Antoine Laurent, brings decades of Michelin-starred experience to every plate.',
    stat: '3',
    statLabel: 'Michelin Stars',
  },
  {
    icon: <FiStar />,
    title: 'Elegant Ambiance',
    description: 'Every detail of our space has been curated to create an atmosphere of refined luxury and intimate elegance.',
    stat: '5★',
    statLabel: 'Guest Rating',
  },
  {
    icon: <FiUsers />,
    title: 'Exceptional Service',
    description: 'Our dedicated team anticipates your every need, delivering personalized hospitality that exceeds expectations.',
    stat: '50K+',
    statLabel: 'Happy Guests',
  },
]

export default function Experience() {
  return (
    <section
      className="relative section-padding overflow-hidden"
      aria-label="The AURUM experience"
    >
      {/* Parallax Background */}
      <div className="absolute inset-0 parallax-bg" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=60)'
      }}>
        <div className="absolute inset-0 bg-dark-700/92" />
      </div>

      <div className="container-luxury relative">
        <SectionHeading
          subtitle="Why Choose Us"
          title="The AURUM Experience"
          description="Four pillars that define our commitment to extraordinary dining."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.12}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group glass-card p-8 text-center h-full hover:border-gold/20 transition-colors duration-500"
              >
                {/* Icon */}
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/[0.08] border border-gold/[0.15] flex items-center justify-center text-gold text-2xl mb-6 group-hover:bg-gold/[0.12] group-hover:scale-110 transition-all duration-500">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-semibold text-cream mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-white/40 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Stat */}
                <div className="pt-4 border-t border-white/[0.05]">
                  <div className="font-display text-2xl font-bold gold-text-gradient">
                    {item.stat}
                  </div>
                  <div className="text-white/30 text-xs uppercase tracking-wider mt-1">
                    {item.statLabel}
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}