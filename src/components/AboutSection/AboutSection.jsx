import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiArrowRightLine } from 'react-icons/ri';
import Button from '../ui/Button/Button';
import athleteImg from '../../assets/images/lifestyle-athlete.png';
import {
  fadeUp,
  slideLeft,
  slideRight,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from '../../animations/variants';

const pillars = [
  { icon: '⚡', label: 'Energy', desc: 'Sustained energy without the crash' },
  { icon: '💪', label: 'Strength', desc: 'Maximum muscle power output' },
  { icon: '🧠', label: 'Focus', desc: 'Laser-sharp mental clarity' },
  { icon: '🔁', label: 'Recovery', desc: 'Accelerated muscle repair' },
];

const AboutSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section ref={ref} className="relative py-24 lg:py-32 bg-brand-off-white overflow-hidden">
      {/* Large background number */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 font-heading text-[20rem] leading-none select-none text-black/[0.02] pointer-events-none">
        02
      </div>

      <div className="container-max section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* LEFT: Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col gap-6"
        >
          <motion.div variants={staggerItem} className="flex items-center gap-3">
            <div className="w-8 h-px bg-brand-red" />
            <span className="font-display text-xs tracking-[0.3em] text-brand-muted uppercase">
              Our Story
            </span>
          </motion.div>

          <motion.div variants={staggerItem} className="overflow-hidden">
            <h2 className="font-heading text-section leading-none text-brand-text">
              Introducing{' '}
              <span className="text-brand-red">Blastmode</span>
            </h2>
          </motion.div>

          <motion.p variants={staggerItem} className="text-brand-muted font-body leading-relaxed">
            Blastmode is Duravital's flagship high-intensity pre-workout supplement, engineered 
            for athletes who demand maximum performance. With 299mg of caffeine, beta-alanine, citrulline, 
            and creatine, it's designed to push you beyond your limits.
          </motion.p>

          <motion.p variants={staggerItem} className="text-brand-muted font-body leading-relaxed">
            Whether you're crushing a HIIT session, lifting heavy, or running sprints, Blastmode 
            delivers the explosive energy, focus, and endurance you need. GMP certified, ISO certified, 
            banned substance free, and FSSAI approved.
          </motion.p>

          {/* Pillars grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-2 gap-4 py-4"
          >
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex items-start gap-3 p-4 bg-brand-section-bg group hover:bg-white transition-colors duration-300"
              >
                <span className="text-2xl">{p.icon}</span>
                <div>
                  <div className="font-oswald font-semibold text-sm uppercase tracking-wide text-brand-text group-hover:text-brand-red transition-colors">
                    {p.label}
                  </div>
                  <div className="text-brand-muted text-xs font-body mt-0.5">{p.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={staggerItem}>
            <Link to="/science">
              <Button
                variant="dark"
                size="md"
                icon={<RiArrowRightLine size={16} />}
              >
                Learn More
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT: Image with parallax */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative"
        >
          {/* Red accent bar */}
          <div className="absolute -left-4 top-8 bottom-8 w-1 bg-brand-red z-10" />

          <motion.div style={{ y: imgY }} className="relative overflow-hidden">
            <img
              src={athleteImg}
              alt="Duravital Athlete"
              className="w-full h-[600px] object-cover object-center"
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-text/60 via-transparent to-transparent" />
            {/* Caption */}
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-display text-[10px] tracking-[0.3em] text-white/60 uppercase block mb-1">
                Train Different
              </span>
              <span className="font-heading text-white text-2xl leading-tight">
                Engineered for Champions
              </span>
            </div>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-6 top-12 bg-white p-6 shadow-card-hover"
            >
              <div className="font-heading text-4xl text-brand-red">299mg</div>
              <div className="font-display text-[10px] tracking-widest uppercase text-brand-muted mt-1">
                Caffeine Per Scoop
              </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
