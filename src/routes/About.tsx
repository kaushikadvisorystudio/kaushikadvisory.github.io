import { motion } from 'framer-motion';
import { Code, Zap, Users, Target } from 'lucide-react';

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

export default function About() {
  return (
    <motion.section className="page-section about-page" initial="hidden" animate="show" variants={container}>
      <motion.div className="section-heading" variants={item}>
        <span className="section-label">About Us</span>
        <h2>AI-Powered Solutions for Global Trade</h2>
        <p>Kaushik Advisory Studio helps businesses transform through intelligent automation and data-driven decision making.</p>
      </motion.div>

      <motion.div className="about-copy" variants={item}>
        <h3 style={{ color: 'var(--color-primary)' }}>Our Mission</h3>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
          We build production-ready AI products and provide strategic consulting for businesses in export-import, machinery sourcing, and wholesale operations. Our goal is to deliver measurable ROI through intelligent automation, data insights, and seamless integration.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
          Every solution we create focuses on three pillars: <strong>Practicality</strong> (solves real problems), <strong>Scalability</strong> (grows with your business), and <strong>Reliability</strong> (production-grade quality).
        </p>
      </motion.div>

      <motion.div className="about-list" variants={container}>
        <motion.div className="service-card" variants={item}>
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <Code size={28} color="var(--color-primary)" />
          </div>
          <h3>What We Build</h3>
          <ul style={{ color: 'var(--color-text-secondary)' }}>
            <li>AI-powered product platforms</li>
            <li>Export-import workflow automation</li>
            <li>Supplier discovery & matching systems</li>
            <li>Real-time analytics dashboards</li>
            <li>Intelligent pricing engines</li>
          </ul>
        </motion.div>

        <motion.div className="service-card" variants={item}>
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <Users size={28} color="var(--color-primary)" />
          </div>
          <h3>Why We Differ</h3>
          <ul style={{ color: 'var(--color-text-secondary)' }}>
            <li>Full-stack development expertise in AI & ML</li>
            <li>Domain knowledge in trade & machinery commerce</li>
            <li>Focus on deployment and scalability</li>
            <li>Transparent, collaborative approach</li>
            <li>Long-term partnership mindset</li>
          </ul>
        </motion.div>

        <motion.div className="service-card" variants={item}>
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <Target size={28} color="var(--color-primary)" />
          </div>
          <h3>Our Values</h3>
          <ul style={{ color: 'var(--color-text-secondary)' }}>
            <li>Excellence in code quality & architecture</li>
            <li>Innovation with proven technologies</li>
            <li>Transparent communication</li>
            <li>Customer success metrics</li>
            <li>Continuous learning & improvement</li>
          </ul>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
