import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { education, experiences, interests } from '../data/portfolio';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as any } },
};

export default function About() {
  return (
    <section id="about" data-section="about" style={{ background: 'var(--bg2)', padding: '8rem 4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="01" title="About Me" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>

          {/* Left */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={containerVariants}>
            {[
              <>Web Developer with a strong foundation in <strong style={{ color: 'var(--text)', fontWeight: 500 }}>TypeScript, React, and database management</strong>, experienced in developing responsive and scalable web applications.</>,
              <>Currently contributing to the development of an HRP System during on-the-job training at Davao City Water District, focusing on UI improvements, component-based architecture, and system functionality.</>,
              <>Passionate about building efficient, user-friendly applications and continuously improving technical skills through real-world development experience.</>,
            ].map((text, i) => (
              <motion.p key={i} variants={itemVariants} style={{ color: 'var(--muted)', marginBottom: '1.3rem', lineHeight: 1.95, fontSize: '0.9rem' }}>
                {text}
              </motion.p>
            ))}

            <motion.div variants={itemVariants} style={{ marginTop: '2.5rem' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--neon)', marginBottom: '1rem', fontFamily: 'DM Mono, monospace' }}>
                Interests
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {interests.map((interest) => (
                  <motion.span
                    key={interest}
                    whileHover={{ scale: 1.06, background: 'rgba(0,255,179,0.12)', color: 'var(--neon)' }}
                    style={{
                      fontSize: '0.68rem', letterSpacing: '0.1em',
                      background: 'rgba(0,255,179,0.05)', border: '1px solid rgba(0,255,179,0.15)',
                      color: 'rgba(0,255,179,0.7)', padding: '0.3rem 0.9rem',
                      borderRadius: 100, textTransform: 'uppercase', cursor: 'default',
                      transition: 'all 0.2s',
                    }}
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={containerVariants}>
            <motion.div variants={itemVariants} style={{ marginBottom: '3rem' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--neon)', marginBottom: '1.4rem', fontFamily: 'DM Mono, monospace' }}>
                Education
              </p>
              <TimelineItem role={education.degree} company={education.school} period={education.period} description={education.note} isLast />
            </motion.div>

            <motion.div variants={itemVariants}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--neon)', marginBottom: '1.4rem', fontFamily: 'DM Mono, monospace' }}>
                Experience
              </p>
              {experiences.map((e, i) => (
                <TimelineItem key={i} {...e} isLast={i === experiences.length - 1} />
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function TimelineItem({ role, company, period, description, isLast = false }: {
  role: string; company: string; period: string; description: string; isLast?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
      style={{ position: 'relative', paddingLeft: '1.6rem', marginBottom: isLast ? 0 : '2.2rem' }}
    >
      {/* Dot */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, type: 'spring', stiffness: 300 }}
        style={{
          position: 'absolute', left: 0, top: '0.5rem',
          width: 8, height: 8, borderRadius: '50%',
          background: 'var(--neon)', boxShadow: '0 0 10px rgba(0,255,179,0.6)',
          display: 'block',
        }}
      />
      {!isLast && (
        <span style={{
          position: 'absolute', left: '3.5px', top: '1.2rem',
          width: 1, height: 'calc(100% + 0.6rem)',
          background: 'linear-gradient(to bottom, rgba(0,255,179,0.3), transparent)',
          display: 'block',
        }} />
      )}
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{role}</div>
      <div style={{ color: 'var(--neon2)', fontSize: '0.78rem', marginTop: '0.1rem' }}>{company}</div>
      <div style={{ color: 'var(--muted)', fontSize: '0.68rem', letterSpacing: '0.1em', marginTop: '0.25rem', fontFamily: 'DM Mono, monospace' }}>{period}</div>
      <div style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: '0.5rem', lineHeight: 1.7 }}>{description}</div>
    </motion.div>
  );
}