import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenuLine, RiCloseLine, RiShoppingBagLine } from 'react-icons/ri';
import Button from '../ui/Button/Button';
import useStore from '../../context/store';

const navLinks = [
  { label: 'Home', path: '/' },
  // { label: 'Products', path: '/products' },
  // { label: 'Science', path: '/science' },
  // { label: 'Community', path: '/community' },
  { label: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const cartCount = useStore((s) => s.cart.reduce((t, i) => t + i.quantity, 0));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-black/5 shadow-lg py-4'
            : 'bg-black/20 backdrop-blur-sm py-5'
        }`}
      >
        <div className="container-max section-padding flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <span className="block w-1 h-10 bg-brand-red transition-all duration-300 group-hover:h-12" />
              <span className="absolute -right-0.5 -bottom-0.5 block w-1 h-5 bg-brand-dark-red opacity-50" />
            </div>
            <span
              className={`font-heading text-[26px] tracking-[0.2em] transition-all duration-300 ${
                scrolled ? 'text-brand-text' : 'text-white'
              } group-hover:text-brand-red`}
            >
              DURAVITAL
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${
                  scrolled ? 'text-brand-text' : 'text-white/90 hover:text-white'
                } ${pathname === link.path ? 'text-brand-red' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => useStore.getState().toggleCart()}
              className={`relative flex items-center gap-1.5 transition-colors duration-300 ${
                scrolled ? 'text-brand-text' : 'text-white'
              } hover:text-brand-red`}
            >
              <RiShoppingBagLine size={20} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-4 h-4 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <Link to="/products">
              <Button variant="primary" size="sm">
                Shop Now
              </Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className={`lg:hidden p-2 transition-colors duration-300 ${
              scrolled ? 'text-brand-text' : 'text-white'
            }`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-40 bg-brand-footer pt-24 pb-8 overflow-hidden"
          >
            <div className="section-padding flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={link.path}
                    className="block py-4 font-heading text-3xl text-white border-b border-white/10 hover:text-brand-red transition-colors tracking-widest"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6"
              >
                <Link to="/products">
                  <Button variant="primary" size="lg" className="w-full justify-center">
                    Shop Now
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
