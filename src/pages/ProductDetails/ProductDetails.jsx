import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
  RiArrowLeftLine,
  RiCheckLine,
  RiStarFill,
  RiShieldCheckLine,
  RiTruckLine,
  RiRefreshLine,
} from 'react-icons/ri';
import Button from '../../components/ui/Button/Button';
import { PageLoader } from '../../components/ui/Loader/Loader';
import useStore from '../../context/store';
import { fadeUp, staggerContainer, staggerItem, viewportConfig } from '../../animations/variants';

const mockProducts = {
  1: {
    id: 1,
    image: '/blast.webp',
    title: 'Blastmode Pre-Workout',
    price: '799',
    rating: 4.9,
    reviews: 2340,
    description: 'Blastmode Pre-Workout by Duravital is a high-performance supplement designed to boost energy, enhance focus, and maximize endurance. Powered by 299mg caffeine, beta-alanine, citrulline, and creatine, it helps you push harder, train longer, and achieve peak performance in every workout.',
    benefits: [
      'Explosive energy boost with 299mg caffeine',
      'Enhanced mental clarity and focus',
      'Improved muscle endurance with Beta-Alanine (4000mg)',
      'Increased strength with Creatine HCL (1000mg)',
      'Reduced fatigue during intense workouts',
      'GMP & ISO Certified, Banned Substance Free',
    ],
    ingredients: 'Caffeine (299mg), Beta-Alanine (4000mg), L-Citrulline (3000mg), Creatine HCL (1000mg), Taurine (500mg), L-Carnitine (100mg), Bioperine (50mg), Vitamin C (50mg), Vitamin B6 (2mg), Folic Acid (100mcg)',
    servingSize: '1 scoop (10g)',
    servingsPerContainer: 30,
  },
  2: {
    id: 2,
    image: '/blast1.webp',
    title: 'Blastmode Pre-Workout V1',
    price: '799',
    rating: 4.8,
    reviews: 1845,
    description: 'The original Blastmode formula - engineered to deliver explosive energy, focus, and endurance. Perfect for athletes looking for that perfect balance of power and performance.',
    benefits: [
      'High-intensity pre-workout energy',
      'Enhanced focus and mental clarity',
      'Improved muscle endurance',
      'Supports strength and performance',
      'Helps reduce fatigue during workouts',
      'Banned Substance Free & FSSAI Approved',
    ],
    ingredients: 'Caffeine (299mg), Beta-Alanine (4000mg), L-Citrulline (3000mg), Creatine HCL (1000mg), Taurine (500mg), L-Carnitine (100mg), Bioperine (50mg), Vitamin C (50mg), Vitamin B6 (2mg), Folic Acid (100mcg)',
    servingSize: '1 scoop (10g)',
    servingsPerContainer: 30,
  },
  3: {
    id: 3,
    image: '/blast2.webp',
    title: 'Blastmode Pre-Workout V1.5',
    price: '799',
    rating: 4.7,
    reviews: 1621,
    description: 'Enhanced first-generation formula with optimized ingredient ratios for sustained performance, reduced tingling, and improved taste profile.',
    benefits: [
      'Optimized caffeine delivery system',
      'Reduced Beta-Alanine tingles with same effectiveness',
      'Improved taste and mixability',
      'Enhanced muscle endurance support',
      'Better absorption and faster results',
      'GMP Certified & GMO Free',
    ],
    ingredients: 'Caffeine (299mg), Beta-Alanine (4000mg), L-Citrulline (3000mg), Creatine HCL (1000mg), Taurine (500mg), L-Carnitine (100mg), Bioperine (50mg), Vitamin C (50mg), Vitamin B6 (2mg), Folic Acid (100mcg)',
    servingSize: '1 scoop (10g)',
    servingsPerContainer: 30,
  },
  4: {
    id: 4,
    image: '/blast20.webp',
    title: 'Blastmode 2.0 Pre-Workout',
    price: '899',
    rating: 4.9,
    reviews: 1920,
    description: 'Next-generation Blastmode formula with 60 servings per container. Improved taste, faster absorption, and enhanced muscle endurance support for serious athletes.',
    benefits: [
      'Double the servings (60 vs 30)',
      'Improved taste and flavor profile',
      'Faster absorption rate',
      'Enhanced muscle endurance',
      'Better value per serving',
      'ISO Certified & Banned Substance Free',
    ],
    ingredients: 'Caffeine (299mg), Beta-Alanine (4000mg), L-Citrulline (3000mg), Creatine HCL (1000mg), Taurine (500mg), L-Carnitine (100mg), Bioperine (50mg), Vitamin C (50mg), Vitamin B6 (2mg), Folic Acid (100mcg)',
    servingSize: '1 scoop (10g)',
    servingsPerContainer: 60,
  },
  5: {
    id: 5,
    image: '/blast201.webp',
    title: 'Blastmode 2.0 Advanced',
    price: '899',
    rating: 4.9,
    reviews: 1564,
    description: 'Premium 2.0 variant with advanced ingredient blend for maximum strength, focus, and performance output. Designed for elite athletes.',
    benefits: [
      'Advanced ingredient optimization',
      'Maximum strength support',
      'Enhanced mental clarity and focus',
      'Peak performance delivery system',
      'Superior endurance support',
      'FSSAI Approved & Made in India',
    ],
    ingredients: 'Caffeine (299mg), Beta-Alanine (4000mg), L-Citrulline (3000mg), Creatine HCL (1000mg), Taurine (500mg), L-Carnitine (100mg), Bioperine (50mg), Vitamin C (50mg), Vitamin B6 (2mg), Folic Acid (100mcg)',
    servingSize: '1 scoop (10g)',
    servingsPerContainer: 60,
  },
  6: {
    id: 6,
    image: '/blast202.webp',
    title: 'Blastmode 2.0 Elite',
    price: '899',
    rating: 5.0,
    reviews: 1203,
    description: 'Top-tier 2.0 formula combining all improvements with premium ingredients for elite athletes and serious performers. Maximum potency.',
    benefits: [
      'Elite-grade formula with premium ingredients',
      'Explosive power and endurance',
      'Maximum mental focus and clarity',
      'Superior muscle pump and performance',
      'Longest-lasting energy delivery',
      'Premium taste and mixability',
    ],
    ingredients: 'Caffeine (299mg), Beta-Alanine (4000mg), L-Citrulline (3000mg), Creatine HCL (1000mg), Taurine (500mg), L-Carnitine (100mg), Bioperine (50mg), Vitamin C (50mg), Vitamin B6 (2mg), Folic Acid (100mcg)',
    servingSize: '1 scoop (10g)',
    servingsPerContainer: 60,
  },
};

