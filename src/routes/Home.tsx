import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, TrendingUp, Shield, Users } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard, ProductHero } from '../components/product';
import { Button } from '../components/ui';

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
    transition: {
      duration: 0.5,
    },
  },
};

export default function Home() {
  const liveProducts = products.filter((p) => p.status === 'Live');

  return (
    <motion.main className="home-page" initial="hidden" animate="show" variants={container}>
      {/* HERO SECTION */}
      <motion.section className="hero-section" variants={item}>
        <motion.div className="hero-copy" variants={item}>
          <span className="eyebrow">Kaushik Advisory Studio</span>
          <h1>AI Products for Global Trade & Machinery Commerce</h1>
          <p>
            Build smarter. Scale faster. From export-import workflows to supplier sourcing—we create AI solutions that transform how you do business.
          </p>
          <div className="hero-actions">
            <Link to="/products">
              <Button variant="primary" size="lg">
                Explore Products
                <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="lg">
                Book Consultation
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.section>

      {/* SOCIAL PROOF SECTION */}
      <motion.section className="section-block" variants={item}>
        <div className="section-copy">
          <span className="section-label">Our Impact</span>
          <h2>Trusted by businesses worldwide</h2>
        </div>
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--spacing-xl)',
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
            { label: 'AI Products', value: '5+', icon: Zap },
            { label: 'Business Automation', value: '100%', icon: TrendingUp },
            { label: 'Quality Verified', value: '99.9%', icon: Shield },
            { label: 'Customer Base', value: 'Growing', icon: Users },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div key={idx} variants={item} style={{ textAlign: 'center' }}>
                <Icon size={32} color="var(--color-primary)" style={{ margin: '0 auto 16px' }} />
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                  {stat.value}
                </div>
                <div style={{ color: 'var(--color-text-secondary)', marginTop: '8px' }}>{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* FEATURED PRODUCTS SECTION */}
      <motion.section className="section-block" variants={item}>
        <div className="section-copy">
          <span className="section-label">Products</span>
          <h2>Live AI Solutions</h2>
          <p>Start using real, production-ready AI products today.</p>
        </div>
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
          {liveProducts.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
        <motion.div style={{ marginTop: 'var(--spacing-2xl)', textAlign: 'center' }} variants={item}>
          <Link to="/products">
            <Button variant="primary">
              View All Products
              <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Button>
          </Link>
        </motion.div>
      </motion.section>

      {/* SERVICES SECTION */}
      <motion.section className="section-block" variants={item}>
        <div className="section-copy">
          <span className="section-label">Our Expertise</span>
          <h2>Services We Offer</h2>
          <p>End-to-end AI transformation for your business.</p>
        </div>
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
          {[
            {
              title: 'AI Strategy',
              description: 'Custom roadmaps for AI integration tailored to your business needs.',
            },
            {
              title: 'Export-Import Solutions',
              description: 'Streamline workflows, automate processes, and optimize margins.',
            },
            {
              title: 'Marketplace Integration',
              description: 'Connect suppliers, buyers, and data in one intelligent platform.',
            },
            {
              title: 'Data Intelligence',
              description: 'Transform raw data into actionable insights for better decisions.',
            },
          ].map((service, idx) => (
            <motion.div key={idx} className="service-card" variants={item}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* TRUST BUILDING SECTION */}
      <motion.section className="section-block" variants={item}>
        <div className="section-copy">
          <span className="section-label">Why Choose Us</span>
          <h2>Built with expertise. Proven results.</h2>
        </div>
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--spacing-xl)',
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
            {
              title: 'Production-Ready Code',
              description: 'All products are tested, scalable, and ready for enterprise use.',
            },
            {
              title: 'Domain Expertise',
              description: 'Deep knowledge of export-import, machinery, and wholesale commerce.',
            },
            {
              title: 'Continuous Support',
              description: 'Dedicated team available for customization, integration, and scaling.',
            },
            {
              title: 'Transparent Pricing',
              description: 'No hidden fees. Clear ROI projections. Flexible plans for all sizes.',
            },
          ].map((trust, idx) => (
            <motion.div
              key={idx}
              variants={item}
              style={{
                padding: 'var(--spacing-lg)',
                border: '1px solid rgba(0, 255, 174, 0.2)',
                borderRadius: 'var(--border-radius-lg)',
                background: 'rgba(17, 26, 58, 0.4)',
              }}
            >
              <h3 style={{ marginTop: 0, color: 'var(--color-primary)' }}>{trust.title}</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>{trust.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* FINAL CTA SECTION */}
      <motion.section className="section-block" variants={item} style={{ textAlign: 'center' }}>
        <motion.div variants={item}>
          <span className="section-label">Ready to Transform?</span>
          <h2>Start your AI journey today</h2>
          <p style={{ maxWidth: '600px', margin: '16px auto', color: 'var(--color-text-secondary)' }}>
            Get personalized recommendations, explore live demos, and discover how our AI solutions can drive growth for your business.
          </p>
          <div style={{ display: 'flex', gap: 'var(--spacing-lg)', justifyContent: 'center', marginTop: 'var(--spacing-2xl)', flexWrap: 'wrap' }}>
            <Link to="/products">
              <Button variant="primary" size="lg">
                Explore Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="lg">
                Schedule Demo
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.section>
    </motion.main>
  );
}
