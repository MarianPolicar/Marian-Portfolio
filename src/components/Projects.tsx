import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { projects } from '../data/portfolio';
import type { Project } from '../types';

export default function Projects() {
  return (
    <section id="projects" data-section="projects" style={{ padding: '7rem 4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader num="02" title="Projects" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <motion.a
            href="https://github.com/MarianPolicar?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(0,255,179,0.08)' }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 6,
        overflow: 'hidden',
        transition: 'border-color 0.3s',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0,255,179,0.35)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      {/* Emoji banner */}
      <div style={{
        width: '100%', aspectRatio: '16/7',
        background: 'linear-gradient(135deg, #0d1117 0%, #111e2d 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3.5rem', borderBottom: '1px solid var(--border)',
        flexShrink: 0,
      }}>
        {project.emoji}
      </div>

      <div style={{ padding: '1.8rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Top: badge + title */}
        <div style={{ marginBottom: '0.8rem' }}>
          {project.featured && (
            <span style={{
              fontSize: '0.63rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--neon)', background: 'rgba(0,255,179,0.07)',
              border: '1px solid rgba(0,255,179,0.2)', padding: '0.2rem 0.6rem',
              borderRadius: 2, display: 'inline-block', marginBottom: '0.7rem',
            }}>
              Featured
            </span>
          )}
          <div style={{
            fontFamily: 'Syne, sans-serif', fontSize: '1.15rem',
            fontWeight: 700, color: 'var(--text)', lineHeight: 1.3,
          }}>
            {project.title}
          </div>
        </div>

        {/* Description */}
        <p style={{
          fontSize: '0.82rem', color: 'var(--muted)',
          lineHeight: 1.75, marginBottom: '1.4rem', flex: 1,
        }}>
          {project.description}
        </p>

        {/* Stack tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.4rem' }}>
          {project.stack.map((s) => (
            <span key={s} style={{
              fontSize: '0.65rem', letterSpacing: '0.08em',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--muted)', padding: '0.2rem 0.6rem',
              borderRadius: 2, textTransform: 'uppercase',
            }}>
              {s}
            </span>
          ))}
        </div>

        {/* Links */}
        {links.length > 0 && (
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            {links.map((l) => (
              <motion.a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ background: 'rgba(0,207,255,0.08)' }}
                style={{
                  fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none', color: 'var(--neon2)',
                  border: '1px solid rgba(0,207,255,0.2)', padding: '0.35rem 0.9rem',
                  borderRadius: 2, transition: 'all 0.2s',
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