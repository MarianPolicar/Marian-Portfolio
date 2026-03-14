import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const contactInfo = [
  { label: 'Email', value: 'policar.m0411@gmail.com', href: 'mailto:policar.m0411@gmail.com' },
  { label: 'Phone', value: '09708786958', href: 'tel:09708786958' },
  { label: 'LinkedIn', value: 'marian-policar-15552b3b4', href: 'https://www.linkedin.com/in/marian-policar-15552b3b4' },
  { label: 'GitHub', value: 'github.com/MarianPolicar', href: 'https://github.com/MarianPolicar?tab=repositories' },
];

export default function Contact() {
  return (
    <>
      <section id="contact" data-section="contact" style={{ background: 'var(--bg2)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionHeader num="05" title="Contact" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>

            {/* Left: message */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
            >
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, color: 'var(--text)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
                Let&#x2019;s work<br />
                <span style={{ color: 'var(--neon)' }}>together.</span>
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.9, maxWidth: 380 }}>
                I&#x2019;m always open to new opportunities, collaborations, or just a good conversation about tech. Feel free to reach out through any channel.
              </p>

              {/* Decorative element */}
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{
                  marginTop: '2.5rem', width: 80, height: 2,
                  background: 'linear-gradient(to right, var(--neon), transparent)',
                  borderRadius: 2,
                }}
              />
            </motion.div>

            {/* Right: contact list */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
              style={{ display: 'flex', flexDirection: 'column', gap: '0' }}
            >
              {contactInfo.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } } }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1.2rem',
                    padding: '1.2rem 0', borderBottom: '1px solid var(--border)',
                  }}
                >
                  <span style={{
                    fontSize: '0.63rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                    color: 'var(--neon)', minWidth: 72, fontFamily: 'DM Mono, monospace',
                  }}>
                    {item.label}
                  </span>
                  <span style={{ width: 1, height: 14, background: 'rgba(0,255,179,0.2)', flexShrink: 0 }} />
                  <motion.a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ x: 4, color: 'var(--neon)' }}
                    style={{
                      color: 'var(--text)', textDecoration: 'none',
                      fontFamily: 'DM Mono, monospace', fontSize: '0.85rem',
                      transition: 'color 0.2s',
                    }}
                  >
                    {item.value}
                  </motion.a>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      <footer style={{
        textAlign: 'center', padding: '2rem 4rem',
        color: 'var(--muted)', fontSize: '0.68rem',
        letterSpacing: '0.12em', borderTop: '1px solid rgba(0,255,180,0.06)',
        fontFamily: 'DM Mono, monospace',
      }}>
        Designed & Built by{' '}
        <motion.span
          whileHover={{ color: 'var(--neon)' }}
          style={{ color: 'rgba(0,255,179,0.7)', transition: 'color 0.2s', cursor: 'default' }}
        >
          Marian Grace Policar
        </motion.span>
        {' '}— 2026
      </footer>
    </>
  );
}