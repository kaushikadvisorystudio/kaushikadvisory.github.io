import { FormEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, Loader2 } from 'lucide-react';
import { Button, Input, Textarea } from '../components/ui';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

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

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    // Basic validation
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      setStatus('error');
      setMessage('Please fill all mandatory fields before submitting.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setMessage('Sending your message...');

    try {
      // For local development testing, simulate API call
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('Local development - simulating email send with data:', {
          name: name.trim(),
          email: email.trim(),
          message: message.trim()
        });
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        // Simulate success
        setStatus('success');
        setMessage('✓ [LOCAL TEST] Message would be sent successfully! Check console for data.');
        formRef.current.reset();
        setTimeout(() => {
          setStatus('idle');
          setMessage('');
        }, 5000);
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage('✓ Thank you! Your message has been sent successfully. We\'ll get back to you soon.');
        formRef.current.reset();
        setTimeout(() => {
          setStatus('idle');
          setMessage('');
        }, 5000);
      } else {
        throw new Error(data.message || 'Failed to send message');
      }
    } catch (error) {
      setStatus('error');
      setMessage('✗ Unable to send the message right now. Please try again later.');
      console.error('Contact form error:', error);
    }
  };

  return (
    <motion.section className="page-section contact-page" initial="hidden" animate="show" variants={container}>
      {/* Header */}
      <motion.div className="section-heading" variants={item}>
        <span className="section-label">Get In Touch</span>
        <h2>Let's build something amazing together</h2>
        <p>Have a product idea, need consulting, or want to integrate our AI solutions? We'd love to hear from you.</p>
      </motion.div>

      {/* Contact Layout */}
      <motion.div className="contact-layout" variants={container}>
        {/* Contact Info */}
        <motion.div
          className="contact-copy"
          variants={item}
        >
          <h3 style={{ marginTop: 0 }}>Why reach out?</h3>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
            Get personalized recommendations for your export-import workflow, machinery sourcing needs, or AI product integration. Our team responds within 24 hours.
          </p>

          <div style={{ marginTop: 'var(--spacing-2xl)' }}>
            <h4 style={{ color: 'var(--color-primary)', margin: '0 0 16px', fontSize: 'var(--font-size-lg)' }}>Contact Information</h4>
            
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)', alignItems: 'flex-start' }}>
              <Mail size={20} color="var(--color-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Email</p>
                <a href="mailto:info.kaushikadvisorystudio@gmail.com" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  info.kaushikadvisorystudio@gmail.com
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-start' }}>
              <Phone size={20} color="var(--color-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Response Time</p>
                <p style={{ margin: 0, color: 'var(--color-text)', fontWeight: 600 }}>Within 24 hours</p>
              </div>
            </div>
          </div>

          <p className="contact-note" style={{ marginTop: 'var(--spacing-2xl)' }}>
            All fields are required. We respect your privacy and will only use your information to respond to your inquiry.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          ref={formRef}
          className="contact-form"
          onSubmit={handleSubmit}
          variants={item}
        >
          <label style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>Your Name *</span>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              required
            />
          </label>

          <label style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>Email Address *</span>
            <input
              type="email"
              name="email"
              placeholder="you@company.com"
              required
            />
          </label>

          <label style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>Message *</span>
            <textarea
              name="message"
              rows={6}
              placeholder="Tell us about your project, requirements, or questions..."
              required
              style={{
                resize: 'vertical',
                minHeight: '150px',
              }}
            />
          </label>

          <motion.button
            type="submit"
            className="button primary"
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-sm)' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={status === 'sending'}
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send size={18} />
              </>
            )}
          </motion.button>

          {message && (
            <motion.p
              className={`status-message ${status}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                marginBottom: 0,
                textAlign: status === 'success' ? 'center' : status === 'error' ? 'center' : 'left',
              }}
            >
              {message}
            </motion.p>
          )}
        </motion.form>
      </motion.div>
    </motion.section>
  );
}
