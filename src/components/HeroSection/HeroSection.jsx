import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiArrowRightLine, RiFlashlightLine } from 'react-icons/ri';
import Button from '../ui/Button/Button';
import {
  staggerContainer,
  heroTextReveal,
  fadeIn,
  floatAnimation,
  viewportConfig,
} from '../../animations/variants';

const stats = [
  { value: '299mg', label: 'Caffeine' },
  { value: '10K+', label: 'Athletes' },
  { value: '99%', label: 'Satisfaction' },
];

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-hero-gradient flex items-center overflow-hidden pt-20"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large decorative text */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-stroke-white font-heading text-[20rem] leading-none select-none opacity-[0.04]">
          DV
        </div>
        {/* Red geometric accent */}
        <div className="absolute top-0 left-0 w-1 h-full bg-brand-red" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-brand-red via-brand-red/50 to-transparent" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Radial red glow */}
        <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-red opacity-[0.06] blur-[120px]" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="container-max section-padding relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center py-28 lg:py-0"
      >
        {/* LEFT CONTENT */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Label */}
          <motion.div variants={heroTextReveal} className="flex items-center gap-3">
            <RiFlashlightLine className="text-brand-red" size={16} />
            <span className="font-display text-xs tracking-[0.35em] text-white/60 uppercase">
              Introducing Blastmode
            </span>
          </motion.div>

          {/* Main heading */}
          <div className="overflow-hidden">
            <motion.h1
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="font-heading leading-none"
            >
              {['BLASTMODE', 'EXPLOSIVE', 'POWER'].map((word, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.span
                    variants={heroTextReveal}
                    className={`block text-hero ${
                      i === 0
                        ? 'text-white'
                        : i === 1
                        ? 'text-brand-red'
                        : 'text-white'
                    }`}
                    style={{ lineHeight: 1 }}
                  >
                    {word}
                  </motion.span>
                </div>
              ))}
            </motion.h1>
          </div>

          {/* Description */}
          <motion.p
            variants={fadeIn}
            className="text-white/60 font-body text-base leading-relaxed max-w-md"
          >
            High-performance pre-workout with 299mg caffeine, beta-alanine, citrulline & creatine. 
            Push beyond limits and achieve peak performance in every workout.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={fadeIn} className="flex flex-wrap gap-4 pt-2">
            <Link to="/products">
              <Button
                variant="primary"
                size="lg"
                icon={<RiArrowRightLine size={18} />}
              >
                Shop Now
              </Button>
            </Link>
            <Link to="/science">
              <Button variant="ghost" size="lg">
                Learn More
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex gap-8 pt-4 border-t border-white/10 mt-4"
          >
            {stats.map((stat, i) => (
              <motion.div key={i} variants={heroTextReveal} className="flex flex-col">
                <span className="font-heading text-3xl text-white">{stat.value}</span>
                <span className="font-display text-[10px] tracking-[0.25em] text-white/40 uppercase mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT PRODUCT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative flex items-center justify-center"
        >
          {/* Glowing ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-80 h-80 lg:w-[500px] lg:h-[500px] rounded-full border border-brand-red/10 animate-pulse-slow" />
            <div className="absolute w-64 h-64 lg:w-96 lg:h-96 rounded-full border border-brand-red/20" />
            <div className="absolute w-48 h-48 lg:w-72 lg:h-72 rounded-full bg-brand-red/5 blur-xl" />
          </div>

          {/* Product image with float animation */}
          <motion.img
            src="/public/blast20.webp"
            alt="Duravital Performance Formula"
            className="relative z-10 w-72 h-72 lg:w-[480px] lg:h-[480px] object-contain drop-shadow-2xl"
            animate={floatAnimation}
            loading="eager"
          />

          {/* Badge overlays */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute top-8 right-0 lg:right-8 bg-brand-red text-white px-4 py-3 text-center"
          >
            <div className="font-heading text-2xl">60</div>
            <div className="font-display text-[9px] tracking-widest uppercase">Servings</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-16 left-0 lg:left-8 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-3"
          >
            <div className="font-display text-[9px] tracking-widest uppercase text-white/60 mb-1">
              Certified
            </div>
            <div className="font-heading text-white text-lg leading-none">NSF Sport</div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-display text-[10px] tracking-[0.3em] text-white/30 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-brand-red to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
