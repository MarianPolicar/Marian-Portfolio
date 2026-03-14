import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const event = {
  role: 'Developer',
  title: 'QR Code Attendance System — School Intramurals',
  location: 'Notre Dame of Kidapawan College, Philippines',
  year: '2024',
  description:
    'Developed and deployed a web-based QR Code Attendance System used live during the school intramurals. The system streamlined attendance tracking by replacing manual sign-ins with QR code scanning, automated time logging, and on-the-spot receipt generation for each participant.',
  highlights: [
    'Live Event Deployment',
    'QR Code Scanning',
    'Automated Time Logging',
    'Receipt Generation',
    'Real-Time Tracking',
  ],
  liveUrl: '/qrAttendanceDocuments.pdf',
  codeUrl: 'https://www.canva.com/design/DAGr0mMoMBw/SsztWnjYIVPvvgRM_r5gDQ/edit?utm_content=DAGr0mMoMBw&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
};

export default function Events() {
  const ev = event;
  return (
    <section id="events" data-section="events" style={{ background: 'var(--bg2)', padding: '8rem 4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="03" title="Events" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
          style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '3rem',
            display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Subtle top-left glow */}
          <div style={{
            position: 'absolute', top: 0, left: 0, width: 300, height: 200, pointerEvents: 'none',
            background: 'radial-gradient(ellipse at top left, rgba(123,92,255,0.06), transparent)',
          }} />

          {/* Meta */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={{
                display: 'inline-block', fontSize: '0.63rem', letterSpacing: '0.14em',
                textTransform: 'uppercase', background: 'rgba(123,92,255,0.1)',
                border: '1px solid rgba(123,92,255,0.25)', color: 'var(--neon3)',
                padding: '0.25rem 0.8rem', borderRadius: 2, marginBottom: '1.2rem',
              }}
            >
              {ev.role}
            </motion.span>

            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.8rem', lineHeight: 1.3 }}>
              {ev.title}
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ color: 'var(--neon3)' }}>📍</span> {ev.location}
            </div>
            <div style={{ color: 'var(--neon)', fontSize: '0.75rem', marginBottom: '2rem', fontFamily: 'DM Mono, monospace', letterSpacing: '0.08em' }}>
              {ev.year}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <motion.a
                href={ev.liveUrl}
                download="qrAttendanceDocuments.pdf"
                whileHover={{ background: 'rgba(0,207,255,0.1)', color: '#fff', borderColor: 'rgba(0,207,255,0.4)', x: 3 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none', color: 'var(--neon2)',
                  border: '1px solid rgba(0,207,255,0.18)', padding: '0.55rem 1.1rem',
                  borderRadius: 3, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  transition: 'all 0.25s', width: 'fit-content',
                }}
              >
                ↓ Research Paper
              </motion.a>
              <motion.a
                href={ev.codeUrl}
                target="_blank" rel="noopener noreferrer"
                whileHover={{ background: 'rgba(0,207,255,0.1)', color: '#fff', borderColor: 'rgba(0,207,255,0.4)', x: 3 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none', color: 'var(--neon2)',
                  border: '1px solid rgba(0,207,255,0.18)', padding: '0.55rem 1.1rem',
                  borderRadius: 3, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  transition: 'all 0.25s', width: 'fit-content',
                }}
              >
                ↗ Presentation
              </motion.a>
            </div>
          </div>

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '2rem', fontSize: '0.88rem' }}>
              {ev.description}
            </p>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
              style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', padding: 0, margin: 0 }}
            >
              {ev.highlights.map((h) => (
                <motion.li
                  key={h}
                  variants={{ hidden: { opacity: 0, scale: 0.85, y: 6 }, visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as any } } }}
                  whileHover={{ scale: 1.05, background: 'rgba(123,92,255,0.12)' }}
                  style={{
                    fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--neon3)', background: 'rgba(123,92,255,0.06)',
                    border: '1px solid rgba(123,92,255,0.15)', padding: '0.35rem 0.9rem', borderRadius: 3,
                    transition: 'background 0.2s', cursor: 'default',
                  }}
                >
                  {h}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}