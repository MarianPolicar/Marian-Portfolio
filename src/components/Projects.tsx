import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { projects } from '../data/portfolio';
import type { Project } from '../types';

export default function Projects() {
  return (
    <section id="projects" data-section="projects" style={{ padding: '8rem 4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="02" title="Projects" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <motion.a
            href="https://github.com/MarianPolicar?tab=repositories"
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.04, borderColor: 'rgba(0,255,179,0.4)', color: 'var(--neon)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              textDecoration: 'none', fontFamily: 'DM Mono, monospace',
              fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.9rem 2.2rem', borderRadius: 3,
              background: 'transparent', color: 'var(--muted)',
              border: '1px solid rgba(255,255,255,0.08)', transition: 'all 0.3s',
            }}
          >
            View More on GitHub →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const links = [
    { label: '↗ Live', href: project.liveUrl },
    { label: '⌥ Code', href: project.codeUrl },
  ].filter((l) => l.href && l.href.trim() !== '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as any }}
      whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,179,0.2)' }}
      style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 8, overflow: 'hidden',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Emoji banner with gradient overlay */}
      <div style={{
        width: '100%', aspectRatio: '16/7', position: 'relative',
        background: 'linear-gradient(135deg, #0a0f1a 0%, #0d1a2e 50%, #0a1520 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3.5rem', borderBottom: '1px solid var(--border)', flexShrink: 0,
        overflow: 'hidden',
      }}>
        {/* Subtle grid inside card */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.4,
          backgroundImage: 'linear-gradient(rgba(0,255,179,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,179,0.05) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />
        <motion.span
          whileHover={{ scale: 1.2, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
          style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))' }}
        >
          {project.emoji}
        </motion.span>
        {project.featured && (
          <span style={{
            position: 'absolute', top: '0.8rem', left: '0.8rem',
            fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'var(--neon)', background: 'rgba(0,255,179,0.08)',
            border: '1px solid rgba(0,255,179,0.2)', padding: '0.2rem 0.6rem', borderRadius: 2,
            zIndex: 1,
          }}>
            Featured
          </span>
        )}
      </div>

      <div style={{ padding: '1.8rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, marginBottom: '0.7rem' }}>
          {project.title}
        </div>

        <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.4rem', flex: 1 }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {project.stack.map((s) => (
            <motion.span
              key={s}
              whileHover={{ color: 'var(--text)', borderColor: 'rgba(255,255,255,0.2)' }}
              style={{
                fontSize: '0.62rem', letterSpacing: '0.1em',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                color: 'var(--muted)', padding: '0.2rem 0.65rem',
                borderRadius: 2, textTransform: 'uppercase', transition: 'all 0.2s',
              }}
            >
              {s}
            </motion.span>
          ))}
        </div>

        {links.length > 0 && (
          <div style={{ display: 'flex', gap: '0.7rem' }}>
            {links.map((l) => (
              <motion.a
                key={l.label}
                href={l.href}
                target="_blank" rel="noopener noreferrer"
                whileHover={{ background: 'rgba(0,207,255,0.1)', color: '#fff', borderColor: 'rgba(0,207,255,0.4)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none', color: 'var(--neon2)',
                  border: '1px solid rgba(0,207,255,0.18)', padding: '0.4rem 1rem',
                  borderRadius: 3, transition: 'all 0.2s',
                }}
              >
                {l.label}
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}