import { motion } from 'framer-motion';
import { cardHover } from '../../../animations/variants';

const Card = ({
  children,
  className = '',
  hover = true,
  redAccent = false,
  onClick,
}) => {
  return (
    <motion.div
      className={`relative bg-white overflow-hidden ${redAccent ? 'border-l-4 border-brand-red' : ''} ${className}`}
      variants={hover ? cardHover : undefined}
      initial={hover ? 'rest' : undefined}
      whileHover={hover ? 'hover' : undefined}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </motion.div>
  );
};

export const ProductCard = ({ image, title, description, price, onAction, badge }) => {
  return (
    <motion.div
      className="group relative bg-white overflow-hidden"
      variants={cardHover}
      initial="rest"
      whileHover="hover"
    >
      {/* Red top stripe */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10" />

      {badge && (
        <div className="absolute top-4 right-4 z-10 bg-brand-red text-white text-xs font-display font-bold px-3 py-1 tracking-wider uppercase">
          {badge}
        </div>
      )}

      <div className="relative overflow-hidden bg-brand-section-bg h-72">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-contain p-6"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          loading="lazy"
        />
      </div>

      <div className="p-6">
        <h3 className="font-oswald font-semibold text-xl uppercase text-brand-text mb-2 tracking-wide group-hover:text-brand-red transition-colors duration-300">
          {title}
        </h3>
        <p className="text-brand-muted text-sm font-body leading-relaxed mb-4">
          {description}
        </p>
        {price && (
          <p className="text-brand-red font-display font-bold text-lg mb-4">
            ${price}
          </p>
        )}
        {onAction && (
          <button
            onClick={onAction}
            className="w-full py-3 bg-brand-text text-white font-display font-semibold text-xs tracking-widest uppercase hover:bg-brand-red transition-colors duration-300"
          >
            Shop Now
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
