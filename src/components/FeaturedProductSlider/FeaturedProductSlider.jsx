import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri';
import Button from '../ui/Button/Button';
import { staggerContainer, staggerItem, viewportConfig } from '../../animations/variants';

const products = [
  {
    id: 1,
    image: '/blast2.webp',
    title: 'Blastmode Pre-Workout',
    tagline: 'Push beyond limits.',
    description: 'High-performance formula with 299mg caffeine, beta-alanine, citrulline & creatine.',
    price: '₹799',
    badge: 'Bestseller',
    accentColor: '#D62828',
  },
  {
    id: 4,
    image: '/blast20.webp',
    title: 'Blastmode 2.0',
    tagline: 'Next generation power.',
    description: 'Enhanced formula with 60 servings. Improved taste, faster absorption, superior results.',
    price: '₹899',
    badge: 'New Release',
    accentColor: '#9E1B1B',
  },
  // {
  //   id: 6,
  //   image: '/blast202.webp',
  //   title: 'Blastmode 2.0 Elite',
  //   tagline: 'Premium performance.',
  //   description: 'Top-tier formula for elite athletes. Maximum potency and superior quality ingredients.',
  //   price: '₹899',
  //   badge: 'Premium',
  //   accentColor: '#D62828',
  // },
];

const FeaturedProductSlider = () => {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? products.length - 1 : a - 1));
  const next = () => setActive((a) => (a === products.length - 1 ? 0 : a + 1));

  const getOffset = (i) => {
    const diff = i - active;
    if (diff === 0) return { scale: 1, x: 0, opacity: 1, zIndex: 10 };
    if (Math.abs(diff) === 1 || (active === 0 && i === products.length - 1) || (active === products.length - 1 && i === 0)) {
      const dir = diff > 0 || (active === products.length - 1 && i === 0) ? 1 : -1;
      return { scale: 0.78, x: dir * 280, opacity: 0.4, zIndex: 5 };
    }
    return { scale: 0.6, x: 0, opacity: 0, zIndex: 0 };
  };

  const current = products[active];

  return (
    <section className="py-24 lg:py-32 bg-brand-off-white overflow-hidden">
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <motion.div variants={staggerItem} className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-brand-red" />
            <span className="font-display text-xs tracking-[0.3em] text-brand-muted uppercase">
              Featured
            </span>
            <div className="w-8 h-px bg-brand-red" />
          </motion.div>
          <motion.h2
            variants={staggerItem}
            className="font-heading text-section text-brand-text leading-none"
          >
            BLASTMODE <span className="text-brand-red">COLLECTION</span>
          </motion.h2>
        </motion.div>

        {/* Slider */}
        <div className="relative h-[480px] flex items-center justify-center">
          {products.map((product, i) => {
            const pos = getOffset(i);
            return (
              <motion.div
                key={product.id}
                animate={{
                  scale: pos.scale,
                  x: pos.x,
                  opacity: pos.opacity,
                  zIndex: pos.zIndex,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute cursor-pointer"
                onClick={() => setActive(i)}
              >
                <div
                  className={`relative bg-white w-64 lg:w-80 shadow-card overflow-hidden ${
                    i === active ? 'ring-2 ring-brand-red' : ''
                  }`}
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />

                  <div className="bg-brand-section-bg h-60 flex items-center justify-center p-8">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <div className="bg-brand-red text-white text-[10px] font-display font-bold px-2 py-0.5 tracking-widest uppercase inline-block mb-2">
                      {product.badge}
                    </div>
                    <h3 className="font-oswald font-semibold text-lg uppercase text-brand-text tracking-wide">
                      {product.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Active product info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mt-8 flex flex-col items-center gap-4"
          >
            <div>
              <h3 className="font-heading text-3xl text-brand-text">{current.title}</h3>
              <p className="text-brand-muted font-body text-sm mt-1 italic">{current.tagline}</p>
            </div>
            <p className="text-brand-muted font-body text-sm max-w-md">{current.description}</p>
            <div className="text-brand-red font-display font-bold text-xl">{current.price}</div>
            <Link to={`/products/${current.id}`}>
              <Button variant="primary" size="md" icon={<RiArrowRightLine />}>
                View Details
              </Button>
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-12 h-12 border border-black/20 flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-white transition-all duration-300 group"
          >
            <RiArrowLeftLine size={18} className="text-brand-text group-hover:text-white transition-colors" />
          </button>
          <div className="flex gap-2">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 ${
                  i === active
                    ? 'w-8 h-1.5 bg-brand-red'
                    : 'w-1.5 h-1.5 rounded-full bg-black/20 hover:bg-brand-red/50'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-12 h-12 border border-black/20 flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-white transition-all duration-300 group"
          >
            <RiArrowRightLine size={18} className="text-brand-text group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductSlider;
