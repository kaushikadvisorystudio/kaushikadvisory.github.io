import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/product';
import { Input, Select } from '../components/ui';

const categories = ['All', 'AI Products', 'Marketplace', 'Analytics', 'Consulting'];
const statuses = ['All', 'Live', 'Beta', 'Coming Soon'];

export default function Products() {
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatches = category === 'All' || product.category === category;
      const statusMatches = status === 'All' || product.status === status;
      const queryMatches = 
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));
      return categoryMatches && statusMatches && queryMatches;
    });
  }, [category, status, query]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.section className="page-section products-page" initial="hidden" animate="show" variants={container}>
      {/* Header */}
      <motion.div className="section-heading" variants={item}>
        <span className="section-label">AI Products</span>
        <h2>Marketplace of AI Solutions</h2>
        <p>Discover, explore, and integrate production-ready AI products for your business.</p>
      </motion.div>

      {/* Filters */}
      <motion.div className="filters-row" variants={item}>
        <div style={{ position: 'relative', gridColumn: '1 / -1' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)', pointerEvents: 'none' }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, features, tags..."
            style={{ paddingLeft: '40px', width: '100%' }}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="category">
            <Filter size={16} style={{ display: 'inline', marginRight: '6px' }} />
            Category
          </label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="status">Status</label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
            {statuses.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Results Count */}
      <motion.p style={{ marginTop: 'var(--spacing-lg)', color: 'var(--color-text-secondary)' }} variants={item}>
        Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
      </motion.p>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <motion.div
          className="product-grid"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} detailed />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div className="empty-state" variants={item}>
          <h3 style={{ color: 'var(--color-text-secondary)' }}>No products found</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>Try adjusting your filters or search terms.</p>
        </motion.div>
      )}
    </motion.section>
  );
}
