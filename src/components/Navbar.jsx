import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Navbar — sticky top navigation bar.
 * Props: none (all data is internal; update NAV_LINKS to your sections).
 */

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

/* ─── SVG Social Icons ────────────────────────────────────────── */
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─── Sun Icon ─────────────────────────────────────────────────── */
function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

/* ─── Moon Icon ────────────────────────────────────────────────── */
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

/* ─── Theme Toggle Button ──────────────────────────────────────── */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <button
      id="theme-toggle"
      className="theme-toggle-btn"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: isLight ? 'rotate(0deg) scale(1)' : 'rotate(-25deg) scale(0.9)',
          transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {isLight ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrolledStyle = scrolled
    ? {
        backgroundColor: theme === 'light'
          ? 'rgba(244, 244, 252, 0.88)'
          : 'rgba(19, 19, 21, 0.80)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: `1px solid var(--navbar-scrolled-border)`,
        boxShadow: theme === 'light'
          ? '0 4px 24px rgba(79, 82, 209, 0.08)'
          : '0 4px 24px rgba(0, 0, 0, 0.20)',
      }
    : {};

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-20 py-4 transition-all duration-500"
      style={scrolledStyle}
    >
      {/* Logo / Name */}
      <a
        href="#"
        className="font-heading font-bold tracking-tight text-on-surface hover:text-primary transition-colors duration-300"
        style={{ fontSize: '20px', letterSpacing: '-0.03em' }}
      >
        BUDDHIMA PORTFOLIO
      </a>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="nav-link text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            style={{ fontSize: '15px' }}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Action Group: Socials + Theme Toggle + Resume */}
      <div className="hidden md:flex items-center gap-4">
        <div
          className="flex items-center gap-4 pr-4 mr-1"
          style={{ borderRight: `1px solid var(--border-subtle)` }}
        >
          <a
            href="https://github.com/Buddhima21"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/buddhima-hewage-4aab3a380/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-on-surface transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          {/* Theme Toggle */}
          <ThemeToggle />
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2 font-mono text-label-caps text-on-surface uppercase tracking-widest transition-all duration-300"
          style={{
            fontSize: '11px',
            letterSpacing: '0.18em',
            border: `1px solid var(--border-soft)`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary)';
            e.currentTarget.style.background = 'var(--hero-btn-secondary-hover-bg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-soft)';
            e.currentTarget.style.background = 'transparent';
          }}
        >
          Resume
        </a>
      </div>

      {/* Mobile hamburger + theme toggle */}
      <div className="md:hidden flex items-center gap-3">
        <ThemeToggle />
        <button
          id="mobile-menu-toggle"
          className="flex flex-col gap-1.5 p-2 text-on-surface"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle mobile menu"
          aria-expanded={mobileOpen}
        >
          <span
            className={`block w-6 h-px bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-px bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-px bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-x-0 top-[65px] md:hidden transition-all duration-500 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        style={{
          backgroundColor: theme === 'light' ? 'rgba(244,244,252,0.97)' : 'rgba(19,19,21,0.97)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: `1px solid var(--navbar-mobile-border)`,
        }}
      >
        <nav className="flex flex-col p-6 gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="text-on-surface-variant hover:text-on-surface text-lg font-medium transition-colors"
            >
              {label}
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-6 py-3 text-center font-mono text-label-caps text-on-surface uppercase tracking-widest"
            style={{ fontSize: '11px', border: `1px solid var(--border-soft)` }}
          >
            Resume
          </a>

          {/* Social Icons in mobile menu */}
          <div
            className="flex items-center justify-center gap-8 mt-4 pt-6"
            style={{ borderTop: `1px solid var(--border-subtle)` }}
          >
            <a
              href="https://github.com/Buddhima21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-on-surface transition-colors duration-300 flex items-center gap-2"
              aria-label="GitHub"
            >
              <GitHubIcon /> <span className="text-sm font-medium">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/buddhima-hewage"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-on-surface transition-colors duration-300 flex items-center gap-2"
              aria-label="LinkedIn"
            >
              <LinkedInIcon /> <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
