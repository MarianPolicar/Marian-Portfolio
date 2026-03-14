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
    <section id="certifications" data-section="certifications" style={{ padding: '7rem 4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="04" title="Certifications" />

        {/* Image Certificates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3rem' }}
        >
          <div style={{
            fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', fontWeight: 700,
            letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)',
            marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)',
          }}>
            Recognition & Awards
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {imageCerts.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 20px 50px rgba(0,255,179,0.08)' }}
                style={{
                  background: 'var(--card)', border: '1px solid var(--border)',
                  borderRadius: 6, overflow: 'hidden', transition: 'border-color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0,255,179,0.35)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                {/* Certificate Image */}
                <div style={{
                  width: '100%', overflow: 'hidden',
                  borderBottom: '1px solid var(--border)',
                  background: '#0d1117',
                }}>
                  <img
                    src={cert.image}
                    alt={cert.title}
                    style={{
                      width: '100%', height: '100%',
                      objectFit: 'cover', display: 'block',
                      transition: 'transform 0.4s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </div>

                {/* Info */}
                <div style={{ padding: '1.2rem 1.5rem' }}>
                  <span style={{
                    fontSize: '0.63rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: 'var(--neon3)', background: 'rgba(123,92,255,0.07)',
                    border: '1px solid rgba(123,92,255,0.2)', padding: '0.2rem 0.6rem',
                    borderRadius: 2, display: 'inline-block', marginBottom: '0.7rem',
                  }}>
                    {cert.event}
                  </span>
                  <div style={{
                    fontFamily: 'Syne, sans-serif', fontSize: '1rem',
                    fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem',
                  }}>
                    {cert.title}
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.7 }}>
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