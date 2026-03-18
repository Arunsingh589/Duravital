import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiInstagramLine, RiTwitterXLine, RiFacebookBoxLine, RiYoutubeLine, RiArrowRightLine } from 'react-icons/ri';
import { staggerContainer, staggerItem, viewportConfig } from '../../animations/variants';

const columns = [
  {
    heading: 'Products',
    links: [
      { label: 'Performance Formula', path: '/products/1' },
      { label: "Men's Formula", path: '/products/2' },
      { label: 'Daily Essentials', path: '/products/3' },
      { label: 'All Products', path: '/products' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'The Science', path: '/science' },
      { label: 'Careers', path: '/careers' },
      { label: 'Press', path: '/press' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Contact Us', path: '/contact' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Shipping Policy', path: '/shipping' },
      { label: 'Returns', path: '/returns' },
    ],
  },
];

const socials = [
  { icon: <RiInstagramLine size={18} />, href: '#', label: 'Instagram' },
  { icon: <RiTwitterXLine size={18} />, href: '#', label: 'Twitter' },
  { icon: <RiFacebookBoxLine size={18} />, href: '#', label: 'Facebook' },
  { icon: <RiYoutubeLine size={18} />, href: '#', label: 'YouTube' },
];

const Footer = () => {
  return (
    <footer className="bg-brand-footer relative overflow-hidden">
      {/* Top red accent line */}
      <div className="h-px w-full bg-gradient-to-r from-brand-red via-brand-red/50 to-transparent" />

      {/* Newsletter bar */}
      <div className="bg-brand-red">
        <div className="container-max section-padding py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-heading text-white text-xl tracking-widest">
              JOIN THE DURAVITAL COMMUNITY
            </span>
            <p className="text-white/70 text-xs font-body mt-0.5">
              Get exclusive deals, training tips, and early access.
            </p>
          </div>
          <div className="flex gap-0 flex-shrink-0">
            <input
              type="email"
              placeholder="Your email address"
              className="px-5 py-3 text-sm font-body bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:bg-white/15 transition-colors min-w-[220px]"
            />
            <button className="px-6 py-3 bg-brand-text text-white font-display font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-brand-red transition-all duration-300 flex items-center gap-2">
              Subscribe <RiArrowRightLine size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-max section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-1 h-8 bg-brand-red" />
              <span className="font-heading text-white text-2xl tracking-widest">DURAVITAL</span>
            </Link>
            <p className="text-white/40 font-body text-sm leading-relaxed">
              Advanced supplements engineered for strength, focus, and daily vitality.
              Fuel your peak performance.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-brand-red hover:border-brand-red transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Columns */}
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <h4 className="font-oswald font-semibold text-white text-sm uppercase tracking-widest">
                {col.heading}
              </h4>
              <div className="h-0.5 w-6 bg-brand-red" />
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-white/40 font-body text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1.5 group"
                    >
                      <span className="w-0 h-px bg-brand-red group-hover:w-3 transition-all duration-300" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-max section-padding py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/30 font-body text-xs">
            © {new Date().getFullYear()} Duravital Inc. All rights reserved.
          </span>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link
                key={item}
                to="#"
                className="text-white/30 font-body text-xs hover:text-white/60 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
