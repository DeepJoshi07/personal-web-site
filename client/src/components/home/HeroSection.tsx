import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import ProfileImage from "../../assets/portfolio.png"

const TITLES = [
  'Full-Stack Developer',
  'AI Engineer',
  'System Architect',
  'Open Source Contributor',
];

export default function HeroSection() {
  return (
    <div className="hero-inner">
      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-8"
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: 'var(--neon-green)', boxShadow: '0 0 8px var(--neon-green)' }}
        />
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          {'>'} SYSTEM ONLINE — READY TO BUILD
        </span>
      </motion.div>

      {/* Profile image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative mb-8"
        style={{ willChange: 'transform' }}
      >
        {/* Outer glow rings */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(0,255,136,0.3) 0%, transparent 70%)',
            transform: 'scale(1.4)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full spin-slow"
          style={{
            border: '1px dashed rgba(0,255,136,0.3)',
            transform: 'scale(1.2)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full spin-slow"
          style={{
            border: '1px dashed rgba(0,229,255,0.2)',
            transform: 'scale(1.35)',
            animationDirection: 'reverse',
            animationDuration: '15s',
          }}
        />
        {/* Portrait */}
        <div
          className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden float"
          style={{
            border: '2px solid var(--neon-green)',
            boxShadow: '0 0 30px rgba(0,255,136,0.4), 0 0 60px rgba(0,255,136,0.15)',
          }}
        >
          <img
            src={ProfileImage}
            alt="Deep Joshi — Full-Stack & AI Engineer"
            className="w-full h-full object-cover object-top"
            style={{ transform: 'translateZ(0)', willChange: 'transform' }}
          />
          {/* Scanline */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'linear-gradient(to bottom, transparent 50%, rgba(0,255,136,0.04) 50%)',
              backgroundSize: '100% 4px',
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* Online indicator */}
        <div
          className="absolute bottom-2 right-2 w-4 h-4 rounded-full"
          style={{
            background: 'var(--neon-green)',
            border: '2px solid var(--bg-base)',
            boxShadow: '0 0 8px var(--neon-green)',
          }}
        />
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-orb font-black mb-3 glitch"
        style={{
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          lineHeight: 1.05,
          color: 'var(--neon-green)',
          textShadow: '0 0 40px rgba(0,255,136,0.5), 0 0 80px rgba(0,255,136,0.2)',
        }}
      >
        DEEP
        <span style={{ color: 'var(--neon-cyan)', textShadow: '0 0 40px rgba(0,229,255,0.5)' }}>
          {' '}JOSHI
        </span>
      </motion.h1>

      {/* Animated title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <AnimatedTitles titles={TITLES} />
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="max-w-2xl mb-10 leading-relaxed"
        style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}
      >
        Architecting scalable systems at the intersection of{' '}
        <span style={{ color: 'var(--neon-green)' }}>AI</span>,{' '}
        <span style={{ color: 'var(--neon-cyan)' }}>cloud infrastructure</span>, and{' '}
        <span style={{ color: 'var(--neon-pink)' }}>full-stack engineering</span>.
        43+ technologies. Infinite possibilities.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="flex flex-wrap gap-4 justify-center"
      >
        <Link to="/projects" className="btn-primary">
          View Projects <ArrowRight size={16} />
        </Link>
        <Link to="/about" className="btn-secondary">
          About Me <Terminal size={16} />
        </Link>
        <a
          href="/resume.pdf"
          className="flex items-center gap-2 font-mono text-sm"
          style={{
            color: 'var(--text-muted)',
            borderBottom: '1px solid var(--border-dim)',
            paddingBottom: '2px',
          }}
          download
        >
          <Download size={14} /> Resume
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
        style={{ color: 'var(--text-muted)' }}
      >
        <span className="font-mono text-xs">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, var(--neon-green), transparent)' }}
        />
      </motion.div>
    </div>
  );
}

function AnimatedTitles({ titles }: { titles: string[] }) {
  return (
    <div style={{ height: '2rem', overflow: 'hidden' }}>
      <motion.div
        animate={{ y: titles.map((_, i) => `-${i * 2}rem`) }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
      >
        {[...titles, titles[0]].map((t, i) => (
          <div
            key={i}
            className="font-mono font-semibold"
            style={{
              height: '2rem',
              color: 'var(--neon-cyan)',
              fontSize: '1rem',
              letterSpacing: '0.1em',
            }}
          >
            {'<'} {t} {'/>'}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
