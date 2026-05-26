import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { useAuth } from '../../hooks/useAuth';
import { Menu, X, Terminal, LogOut, Shield } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(5,5,16,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,255,136,0.1)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0,255,136,0.05)' : 'none',
      }}
    >
      <div className="container-inner">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded flex items-center justify-center neon-pulse"
              style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid #00ff88' }}
            >
              <Terminal size={16} style={{ color: 'var(--neon-green)' }} />
            </div>
            <span
              className="font-orb font-bold text-lg neon-text"
              style={{ letterSpacing: '0.05em' }}
            >
              Deep<span style={{ color: 'var(--neon-cyan)' }}>.</span>dev
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => {
              const active = location.pathname === link.path ||
                (link.path !== '/' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-mono text-sm transition-all duration-200 relative group"
                  style={{ color: active ? 'var(--neon-green)' : 'var(--text-muted)' }}
                >
                  {active && (
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--neon-green)', boxShadow: '0 0 8px var(--neon-green)' }} />
                  )}
                  <span className="group-hover:text-white transition-colors">{link.label}</span>
                </Link>
              );
            })}
            {isAdmin && (
              <>
                <Link to="/admin/write-project" className="btn-secondary btn-sm" style={{ marginRight: '8px' }}>
                  <Shield size={14} /> New Project
                </Link>
                <Link to="/admin/write" className="btn-primary btn-sm">
                  <Shield size={14} /> Write Post
                </Link>
              </>
            )}
            {user && (
              <button
                onClick={handleLogout}
                className="font-mono text-sm transition-colors flex items-center gap-1"
                style={{ color: 'var(--text-muted)' }}
              >
                <LogOut size={14} /> Logout
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            style={{ color: 'var(--neon-green)' }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="mobile-nav-panel md:hidden"
          style={{ background: 'rgba(5,5,16,0.97)', borderTop: '1px solid rgba(0,255,136,0.1)' }}
        >
          {NAV_LINKS.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className="font-mono text-sm py-2"
              style={{
                color: location.pathname === link.path ? 'var(--neon-green)' : 'var(--text-muted)',
                borderBottom: '1px solid var(--border-dim)',
              }}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <>
              <Link to="/admin/write-project" className="btn-secondary text-center justify-center mb-2">
                <Shield size={14} /> New Project
              </Link>
              <Link to="/admin/write" className="btn-primary text-center justify-center">
                <Shield size={14} /> Write Post
              </Link>
            </>
          )}
          {user && (
            <button
              onClick={handleLogout}
              className="font-mono text-sm text-left flex items-center gap-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <LogOut size={14} /> Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
