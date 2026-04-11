import { motion } from 'framer-motion';
import { Button } from '../ui';
import { Product } from '../../data/products';

interface ProductHeroProps {
  product: Product;
}

export const ProductHero: React.FC<ProductHeroProps> = ({ product }) => {
  return (
    <motion.section
      className="hero-section"
      style={{ backgroundImage: `linear-gradient(180deg, rgba(10, 14, 39, 0.95), rgba(10, 14, 39, 0.85)), url(${product.images[0]})` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <span className="eyebrow">{product.category}</span>
        <h1>{product.title}</h1>
        <p style={{ fontSize: 'var(--font-size-lg)' }}>{product.longDescription}</p>
        <div className="hero-actions">
          {product.liveUrl && product.liveUrl !== '#' && (
            <a href={product.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="primary">
                Launch App
              </Button>
            </a>
          )}
          {product.github && product.github !== '#' && (
            <a href={product.github} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary">
                View Code
              </Button>
            </a>
          )}
          <Button variant="ghost">
            Documentation
          </Button>
        </div>
      </motion.div>
    </motion.section>
  );
};
