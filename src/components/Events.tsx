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
    <section
      id="events"
      data-section="events"
      style={{ background: 'var(--bg2)', padding: '7rem 4rem' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="03" title="Events" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 6, padding: '2.5rem',
            display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem',
          }}
        >
          {/* Meta */}
          <div>
            <span style={{
              display: 'inline-block', fontSize: '0.65rem', letterSpacing: '0.12em',
              textTransform: 'uppercase', background: 'rgba(123,92,255,0.1)',
              border: '1px solid rgba(123,92,255,0.3)', color: 'var(--neon3)',
              padding: '0.25rem 0.7rem', borderRadius: 2, marginBottom: '1rem',
            }}>
              {ev.role}
            </span>
            <div style={{
              fontFamily: 'Syne, sans-serif', fontSize: '1.3rem', fontWeight: 800,
              color: 'var(--text)', marginBottom: '0.6rem', lineHeight: 1.3,
            }}>
              {ev.title}
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              📍 {ev.location}
            </div>
            <div style={{ color: 'var(--neon)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
              {ev.year}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <motion.a
                href={ev.liveUrl}
                download
                whileHover={{ background: 'rgba(0,207,255,0.08)', color: 'var(--neon2)' }}
                style={{
                  fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none', color: 'var(--neon2)',
                  border: '1px solid rgba(0,207,255,0.2)', padding: '0.5rem 1rem',
                  borderRadius: 2, display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  transition: 'all 0.2s',
                }}
              >
                ↓ Research Paper
              </motion.a>
              <motion.a
                href={ev.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ background: 'rgba(0,207,255,0.08)', color: 'var(--neon2)' }}
                style={{
                  fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none', color: 'var(--neon2)',
                  border: '1px solid rgba(0,207,255,0.2)', padding: '0.5rem 1rem',
                  borderRadius: 2, display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  transition: 'all 0.2s',
                }}
              >
                ↗ Presentation
              </motion.a>
            </div>
          </div>

          {/* Content */}
          <div>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.88rem' }}>
              {ev.description}
            </p>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
              style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', padding: 0, margin: 0 }}
            >
              {ev.highlights.map((h) => (
                <motion.li
                  key={h}
                  variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
                  style={{
                    fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: 'var(--neon3)', background: 'rgba(123,92,255,0.07)',
                    border: '1px solid rgba(123,92,255,0.15)', padding: '0.3rem 0.8rem', borderRadius: 2,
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