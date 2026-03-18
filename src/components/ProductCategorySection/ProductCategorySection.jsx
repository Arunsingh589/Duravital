import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiArrowRightLine } from 'react-icons/ri';
import { ProductCard } from '../ui/Card/Card';
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
 fadeUp,
} from '../../animations/variants';

const products = [
  {
    id: 1,
    image: '/blast2.webp',
    title: 'Blastmode Pre-Workout',
    description: 'High-performance pre-workout with 299mg caffeine, beta-alanine, citrulline & creatine for explosive energy.',
    price: '799',
    badge: 'Best Seller',
  },
  {
    id: 4,
    image: '/blast20.webp',
    title: 'Blastmode 2.0',
    description: 'Next-generation formula with 60 servings. Improved taste, faster absorption, enhanced muscle endurance.',
    price: '899',
    badge: 'New Release',
  },
//   {
//     id: 6,
//     image: '/blast202.webp',
//     title: 'Blastmode 2.0 Elite',
//     description: 'Top-tier 2.0 formula for elite athletes. Maximum potency with premium ingredients and superior performance.',
//     price: '899',
//     badge: 'Premium',
//   },
];

const ProductCategorySection = () => {
  return (
    <section className="py-24 lg:py-32 bg-brand-section-bg relative overflow-hidden">
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-heading text-[18rem] text-black/[0.025] leading-none whitespace-nowrap">
          SUPPLEMENTS
        </span>
      </div>

      <div className="container-max section-padding relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <div>
            <motion.div variants={staggerItem} className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-brand-red" />
              <span className="font-display text-xs tracking-[0.3em] text-brand-muted uppercase">
                Our Products
              </span>
            </motion.div>
            <motion.h2
              variants={staggerItem}
              className="font-heading text-section leading-none text-brand-text max-w-2xl"
            >
              BLASTMODE{' '}
              <span className="text-brand-red">POWER</span>
            </motion.h2>
          </div>
          <motion.div variants={staggerItem}>
            <Link to="/products">
              <motion.span
                className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-widest text-brand-text hover:text-brand-red transition-colors duration-300 group"
                whileHover={{ x: 4 }}
              >
                View All Products
                <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Product Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={staggerItem}>
              <ProductCard
                image={product.image}
                title={product.title}
                description={product.description}
                price={product.price}
                badge={product.badge}
                onAction={() => {}}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Certifications bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 pt-8 border-t border-black/10 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'NSF Certified', icon: '✓' },
            { label: 'GMP Facility', icon: '✓' },
            { label: '3rd Party Tested', icon: '✓' },
            { label: 'No Proprietary Blends', icon: '✓' },
          ].map((cert, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-6 h-6 bg-brand-red flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {cert.icon}
              </div>
              <span className="font-display text-xs tracking-wide uppercase text-brand-muted">
                {cert.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCategorySection;
