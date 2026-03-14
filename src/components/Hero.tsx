import { motion, useScroll, useTransform } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { useRef } from 'react';
import { skills, stats } from '../data/portfolio';

const ease = [0.16, 1, 0.3, 1] as Easing;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      data-section="hero"
      ref={ref}
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '8rem 4rem 5rem',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Animated background grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(0,255,179,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,179,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
      }} />

      {/* Glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.3, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,255,179,0.07) 0%, transparent 65%)',
          right: -200, top: '40%', transform: 'translateY(-50%)', pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.15, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, delay: 3, ease: 'easeInOut' }}
        style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(123,92,255,0.08) 0%, transparent 65%)',
          left: -150, bottom: '5%', pointerEvents: 'none',
        }}
      />

      <motion.div style={{ y, opacity, maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* Tag */}
        <motion.div {...fadeUp(0)}>
          <motion.span
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,255,179,0.2)' }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--neon)', border: '1px solid rgba(0,255,179,0.3)',
              padding: '0.35rem 1rem', borderRadius: 2, marginBottom: '2.5rem',
              background: 'rgba(0,255,179,0.04)',
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--neon)', display: 'inline-block' }}
            />
            Available for Work
          </motion.span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.1)}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(3.2rem, 8vw, 8rem)',
            fontWeight: 800, lineHeight: 0.92,
            letterSpacing: '-0.04em', color: 'var(--text)',
          }}
        >
          Marian Grace
          <br />
          <span style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px var(--neon)',
            filter: 'drop-shadow(0 0 20px rgba(0,255,179,0.3))',
          }}>
            Policar
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          {...fadeUp(0.2)}
          style={{
            marginTop: '1.4rem', fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontWeight: 600,
            color: 'var(--neon2)', letterSpacing: '0.08em',
          }}
        >
          Web Developer
        </motion.p>

        {/* Bio */}
        <motion.p {...fadeUp(0.25)} style={{ marginTop: '1rem', color: 'var(--muted)', maxWidth: 520, lineHeight: 1.85, fontSize: '0.9rem' }}>
          Building responsive, scalable web applications with TypeScript and React.
          Experienced in component-based architecture, UI development, and database integration.
        </motion.p>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '2rem' }}
        >
          {skills.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.04, duration: 0.4 }}
              whileHover={{ scale: 1.08, color: '#fff', borderColor: 'var(--neon)', background: 'rgba(0,255,179,0.12)' }}
              style={{
                fontSize: '0.68rem', letterSpacing: '0.1em',
                background: 'rgba(0,255,179,0.05)', border: '1px solid rgba(0,255,179,0.15)',
                color: 'rgba(0,255,179,0.75)', padding: '0.3rem 0.85rem',
                borderRadius: 100, textTransform: 'uppercase', cursor: 'default',
                transition: 'all 0.2s',
              }}
            >
              {s}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: '1rem', marginTop: '3rem', flexWrap: 'wrap' }}>
          <motion.a
            href="mailto:policar.m0411@gmail.com"
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(0,255,179,0.35)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              textDecoration: 'none', fontFamily: 'DM Mono, monospace',
              fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.9rem 2.2rem', borderRadius: 3,
              background: 'var(--neon)', color: '#060810', fontWeight: 600,
              transition: 'box-shadow 0.3s',
            }}
          >
            ✉ Contact Me
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, borderColor: 'rgba(0,255,179,0.5)', color: 'var(--neon)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              textDecoration: 'none', fontFamily: 'DM Mono, monospace',
              fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.9rem 2.2rem', borderRadius: 3,
              background: 'transparent', color: 'var(--text)',
              border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.25s',
            }}
          >
            View Projects ↓
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.65)}
          style={{
            display: 'flex', gap: '3.5rem', marginTop: '4.5rem',
            paddingTop: '2.5rem', borderTop: '1px solid rgba(0,255,179,0.08)', flexWrap: 'wrap',
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: 'var(--neon)', lineHeight: 1 }}>
                {s.num}
              </div>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '0.4rem' }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}