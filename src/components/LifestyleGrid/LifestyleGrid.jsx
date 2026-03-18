import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '../../animations/variants';

import sprintImg from '../../assets/images/lifestyle-sprint.png';
import liftImg from '../../assets/images/lifestyle-lift.png';
import athleteImg from '../../assets/images/lifestyle-athlete.png';
import heroProductImg from '../../assets/images/hero-product.png';

const images = [
  { id: 1, src: sprintImg, label: 'Speed', tag: 'Performance', aspect: 'col-span-2' },
  { id: 2, src: liftImg, label: 'Raw Power', tag: 'Strength Training' },
  { id: 3, src: athleteImg, label: 'Drive', tag: 'Elite Athletes' },
  { id: 4, src: heroProductImg, label: 'Formula', tag: 'Supplementation', isProduct: true },
];

const LifestyleGrid = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-24 lg:py-32 bg-brand-text relative overflow-hidden">
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
        >
          <div>
            <motion.div variants={staggerItem} className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-brand-red" />
              <span className="font-display text-xs tracking-[0.3em] text-white/40 uppercase">
                Community
              </span>
            </motion.div>
            <motion.h2
              variants={staggerItem}
              className="font-heading text-section leading-none text-white"
            >
              LIVE THE{' '}
              <span className="text-brand-red">DURAVITAL</span>
              <br />
              LIFESTYLE
            </motion.h2>
          </div>
          <motion.p variants={staggerItem} className="text-white/40 font-body text-sm max-w-xs">
            Join thousands of athletes who have elevated their performance with Duravital.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4"
        >
          {images.map((img) => (
            <motion.div
              key={img.id}
              variants={staggerItem}
              className={`relative overflow-hidden group cursor-pointer ${
                img.id === 1 ? 'lg:col-span-2 row-span-1' : ''
              } ${selected === img.id ? 'ring-2 ring-brand-red ring-offset-2 ring-offset-brand-text' : ''}`}
              onClick={() => setSelected(selected === img.id ? null : img.id)}
              style={{ aspectRatio: img.id === 1 ? '16/9' : '4/3' }}
            >
              {/* Image */}
              <motion.img
                src={img.src}
                alt={img.label}
                className={`w-full h-full ${img.isProduct ? 'object-contain bg-brand-footer p-8' : 'object-cover object-center'}`}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/60 transition-all duration-500" />

              {/* Red side indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-brand-red scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />

              {/* Text content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400">
                <span className="font-display text-[10px] tracking-[0.3em] uppercase text-brand-red mb-1">
                  {img.tag}
                </span>
                <span className="font-heading text-white text-2xl leading-tight">
                  {img.label}
                </span>
              </div>

              {/* Selected indicator */}
              {selected === img.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute top-3 right-3 w-6 h-6 bg-brand-red flex items-center justify-center"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                    <path d="M1 5l3 3 5-7" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LifestyleGrid;
