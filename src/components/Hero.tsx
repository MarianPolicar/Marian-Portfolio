import { motion } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { skills, stats } from '../data/portfolio';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' as Easing },
});

export default function Hero() {
  return (
    <section
      id="hero"
      data-section="hero"
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '8rem 4rem 5rem',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 0.5, 0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,255,179,0.09) 0%, transparent 70%)',
          right: -120, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.3, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, delay: 2, ease: 'easeInOut' }}
        style={{
          position: 'absolute', width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(123,92,255,0.09) 0%, transparent 70%)',
          left: -80, bottom: '10%', pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
        <motion.div {...fadeUp(0)}>
          <span style={{
            display: 'inline-block', fontSize: '0.72rem', letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--neon)', border: '1px solid var(--neon)',
            padding: '0.3rem 0.9rem', borderRadius: 2, marginBottom: '2rem',
          }}>
            Available for Work
          </span>
        </motion.div>

        <motion.h1 {...fadeUp(0.1)} style={{
          fontFamily: 'Syne, sans-serif', fontSize: 'clamp(3rem, 7vw, 7rem)',
          fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.04em', color: 'var(--text)',
        }}>
          Marian Grace<br />
          <span style={{ color: 'transparent', WebkitTextStroke: '1.5px var(--neon)' }}>Policar</span>
        </motion.h1>

        <motion.p {...fadeUp(0.15)} style={{
          marginTop: '1.2rem', fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(1rem, 2vw, 1.3rem)', fontWeight: 600,
          color: 'var(--neon2)', letterSpacing: '0.05em',
        }}>
          Web Developer
        </motion.p>

        <motion.p {...fadeUp(0.2)} style={{ marginTop: '1rem', color: 'var(--muted)', maxWidth: 560, lineHeight: 1.8 }}>
          Building responsive, scalable web applications with TypeScript and React.
          Experienced in component-based architecture, UI development, and database integration.
        </motion.p>

        <motion.div {...fadeUp(0.3)} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '2rem' }}>
          {skills.map((s) => (
            <motion.span
              key={s}
              whileHover={{ scale: 1.05, borderColor: 'var(--neon)', color: 'var(--neon)' }}
              style={{
                fontSize: '0.72rem', letterSpacing: '0.1em',
                background: 'rgba(0,255,179,0.07)', border: '1px solid rgba(0,255,179,0.2)',
                color: 'rgba(0,255,179,0.8)', padding: '0.3rem 0.9rem',
                borderRadius: 100, textTransform: 'uppercase', cursor: 'default',
                transition: 'all 0.2s',
              }}
            >
              {s}
            </motion.span>
          ))}
        </motion.div>

        <motion.div {...fadeUp(0.4)} style={{ display: 'flex', gap: '1rem', marginTop: '3rem', flexWrap: 'wrap' }}>
          <motion.a
            href="mailto:policar.m0411@gmail.com"
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0,255,179,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              textDecoration: 'none', fontFamily: 'DM Mono, monospace',
              fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.85rem 2rem', borderRadius: 3,
              background: 'var(--neon)', color: '#080b10', fontWeight: 600,
            }}
          >
            ✉ Contact Me
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, borderColor: 'var(--neon)', color: 'var(--neon)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              textDecoration: 'none', fontFamily: 'DM Mono, monospace',
              fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.85rem 2rem', borderRadius: 3,
              background: 'transparent', color: 'var(--text)',
              border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.25s',
            }}
          >
            View Projects
          </motion.a>
        </motion.div>

        <motion.div
          {...fadeUp(0.5)}
          style={{
            display: 'flex', gap: '3rem', marginTop: '4rem',
            paddingTop: '2.5rem', borderTop: '1px solid var(--border)', flexWrap: 'wrap',
          }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, color: 'var(--neon)' }}>
                {s.num}
              </div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '0.2rem' }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}