import { useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../../components/HeroSection/HeroSection';
import AboutSection from '../../components/AboutSection/AboutSection';
import ProductCategorySection from '../../components/ProductCategorySection/ProductCategorySection';
import LifestyleGrid from '../../components/LifestyleGrid/LifestyleGrid';
import FeaturedProductSlider from '../../components/FeaturedProductSlider/FeaturedProductSlider';
import ContactSection from '../../components/ContactSection/ContactSection';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <AboutSection />
      <ProductCategorySection />
      <FeaturedProductSlider />
      <LifestyleGrid />
      <ContactSection />
    </motion.div>
  );
};

export default Home;