const features = [
  { icon: <RiShieldCheckLine size={24} />, text: 'GMP & ISO Certified' },
  { icon: <RiTruckLine size={24} />, text: 'Fast Shipping' },
  { icon: <RiRefreshLine size={24} />, text: 'Quality Guaranteed' },
];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const addToCart = useStore((s) => s.addToCart);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => {
      const p = mockProducts[id];
      if (p) {
        setProduct(p);
      }
      setLoading(false);
    }, 600);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({ ...product, quantity });
    toast.success(`Added ${quantity}x ${product.title} to cart!`);
  };

  if (loading) return <PageLoader />;
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-off-white">
        <div className="text-center">
          <h2 className="font-heading text-4xl text-brand-text mb-4">Product Not Found</h2>
          <Link to="/products">
            <Button variant="primary">Browse All Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-off-white pt-20">
      {/* Back Button */}
      <div className="container-max section-padding pt-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-brand-muted hover:text-brand-red transition-colors font-display text-sm uppercase tracking-widest"
        >
          <RiArrowLeftLine size={18} />
          Back
        </button>
      </div>

      {/* Product Section */}
      <section className="py-12 lg:py-20">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative bg-brand-section-bg p-12 lg:p-16"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-red" />
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-auto object-contain"
              />
            </motion.div>

            {/* Details */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.div variants={staggerItem}>
                <div className="flex items-center gap-2 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <RiStarFill
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'text-brand-red' : 'text-gray-300'}
                    />
                  ))}
                  <span className="text-brand-muted text-sm font-body ml-1">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                <h1 className="font-heading text-5xl lg:text-6xl text-brand-text leading-none">
                  {product.title}
                </h1>
              </motion.div>

              <motion.p variants={staggerItem} className="text-brand-muted font-body leading-relaxed text-base">
                {product.description}
              </motion.p>

              <motion.div variants={staggerItem} className="flex items-baseline gap-3">
                <span className="font-heading text-5xl text-brand-red">${product.price}</span>
                <span className="text-brand-muted font-body text-sm">per bottle</span>
              </motion.div>

              {/* Quantity & Add to Cart */}
              <motion.div variants={staggerItem} className="flex items-center gap-4 pt-4">
                <div className="flex items-center border border-black/10">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-5 py-3 hover:bg-brand-section-bg transition-colors font-heading text-xl"
                  >
                    -
                  </button>
                  <span className="px-6 py-3 font-display font-bold text-brand-text">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-5 py-3 hover:bg-brand-section-bg transition-colors font-heading text-xl"
                  >
                    +
                  </button>
                </div>
                <Button variant="primary" size="lg" onClick={handleAddToCart} className="flex-1">
                  Add to Cart
                </Button>
              </motion.div>

              {/* Features */}
              <motion.div variants={staggerItem} className="grid grid-cols-3 gap-4 pt-6 border-t border-black/10">
                {features.map((f, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-2">
                    <div className="text-brand-red">{f.icon}</div>
                    <span className="text-brand-muted text-xs font-display tracking-wide">{f.text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Tabs Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.6 }}
            className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Benefits */}
            <div className="bg-white p-8 lg:p-10 border-l-4 border-brand-red">
              <h3 className="font-heading text-2xl text-brand-text mb-6 uppercase">Key Benefits</h3>
              <ul className="space-y-3">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <RiCheckLine className="text-brand-red flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-brand-muted font-body">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supplement Facts */}
            <div className="bg-white p-8 lg:p-10">
              <h3 className="font-heading text-2xl text-brand-text mb-6 uppercase">Supplement Facts</h3>
              <div className="space-y-4 text-brand-muted font-body">
                <div>
                  <span className="font-display text-xs uppercase tracking-wide text-brand-text">Serving Size:</span>
                  <p>{product.servingSize}</p>
                </div>
                <div>
                  <span className="font-display text-xs uppercase tracking-wide text-brand-text">Servings Per Container:</span>
                  <p>{product.servingsPerContainer}</p>
                </div>
                <div>
                  <span className="font-display text-xs uppercase tracking-wide text-brand-text">Key Ingredients:</span>
                  <p className="leading-relaxed">{product.ingredients}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
