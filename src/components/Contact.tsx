import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const contactInfo = [
  { label: 'Email', value: 'policar.m0411@gmail.com', href: 'mailto:policar.m0411@gmail.com' },
  { label: 'Phone', value: '09708786958', href: 'tel:09708786958' },
  { label: 'LinkedIn', value: 'marian-policar-15552b3b4', href: 'https://www.linkedin.com/in/marian-policar-15552b3b4' },
  { label: 'GitHub', value: 'github.com', href: 'https://github.com/MarianPolicar?tab=repositories' },
];

export default function Contact() {
  return (
    <>
      <section
        id="contact"
        data-section="contact"
        style={{ background: 'var(--bg2)', padding: '7rem 4rem', textAlign: 'center' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionHeader num="05" title="Contact" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: 500, margin: '0 auto' }}
          >
            <p style={{ color: 'var(--muted)', marginBottom: '3rem', fontSize: '0.9rem', lineHeight: 1.8 }}>
              I'm always open to new opportunities, collaborations, or just a good conversation about tech.
              Feel free to reach out through any of the channels below.
            </p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', textAlign: 'left' }}
            >
              {contactInfo.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}
                >
                  <span style={{
                    fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase',
                    color: 'var(--neon)', minWidth: 70, fontFamily: 'DM Mono, monospace',
                  }}>
                    {item.label}
                  </span>
                  <span style={{ width: 1, height: 12, background: 'var(--border)', flexShrink: 0, alignSelf: 'center' }} />
                  <motion.a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    whileHover={{ color: 'var(--neon)' }}
                    style={{
                      color: 'var(--text)', textDecoration: 'none',
                      fontFamily: 'DM Mono, monospace', fontSize: '0.88rem',
                      transition: 'color 0.2s',
                    }}
                  >
                    {item.value}
                  </motion.a>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer style={{
        textAlign: 'center', padding: '2rem 4rem',
        color: 'var(--muted)', fontSize: '0.72rem',
        letterSpacing: '0.1em', borderTop: '1px solid var(--border)',
      }}>
        Designed & Built by <span style={{ color: 'var(--neon)' }}>Marian Grace Policar</span> — 2025
      </footer>
    </>
  );
}