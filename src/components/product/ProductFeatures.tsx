import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface ProductFeaturesProps {
  features: string[];
}

export const ProductFeatures: React.FC<ProductFeaturesProps> = ({ features }) => {
  return (
    <section className="section-block">
      <div className="section-copy">
        <span className="section-label">Key Features</span>
        <h2>Everything you need</h2>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--spacing-lg)',
          marginTop: 'var(--spacing-xl)',
        }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--border-radius-lg)',
              background: 'rgba(17, 26, 58, 0.4)',
              border: '1px solid rgba(0, 255, 174, 0.1)',
            }}
          >
            <CheckCircle size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
            <div>
              <h4 style={{ margin: 0, color: 'var(--color-text)' }}>{feature}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
