import { motion } from 'framer-motion';

interface SectionHeaderProps {
  num: string;
  title: string;
}

export default function SectionHeader({ num, title }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as any }}
      style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '4rem' }}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          fontSize: '0.68rem', color: 'var(--neon)', letterSpacing: '0.2em',
          fontFamily: 'DM Mono, monospace', border: '1px solid rgba(0,255,179,0.2)',
          padding: '0.2rem 0.6rem', borderRadius: 2,
        }}
      >
        {num}
      </motion.span>
      <h2 style={{
        fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
        fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)', whiteSpace: 'nowrap',
      }}>
        {title}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as any }}
        style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(0,255,179,0.3), transparent)', transformOrigin: 'left' }}
      />
    </motion.div>
  );
}