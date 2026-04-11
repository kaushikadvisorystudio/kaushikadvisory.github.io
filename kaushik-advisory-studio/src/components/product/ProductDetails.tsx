import { motion } from 'framer-motion';
import { Badge } from '../ui';

interface TechStackProps {
  technologies: string[];
}

export const TechStack: React.FC<TechStackProps> = ({ technologies }) => {
  return (
    <section className="section-block">
      <div className="section-copy">
        <span className="section-label">Built With</span>
        <h2>Technology Stack</h2>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-lg)' }}>
        {technologies.map((tech, index) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            <Badge variant="info">{tech}</Badge>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

interface UseCasesProps {
  useCases: string[];
}

export const UseCases: React.FC<UseCasesProps> = ({ useCases }) => {
  return (
    <section className="section-block">
      <div className="section-copy">
        <span className="section-label">Use Cases</span>
        <h2>Real-world applications</h2>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'var(--spacing-lg)',
          marginTop: 'var(--spacing-xl)',
        }}
      >
        {useCases.map((useCase, index) => (
          <motion.div
            key={useCase}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--border-radius-lg)',
              background: 'linear-gradient(135deg, rgba(0, 255, 174, 0.1), rgba(0, 255, 174, 0.05))',
              border: '1px solid rgba(0, 255, 174, 0.2)',
            }}
          >
            <h4 style={{ margin: 0, color: 'var(--color-text)' }}>{useCase}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
