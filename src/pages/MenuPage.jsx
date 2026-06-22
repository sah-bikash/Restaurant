import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import AnimatedSection from '../components/ui/AnimatedSection'
import { menuItems, menuCategories } from '../data/menuData'
import { FiSearch } from 'react-icons/fi'

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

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
            subtitle="Culinary Excellence"
            title="Our Menu"
            description="Each dish is thoughtfully crafted using the finest seasonal ingredients, presented with artistry."
          />

          {/* Search */}
          <div className="max-w-md mx-auto mb-10">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="text"
                placeholder="Search our menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input pl-12"
                aria-label="Search menu"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {menuCategories.map((cat) => (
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
        </div>
      </section>

      {/* Menu Grid */}
      <section className="section-padding pt-0 bg-dark-700">
        <div className="container-luxury">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-white/30 text-lg">No dishes match your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item, i) => (
                <AnimatedSection key={item.id} delay={(i % 8) * 0.06}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="group glass-card-gold overflow-hidden h-full flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-700/80 via-transparent to-transparent" />

                      {item.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 bg-gold/90 text-dark-700 text-[10px] font-bold tracking-wider uppercase rounded-full">
                          {item.badge}
                        </span>
                      )}

                      <span className="absolute bottom-3 right-3 px-3 py-1.5 bg-dark-700/80 backdrop-blur-sm text-gold font-display text-lg font-bold rounded-lg border border-gold/10">
                        ${item.price}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-gold/50 text-[10px] uppercase tracking-wider mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-cream mb-2 group-hover:text-gold transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-white/35 text-sm leading-relaxed flex-1 line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </motion.main>
  )
}