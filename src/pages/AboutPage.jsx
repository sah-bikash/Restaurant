import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import AnimatedSection from '../components/ui/AnimatedSection'
import Button from '../components/ui/Button'
import { FiAward } from 'react-icons/fi'

const awards = [
  { year: '2024', title: 'Three Michelin Stars', org: 'Michelin Guide' },
  { year: '2023', title: 'Best Fine Dining', org: 'James Beard Foundation' },
  { year: '2023', title: 'Grand Award', org: 'Wine Spectator' },
  { year: '2022', title: 'Five-Star Rating', org: 'Forbes Travel Guide' },
  { year: '2022', title: 'Restaurant of the Year', org: 'World Luxury Awards' },
  { year: '2021', title: "World's 50 Best", org: 'S. Pellegrino' },
]

const team = [
  {
    name: 'Chef Antoine Laurent',
    role: 'Executive Chef & Founder',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80',
    bio: 'Trained at Le Cordon Bleu, Chef Laurent brings 25 years of culinary mastery.',
  },
  {
    name: 'Sofia Marchetti',
    role: 'Pastry Chef',
    image: 'https://images.unsplash.com/photo-1595257841889-eca2678454e2?w=400&q=80',
    bio: 'Award-winning pastry artist known for her innovative dessert creations.',
  },
  {
    name: 'Hiroshi Tanaka',
    role: 'Sous Chef',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'Bringing Japanese precision and French technique to every dish.',
  },
  {
    name: 'Élise Beaumont',
    role: 'Head Sommelier',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    bio: 'Master Sommelier with expertise in rare and vintage wine selections.',
  },
]

export default function AboutPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24"
    >
      {/* Page Header */}
      <section className="section-padding bg-dark-700">
        <div className="container-luxury">
          <SectionHeading
            subtitle="Our Story"
            title="About AURUM"
            description="A legacy built on passion, precision, and the pursuit of culinary perfection."
          />
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding bg-dark-800">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&q=80"
                  alt="AURUM restaurant history"
                  className="rounded-2xl luxury-shadow w-full aspect-[4/5] object-cover"
                  loading="lazy"
                />
                <div className="absolute -bottom-4 -right-4 px-6 py-4 bg-dark-600 border border-gold/20 rounded-xl gold-glow hidden md:block">
                  <span className="font-display text-3xl font-bold gold-text-gradient">Est. 2010</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <span className="font-accent text-gold text-lg italic">Our Heritage</span>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-cream mt-3 mb-6">
                Born from a Vision of <span className="gold-text-gradient">Extraordinary</span>
              </h3>
              <div className="space-y-4 text-white/50 leading-relaxed">
                <p>
                  In the heart of New York City, AURUM began as a dream — Chef Antoine Laurent's
                  unwavering vision to create a restaurant that would redefine the fine dining experience.
                  Drawing on his heritage of French culinary tradition and a deep passion for innovation,
                  he set out to build something timeless.
                </p>
                <p>
                  The name "AURUM," Latin for gold, was chosen deliberately. Gold represents the pinnacle —
                  the standard by which all else is measured. From the selection of each ingredient to the
                  final presentation, everything at AURUM is held to this golden standard.
                </p>
                <p>
                  Today, AURUM stands as a beacon of culinary excellence, recognized internationally
                  with three Michelin stars and countless accolades. But our greatest achievement remains
                  the joy we bring to every guest who shares our table.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Chef Introduction */}
      <section className="section-padding bg-dark-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.04)_0%,transparent_50%)]" />
        <div className="container-luxury relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left" className="order-2 lg:order-1">
              <span className="font-accent text-gold text-lg italic">The Visionary</span>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-cream mt-3 mb-6">
                Chef <span className="gold-text-gradient">Antoine Laurent</span>
              </h3>
              <div className="space-y-4 text-white/50 leading-relaxed">
                <p>
                  With over 25 years in the world's most prestigious kitchens — from Paris to Tokyo,
                  from Copenhagen to New York — Chef Laurent has earned his place among the culinary
                  elite. His philosophy is simple yet profound: respect the ingredient, honor the tradition,
                  dare to innovate.
                </p>
                <p>
                  A graduate of Le Cordon Bleu and mentored by three-star legends, Chef Laurent's approach
                  fuses classical French technique with global influences. Each dish on the AURUM menu
                  is a reflection of his journeys, his memories, and his relentless pursuit of perfection.
                </p>
                <p className="italic text-gold/60 font-accent text-lg">
                  "Cooking is not just a craft — it is a language. Through food, we tell stories that
                  words cannot express."
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80"
                alt="Chef Antoine Laurent"
                className="rounded-2xl luxury-shadow w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 parallax-bg" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=60)',
        }}>
          <div className="absolute inset-0 bg-dark-700/90" />
        </div>
        <div className="container-luxury relative text-center px-4">
          <AnimatedSection>
            <span className="font-accent text-gold text-lg italic mb-4 block">Our Philosophy</span>
            <h3 className="font-display text-3xl md:text-5xl font-bold text-cream mb-8 max-w-3xl mx-auto leading-tight">
              Every Dish Is a <span className="gold-text-gradient">Story Told Through Flavor</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { title: 'Source', desc: 'We partner with sustainable farms, artisan producers, and trusted fisheries to ensure every ingredient meets our exacting standards.' },
                { title: 'Create', desc: 'In our kitchen, technique meets imagination. Every plate is composed with the precision of fine art and the soul of a home-cooked meal.' },
                { title: 'Serve', desc: 'From the first greeting to the final farewell, our service is intuitive, gracious, and genuinely warm — making every guest feel like family.' },
              ].map((pillar) => (
                <div key={pillar.title} className="glass-card p-8">
                  <h4 className="font-display text-xl font-semibold gold-text-gradient mb-3">{pillar.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-dark-800">
        <div className="container-luxury">
          <SectionHeading
            subtitle="Recognition"
            title="Awards & Accolades"
            description="Our commitment to excellence has been recognized by the world's most prestigious institutions."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {awards.map((award, i) => (
              <AnimatedSection key={award.title + award.year} delay={i * 0.08}>
                <div className="glass-card-gold p-6 flex items-start gap-4 hover:border-gold/20 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-gold/[0.08] flex items-center justify-center text-gold shrink-0">
                    <FiAward size={20} />
                  </div>
                  <div>
                    <span className="text-gold/60 text-xs tracking-wider">{award.year}</span>
                    <h4 className="font-display text-cream text-sm font-semibold mt-0.5">{award.title}</h4>
                    <p className="text-white/30 text-xs mt-0.5">{award.org}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-dark-700">
        <div className="container-luxury">
          <SectionHeading
            subtitle="Our Artisans"
            title="Meet the Team"
            description="The talented individuals who bring the AURUM vision to life every day."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group glass-card overflow-hidden"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h4 className="font-display text-cream font-semibold">{member.name}</h4>
                    <p className="text-gold/60 text-xs uppercase tracking-wider mt-1">{member.role}</p>
                    <p className="text-white/35 text-sm mt-3 leading-relaxed">{member.bio}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-dark-800 text-center">
        <div className="container-luxury">
          <AnimatedSection>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
              Ready to Experience <span className="gold-text-gradient">AURUM</span>?
            </h3>
            <p className="text-white/40 max-w-lg mx-auto mb-8">
              Join us for an unforgettable evening of exceptional cuisine and warm hospitality.
            </p>
            <Button variant="primary" size="lg" to="/reservations">
              Reserve Your Table
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </motion.main>
  )
}