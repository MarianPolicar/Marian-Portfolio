import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#events', label: 'Events' },
  { href: '#certifications', label: 'Certs' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = document.querySelectorAll<HTMLElement>('[data-section]');
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 220) setActive(s.dataset.section ?? '');
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.2rem 4rem',
        background: scrolled ? 'rgba(6,8,16,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,255,180,0.08)' : '1px solid transparent',
        transition: 'background 0.5s, border-color 0.5s, backdrop-filter 0.5s',
      }}
    >
      <motion.a
        href="#hero"
        whileHover={{ scale: 1.05 }}
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.15rem', color: 'var(--neon)', textDecoration: 'none', letterSpacing: '-0.01em', position: 'relative' }}
      >
        MGP.
        <motion.span
          layoutId="logo-dot"
          style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 1, background: 'var(--neon)', opacity: 0.4, borderRadius: 2 }}
        />
      </motion.a>

      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
        {links.map((l) => {
          const isActive = active === l.href.slice(1);
          return (
            <li key={l.href} style={{ position: 'relative' }}>
              <motion.a
                href={l.href}
                whileHover={{ color: 'var(--neon)' }}
                style={{
                  color: isActive ? 'var(--neon)' : 'var(--muted)',
                  textDecoration: 'none', fontSize: '0.75rem',
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  transition: 'color 0.2s', display: 'block', padding: '0.2rem 0',
                }}
              >
                {l.label}
              </motion.a>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 1, background: 'var(--neon)', borderRadius: 2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </li>
          );
        })}
      </ul>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="hamburger"
        style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1.4rem' }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(6,8,16,0.97)', listStyle: 'none',
              margin: 0, padding: '1.5rem 2rem', display: 'flex',
              flexDirection: 'column', gap: '1.2rem',
              borderBottom: '1px solid var(--border)',
            }}
          >
            {links.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <a href={l.href} onClick={() => setMenuOpen(false)}
                  style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {l.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}