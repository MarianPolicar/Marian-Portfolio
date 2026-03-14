import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const imageCerts = [
  {
    image: '/lanaoCerti.jpg',
    title: 'Certificate of Recognition',
    event: 'Mutya ng Lanao 2025',
    description: 'Recognized for developing the live scoring and judging system used during the Mutya ng Lanao 2025 pageant competition.',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" data-section="certifications" style={{ padding: '8rem 4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="04" title="Certifications" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '1rem' }}
        >
          <p style={{
            fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: '1.5rem', paddingBottom: '0.6rem',
            borderBottom: '1px solid var(--border)', fontFamily: 'DM Mono, monospace',
          }}>
            Recognition & Awards
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {imageCerts.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as any }}
                whileHover={{ y: -6, boxShadow: '0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,179,0.2)' }}
                style={{
                  background: 'var(--card)', border: '1px solid var(--border)',
                  borderRadius: 8, overflow: 'hidden', transition: 'all 0.35s',
                }}
              >
                <div style={{ width: '100%', overflow: 'hidden', background: '#0a0f1a', borderBottom: '1px solid var(--border)', position: 'relative' }}>
                  <motion.img
                    src={cert.image}
                    alt={cert.title}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as any }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  {/* Overlay gradient at bottom */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: 60,
                    background: 'linear-gradient(to top, var(--card), transparent)',
                    pointerEvents: 'none',
                  }} />
                </div>

                <div style={{ padding: '1.4rem 1.6rem 1.6rem' }}>
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{
                      fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                      color: 'var(--neon3)', background: 'rgba(123,92,255,0.08)',
                      border: '1px solid rgba(123,92,255,0.2)', padding: '0.2rem 0.7rem',
                      borderRadius: 2, display: 'inline-block', marginBottom: '0.8rem',
                    }}
                  >
                    {cert.event}
                  </motion.span>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>
                    {cert.title}
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.75 }}>
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}