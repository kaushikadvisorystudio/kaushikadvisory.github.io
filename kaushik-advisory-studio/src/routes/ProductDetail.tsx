import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ExternalLink } from 'lucide-react';
import { products } from '../data/products';
import { ProductHero, ProductFeatures, TechStack, UseCases } from '../components/product';
import { Button } from '../components/ui';

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ textAlign: 'center', padding: 'var(--spacing-3xl) var(--spacing-lg)' }}
      >
        <h1>Product not found</h1>
        <Button onClick={() => navigate('/products')} style={{ marginTop: 'var(--spacing-lg)' }}>
          Back to Products
        </Button>
      </motion.section>
    );
  }

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        style={{
          padding: 'var(--spacing-lg)',
          paddingTop: 'var(--spacing-lg)',
        }}
      >
        <button onClick={() => navigate('/products')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', color: 'var(--color-primary)', fontSize: 'var(--font-size-base)' }}>
          <ChevronLeft size={20} />
          Back to Products
        </button>
      </motion.div>

      {/* Product Hero */}
      <ProductHero product={product} />

      {/* Product Gallery / Preview */}
      {product.images && product.images.length > 1 && (
        <motion.section
          className="section-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="section-copy">
            <span className="section-label">Live Preview</span>
            <h2>See it in action</h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--spacing-lg)',
              marginTop: 'var(--spacing-xl)',
            }}
          >
            {product.images.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                style={{
                  borderRadius: 'var(--border-radius-lg)',
                  overflow: 'hidden',
                  border: '1px solid rgba(0, 255, 174, 0.2)',
                  aspectRatio: '16/9',
                }}
              >
                <img src={img} alt={`${product.title} preview ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Features */}
      <ProductFeatures features={product.features} />

      {/* Use Cases */}
      <UseCases useCases={product.useCases} />

      {/* Tech Stack */}
      <TechStack technologies={product.techStack} />

      {/* Description */}
      <motion.section
        className="section-block"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="section-copy">
          <span className="section-label">About</span>
          <h2>Product Overview</h2>
        </div>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8', fontSize: 'var(--font-size-lg)', marginTop: 'var(--spacing-lg)' }}>
          {product.longDescription}
        </p>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="section-block"
        style={{ textAlign: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Ready to Start?</span>
        <h2>Launch this product</h2>
        <div style={{ display: 'flex', gap: 'var(--spacing-lg)', justifyContent: 'center', marginTop: 'var(--spacing-2xl)', flexWrap: 'wrap' }}>
          {product.liveUrl && product.liveUrl !== '#' && (
            <a href={product.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg">
                Launch App
                <ExternalLink size={18} style={{ marginLeft: '8px' }} />
              </Button>
            </a>
          )}
          {product.github && product.github !== '#' && (
            <a href={product.github} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg">
                View Code
                <ExternalLink size={18} style={{ marginLeft: '8px' }} />
              </Button>
            </a>
          )}
        </div>
      </motion.section>
    </motion.main>
  );
}
