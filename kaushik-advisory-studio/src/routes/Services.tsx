import { motion } from 'framer-motion';
import { Brain, TrendingUp, BarChart3, Zap, Shield, Headphones } from 'lucide-react';

const services = [
  {
    title: 'AI Strategy & Consulting',
    description: 'Custom AI roadmaps, opportunity mapping, and transformation planning for your business.',
    icon: Brain,
  },
  {
    title: 'Product Development',
    description: 'Design and build production-ready AI products, dashboards, and automation solutions.',
    icon: Zap,
  },
  {
    title: 'Export-Import Optimization',
    description: 'Streamline cross-border workflows, optimize pricing, and improve supplier relationships.',
    icon: TrendingUp,
  },
  {
    title: 'Analytics & Intelligence',
    description: 'Real-time dashboards, predictive models, and data-driven insights for better decisions.',
    icon: BarChart3,
  },
  {
    title: 'Quality Assurance',
    description: 'Ensure production-grade reliability, security, and performance for all solutions.',
    icon: Shield,
  },
  {
    title: 'Ongoing Support',
    description: 'Dedicated support for customization, integration, scaling, and continuous improvement.',
    icon: Headphones,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Services() {
  return (
    <motion.section className="page-section services-page" initial="hidden" animate="show" variants={container}>
      <motion.div className="section-heading" variants={item}>
        <span className="section-label">Our Services</span>
        <h2>End-to-End AI Solutions & Consulting</h2>
        <p>From strategy to deployment, we provide comprehensive services to transform your business with AI.</p>
      </motion.div>

      <motion.div
        className="services-grid"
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
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.article key={service.title} className="service-card" variants={item}>
              <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                <Icon size={32} color="var(--color-primary)" />
              </div>
              <h3 style={{ marginTop: 0, marginBottom: 'var(--spacing-md)' }}>{service.title}</h3>
              <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>{service.description}</p>
            </motion.article>
          );
        })}
      </motion.div>

      {/* Process Section */}
      <motion.section className="section-block" variants={item} style={{ marginTop: 'var(--spacing-3xl)' }}>
        <div className="section-copy">
          <span className="section-label">Our Process</span>
          <h2>How We Work</h2>
        </div>

        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--spacing-lg)',
            marginTop: 'var(--spacing-2xl)',
          }}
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
          {[
            { step: '1', title: 'Discovery', desc: 'Understand your business, challenges, and goals.' },
            { step: '2', title: 'Strategy', desc: 'Create a tailored AI roadmap and implementation plan.' },
            { step: '3', title: 'Development', desc: 'Build and test production-ready solutions.' },
            { step: '4', title: 'Deployment', desc: 'Launch and integrate into your operations.' },
            { step: '5', title: 'Optimization', desc: 'Monitor, measure, and continuously improve.' },
            { step: '6', title: 'Support', desc: 'Ongoing maintenance and scaling assistance.' },
          ].map((phase, idx) => (
            <motion.div
              key={idx}
              variants={item}
              style={{
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--border-radius-lg)',
                background: 'rgba(17, 26, 58, 0.4)',
                border: '1px solid rgba(0, 255, 174, 0.2)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--border-radius-full)',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  color: 'var(--color-background)',
                  marginBottom: 'var(--spacing-md)',
                }}
              >
                {phase.step}
              </div>
              <h4 style={{ margin: '0 0 8px', color: 'var(--color-text)' }}>{phase.title}</h4>
              <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                {phase.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </motion.section>
  );
}
