import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../../data/products';
import { Badge, Button } from '../ui';

interface ProductCardProps {
  product: Product;
  detailed?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, detailed = false }) => {
  const statusColor = {
    'Live': 'primary',
    'Beta': 'warning',
    'Coming Soon': 'info',
  } as const;

  if (detailed) {
    return (
      <motion.article
        className="product-card detailed"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="product-image"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        <div className="product-content">
          <Badge variant={statusColor[product.status]}>
            {product.status}
          </Badge>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <div className="product-meta">
            <span>{product.category}</span>
            {product.price && <span>{product.price}</span>}
            {product.endsIn && <span>Ends {product.endsIn}</span>}
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
            <Link to={`/products/${product.id}`}>
              <Button variant="primary" size="sm">
                View Details
              </Button>
            </Link>
            {product.liveUrl && product.liveUrl !== '#' && (
              <a href={product.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="sm">
                  Launch
                </Button>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className="product-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="product-image"
        style={{ backgroundImage: `url(${product.image})` }}
      />
      <div className="product-content">
        <Badge variant={statusColor[product.status]}>
          {product.category}
        </Badge>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};
