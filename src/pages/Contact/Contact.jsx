import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ContactSection from '../../components/ContactSection/ContactSection';
import { staggerContainer, staggerItem } from '../../animations/variants';
import blastmodeImg from '../../assets/images/hero-product.png';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* LEFT: Content */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={staggerItem} className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-brand-red" />
                <span className="font-display text-xs tracking-[0.35em] text-white/60 uppercase">
                  Let's Connect
                </span>
              </motion.div>
              <motion.h1
                variants={staggerItem}
                className="font-heading text-hero leading-none text-white mb-6"
              >
                WE'RE HERE TO{' '}
                <span className="text-brand-red">HELP</span>
              </motion.h1>
              <motion.p
                variants={staggerItem}
                className="text-white/70 font-body text-lg leading-relaxed max-w-2xl"
              >
                Whether you have questions about our formulas, need guidance on your supplement stack, or want to partner with us — our team is ready to assist.
              </motion.p>
            </motion.div>

            {/* RIGHT: Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="relative flex items-center justify-center"
            >
              {/* Glowing ring background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 lg:w-96 lg:h-96 rounded-full border border-brand-red/10 animate-pulse-slow" />
                <div className="absolute w-56 h-56 lg:w-80 lg:h-80 rounded-full border border-brand-red/20" />
                <div className="absolute w-40 h-40 lg:w-64 lg:h-64 rounded-full bg-brand-red/5 blur-xl" />
              </div>

              {/* Product Image */}
              <motion.img
                src={blastmodeImg}
                alt="Blastmode Pre-Workout"
                className="relative z-10 w-64 h-64 lg:w-80 lg:h-80 object-contain drop-shadow-2xl"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                loading="lazy"
              />

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute top-8 right-0 lg:right-8 bg-brand-red text-white px-4 py-3 text-center"
              >
                <div className="font-heading text-2xl">60</div>
                <div className="font-display text-[9px] tracking-widest uppercase">Servings</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactSection />

      {/* Map/Additional Info (Optional) */}
      <section className="py-24 bg-brand-section-bg">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-4xl lg:text-5xl text-brand-text leading-none mb-6">
              RESPONSE TIME: <span className="text-brand-red">UNDER 24 HOURS</span>
            </h2>
            <p className="text-brand-muted font-body text-lg leading-relaxed">
              Our performance support team is available 24/7. 
              We aim to respond to all inquiries within one business day.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
