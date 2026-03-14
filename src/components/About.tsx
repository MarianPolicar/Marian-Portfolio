import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { education, experiences, interests } from '../data/portfolio';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function About() {
  return (
    <section
      id="about"
      data-section="about"
      style={{ background: 'var(--bg2)', padding: '7rem 4rem' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="01" title="About Me" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>

          {/* Left: Bio */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            {[
              <>Web Developer with a strong foundation in <strong style={{ color: 'var(--text)', fontWeight: 400 }}>TypeScript, React, and database management</strong>, experienced in developing responsive and scalable web applications.</>,
              <>Currently contributing to the development of an HRP System during on-the-job training at Davao City Water District, focusing on UI improvements, component-based architecture, and system functionality.</>,
              <>Passionate about building efficient, user-friendly applications and continuously improving technical skills through real-world development experience.</>,
            ].map((text, i) => (
              <motion.p key={i} variants={item} style={{ color: 'var(--muted)', marginBottom: '1.2rem', lineHeight: 1.9 }}>
                {text}
              </motion.p>
            ))}

            <motion.div variants={item} style={{ marginTop: '2rem' }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', fontWeight: 700, color: 'var(--neon)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                Interests
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {interests.map((i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    style={{
                      fontSize: '0.72rem', letterSpacing: '0.1em',
                      background: 'rgba(0,255,179,0.07)', border: '1px solid rgba(0,255,179,0.2)',
                      color: 'rgba(0,255,179,0.8)', padding: '0.3rem 0.9rem',
                      borderRadius: 100, textTransform: 'uppercase',
                    }}
                  >
                    {i}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={item} style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', fontWeight: 700, color: 'var(--neon)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
                Education
              </h3>
              <TimelineItem
                role={education.degree}
                company={education.school}
                period={education.period}
                description={education.note}
              />
            </motion.div>

            <motion.div variants={item}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', fontWeight: 700, color: 'var(--neon)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
                Experience
              </h3>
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
    <div style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: isLast ? 0 : '2rem' }}>
      <span style={{
        position: 'absolute', left: 0, top: '0.55rem',
        width: 7, height: 7, borderRadius: '50%',
        background: 'var(--neon)', boxShadow: '0 0 8px var(--neon)', display: 'block',
      }} />
      {!isLast && (
        <span style={{
          position: 'absolute', left: '3px', top: '1.1rem',
          width: 1, height: 'calc(100% + 0.5rem)', background: 'var(--border)', display: 'block',
        }} />
      )}
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{role}</div>
      <div style={{ color: 'var(--neon2)', fontSize: '0.8rem' }}>{company}</div>
      <div style={{ color: 'var(--muted)', fontSize: '0.72rem', letterSpacing: '0.08em', marginTop: '0.2rem' }}>{period}</div>
      <div style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: '0.4rem', lineHeight: 1.6 }}>{description}</div>
    </div>
  );
}