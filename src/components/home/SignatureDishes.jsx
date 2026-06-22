import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

const dishes = [
  {
    name: 'Wagyu Ribeye A5',
    description: 'Japanese A5 wagyu with truffle pomme purée and roasted bone marrow butter',
    price: 145,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80',
    badge: 'Signature',
  },
  {
    name: 'Butter-Poached Lobster',
    description: 'Maine lobster with saffron risotto and champagne beurre blanc',
    price: 89,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80',
    badge: 'Popular',
  },
  {
    name: 'Truffle Burrata',
    description: 'Creamy burrata with black truffle shavings and aged balsamic reduction',
    price: 28,
    image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=600&q=80',
    badge: "Chef's Pick",
  },
  {
    name: 'Valrhona Chocolate Soufflé',
    description: 'Rich dark chocolate soufflé with vanilla bean crème anglaise',
    price: 24,
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=600&q=80',
    badge: 'Dessert',
  },
]

export default function SignatureDishes() {
  return (
    <section className="section-padding bg-dark-800 relative overflow-hidden" aria-label="Signature dishes">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/[0.02] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/[0.02] rounded-full blur-3xl" />

      <div className="container-luxury relative">
        <SectionHeading
          subtitle="Culinary Masterpieces"
          title="Signature Dishes"
          description="Each dish is a work of art, crafted with the finest ingredients and presented with unmatched elegance."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, index) => (
            <AnimatedSection key={dish.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="group relative glass-card-gold overflow-hidden h-full"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-dark-700/20 to-transparent" />

                  {/* Badge */}
                  {dish.badge && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gold/90 text-dark-700 text-[10px] font-bold tracking-wider uppercase rounded-full">
                        {dish.badge}
                      </span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 bg-dark-700/80 backdrop-blur-sm text-gold font-display text-lg font-bold rounded-lg border border-gold/10">
                      ${dish.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-cream mb-2 group-hover:text-gold transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/20 transition-colors duration-500 pointer-events-none" />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" to="/menu">
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  )
}