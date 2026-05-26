import { Link } from 'react-router-dom';
import { Mail, Terminal } from 'lucide-react';

// Brand icons as inline SVGs (lucide-react v1.x dropped social brand icons)
const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIAL_LINKS = [
  { Icon: GithubIcon,   href: 'https://github.com/DeepJoshi07',      label: 'GitHub' },
  { Icon: LinkedinIcon, href: 'https://linkedin.com/in/deepjoshi07', label: 'LinkedIn' },
  { Icon: XIcon,        href: 'https://x.com/deepjoshi_dev',         label: 'X (Twitter)' },
  { Icon: Mail,         href: 'mailto:deepjoshi.dev@gmail.com',      label: 'Email' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-dim)' }}>
      <div className="container-inner footer-inner">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded flex items-center justify-center"
                style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid #00ff88' }}>
                <Terminal size={14} style={{ color: 'var(--neon-green)' }} />
              </div>
              <span className="font-orb font-bold neon-text">Deep.dev</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Building the future, one commit at a time. Full-stack developer passionate about
              AI, distributed systems, and developer tooling.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-4" style={{ color: 'var(--neon-cyan)' }}>
              // NAVIGATION
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'Projects', path: '/projects' },
                { label: 'About', path: '/about' },
                { label: 'Blog', path: '/blog' },
              ].map(l => (
                <li key={l.path}>
                  <Link to={l.path}
                    className="font-mono text-sm transition-colors hover:text-white"
                    style={{ color: 'var(--text-muted)' }}>
                    &gt; {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-4" style={{ color: 'var(--neon-cyan)' }}>
              // CONNECT
            </h4>
            <div className="flex gap-4 mb-4">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ border: '1px solid var(--border-dim)', color: 'var(--text-muted)' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = 'var(--neon-green)';
                    el.style.color = 'var(--neon-green)';
                    el.style.boxShadow = '0 0 12px rgba(0,255,136,0.3)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = 'var(--border-dim)';
                    el.style.color = 'var(--text-muted)';
                    el.style.boxShadow = 'none';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              deepjoshi.dev@gmail.com
            </p>
          </div>
        </div>

        <div className="section-divider" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} deepjoshi.dev All systems operational.
          </p>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            Built with <span style={{ color: 'var(--neon-green)' }}>React</span> +{' '}
            <span style={{ color: 'var(--neon-cyan)' }}>TypeScript</span> +{' '}
            <span style={{ color: 'var(--neon-pink)' }}>Firebase</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
