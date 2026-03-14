import { motion } from 'framer-motion';

interface SectionHeaderProps {
  num: string;
  title: string;
}

export default function SectionHeader({ num, title }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3.5rem' }}
    >
      <span style={{ fontSize: '0.7rem', color: 'var(--neon)', letterSpacing: '0.15em' }}>{num}</span>
      <h2 style={{
        fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)', whiteSpace: 'nowrap',
      }}>
        {title}
      </h2>
      <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </motion.div>
  );
}