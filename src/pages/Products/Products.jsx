import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiFilterLine, RiSearchLine } from 'react-icons/ri';
import { ProductCard } from '../../components/ui/Card/Card';
import { ProductCardSkeleton } from '../../components/ui/Loader/Loader';
import Button from '../../components/ui/Button/Button';
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
  fadeUp,
} from '../../animations/variants';

const allProducts = [
  {
    id: 1,
    image: '/blast.webp',
    title: 'Blastmode Pre-Workout',
    description: 'High-performance pre-workout with 299mg caffeine, beta-alanine, citrulline & creatine for explosive energy, focus, and endurance.',
    price: '799',
    badge: 'Best Seller',
    category: 'pre-workout',
  },
  {
    id: 2,
    image: '/blast1.webp',
    title: 'Blastmode Pre-Workout V1',
    description: 'Original Blastmode formula designed to boost energy, enhance focus, and maximize endurance during intense training sessions.',
    price: '799',
    badge: 'Classic',
    category: 'pre-workout',
  },
  {
    id: 3,
    image: '/blast2.webp',
    title: 'Blastmode Pre-Workout V1.5',
    description: 'Enhanced first-generation formula with optimized ingredient ratios for sustained performance and reduced tingling.',
    price: '799',
    category: 'pre-workout',
  },
  {
    id: 4,
    image: '/blast20.webp',
    title: 'Blastmode 2.0 Pre-Workout',
    description: 'Next-generation formula with 60 servings per container. Improved taste, faster absorption, and enhanced muscle endurance.',
    price: '899',
    badge: 'New Release',
    category: 'pre-workout',
  },
  {
    id: 5,
    image: '/blast201.webp',
    title: 'Blastmode 2.0 Advanced',
    description: 'Premium 2.0 variant with advanced ingredient blend for maximum strength, focus, and performance output.',
    price: '899',
    category: 'pre-workout',
  },
  {
    id: 6,
    image: '/blast202.webp',
    title: 'Blastmode 2.0 Elite',
    description: 'Top-tier 2.0 formula combining all improvements with premium ingredients for elite athletes and serious performers.',
    price: '899',
    badge: 'Premium',
    category: 'pre-workout',
  },
];

const categories = ['All', 'Pre-Workout'];

const Products = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulate API call
    setTimeout(() => {
      setProducts(allProducts);
      setLoading(false);
    }, 800);
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory.toLowerCase().replace('-', '');
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <section className="relative py-32 lg:py-40 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute top-0 left-0 w-1 h-full bg-brand-red" />
        
        <div className="container-max section-padding relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={staggerItem} className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-brand-red" />
              <span className="font-display text-xs tracking-[0.35em] text-white/60 uppercase">
                Premium Formulas
              </span>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="font-heading text-hero leading-none text-white mb-6"
            >
              FUEL YOUR{' '}
              <span className="text-brand-red">PERFORMANCE</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="text-white/70 font-body text-lg leading-relaxed max-w-2xl"
            >
              Science-backed supplements designed to elevate every aspect of your training, recovery, and daily vitality.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-20 z-40 bg-brand-off-white/95 backdrop-blur-md border-b border-black/5 shadow-sm">
        <div className="container-max section-padding py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-xs font-display font-semibold uppercase tracking-widest transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-brand-red text-white shadow-red'
                      : 'bg-white text-brand-text hover:bg-brand-section-bg'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-auto">
              <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 bg-white border border-black/10 text-brand-text font-body text-sm outline-none focus:border-brand-red transition-colors w-full lg:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 bg-brand-off-white">
        <div className="container-max section-padding">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-brand-muted font-body text-lg">No products found matching your criteria.</p>
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProducts.map((product) => (
                <motion.div key={product.id} variants={staggerItem}>
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-text relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="container-max section-padding relative z-10 text-center">
          <h2 className="font-heading text-6xl lg:text-7xl text-white leading-none mb-6">
            NOT SURE WHERE TO <span className="text-brand-red">START?</span>
          </h2>
          <p className="text-white/60 font-body text-lg mb-8 max-w-xl mx-auto">
            Take our quick assessment to find the perfect supplement stack for your goals.
          </p>
          <Link to="/contact">
            <Button variant="primary" size="lg">
              Get Personalized Recommendations
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Products;
