import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';
import { SKILLS } from '../data/skills';
import ProfileImage from "../assets/portfolio.jpeg"

// Brand icons as inline SVGs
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

const CAREER = [
  {
    year: '2024–Present',
    role: 'Senior Full-Stack Engineer',
    company: 'TechNova Labs',
    desc: 'Leading development of AI-powered SaaS products. Architecting microservices on AWS. Mentoring a team of 6 engineers.',
    color: 'var(--neon-green)',
  },
  {
    year: '2022–2024',
    role: 'Full-Stack Developer',
    company: 'CodeCraft Agency',
    desc: 'Built 15+ client web apps using React, Node.js, and PostgreSQL. Introduced GraphQL API layer reducing over-fetching by 60%.',
    color: 'var(--neon-cyan)',
  },
  {
    year: '2021–2022',
    role: 'Backend Developer',
    company: 'DataStream Inc.',
    desc: 'Developed Python FastAPI services for real-time data pipelines. Integrated Redis caching achieving 10× performance improvement.',
    color: 'var(--neon-pink)',
  },
  {
    year: '2020–2021',
    role: 'Junior Developer',
    company: 'StartupHub',
    desc: 'Built React Native mobile apps for iOS and Android. First exposure to Firebase, Docker, and CI/CD pipelines.',
    color: 'var(--neon-green)',
  },
];

const CATEGORIES = [...new Set(SKILLS.map(s => s.category))];

export default function About() {
  return (
    <motion.div className="page-shell">
      <div className="container-inner">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <p className="font-mono text-sm page-header-label" style={{ color: 'var(--neon-cyan)' }}>// ABOUT ME</p>
          <h1 className="font-orb text-4xl md:text-5xl font-black gradient-text">
            The Engineer Behind the Code
          </h1>
        </motion.div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-20">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl"
                style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,255,136,0.2) 0%, transparent 70%)', transform: 'scale(1.1)' }} />
              <div className="relative rounded-2xl overflow-hidden neon-border float">
                <img
                  src={ProfileImage}
                  alt="Developer Portrait — Cyberpunk AI workspace"
                  className="w-full object-cover"
                  style={{ maxHeight: '480px' }}
                />
                {/* Scanline overlay */}
                <div className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to bottom, transparent 50%, rgba(0,255,136,0.03) 50%)',
                    backgroundSize: '100% 4px',
                    pointerEvents: 'none',
                  }} />
              </div>
              {/* Status badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,255,136,0.3)' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--neon-green)', boxShadow: '0 0 6px var(--neon-green)' }} />
                <span className="font-mono text-xs" style={{ color: 'var(--neon-green)' }}>Available for hire</span>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3 flex flex-col justify-center"
          >
            <h2 className="font-orb text-2xl font-bold mb-6" style={{ color: 'var(--neon-green)' }}>
              Full-Stack Developer & AI Engineer
            </h2>
            <div className="space-y-4 mb-8" style={{ color: '#c0c7d4', lineHeight: '1.8' }}>
              <p>
                I'm a passionate software engineer with 4+ years of experience building scalable, 
                production-grade applications. My journey started with web fundamentals and evolved into 
                architecting distributed systems, AI pipelines, and everything in between.
              </p>
              <p>
                I specialize in the <span style={{ color: 'var(--neon-green)' }}>full JavaScript/TypeScript ecosystem</span> — 
                React, Next.js, Node.js, and React Native — paired with a deep love for 
                <span style={{ color: 'var(--neon-cyan)' }}> Python and AI engineering</span> using 
                LangChain, LangGraph, FastAPI, and RAG architectures.
              </p>
              <p>
                When I'm not coding, I'm contributing to open source, writing technical blog posts, 
                or exploring the latest in AI research. I believe great software is both 
                <span style={{ color: 'var(--neon-pink)' }}> technically excellent and deeply human-centered</span>.
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { Icon: GithubIcon,   href: 'https://github.com/DeepJoshi07',      label: 'GitHub' },
                { Icon: LinkedinIcon, href: 'https://linkedin.com/in/deepjoshi07', label: 'LinkedIn' },
                { Icon: XIcon,        href: 'https://x.com/deepjoshi_dev',         label: '' },
                { Icon: Mail,         href: 'mailto:deepjoshi.dev@gmail.com',      label: 'Email' },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="btn-secondary btn-sm">
                  <Icon size={16} /> {label}
                </a>
              ))}
            </div>
            <a href="/resume.pdf" download className="btn-primary w-fit">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        </div>

        {/* Skills by Category */}
        <section className="mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>// SKILL MATRIX</p>
            <h2 className="font-orb text-3xl font-bold gradient-text mb-10">Technical Expertise</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, ci) => {
              const catSkills = SKILLS.filter(s => s.category === cat);
              const colorClass = ci % 3 === 0 ? 'badge-green' : ci % 3 === 1 ? 'badge-cyan' : 'badge-pink';
              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.1 }}
                  className="card-body-sm rounded-lg card-bg"
                >
                  <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)', letterSpacing: '0.1em' }}>
                    // {cat.toUpperCase()}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {catSkills.map(s => (
                      <span key={s.name} className={`badge ${colorClass}`}>{s.name}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Career Timeline */}
        <section>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>// CAREER TIMELINE</p>
            <h2 className="font-orb text-3xl font-bold gradient-text mb-12">Experience</h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px md:left-1/2"
              style={{ background: 'linear-gradient(to bottom, var(--neon-green), var(--neon-cyan), var(--neon-pink))' }} />

            <div className="space-y-10">
              {CAREER.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`relative flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start gap-6`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-10 mt-1"
                    style={{ background: item.color, boxShadow: `0 0 12px ${item.color}` }} />

                  {/* Card */}
                  <div className={`ml-12 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                    <div className="card-body-sm rounded-lg card-bg" style={{ borderLeft: `3px solid ${item.color}` }}>
                      <span className="font-mono text-xs mb-1 block" style={{ color: item.color }}>
                        {item.year}
                      </span>
                      <h3 className="font-orb font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>
                        {item.role}
                      </h3>
                      <p className="font-semibold text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
                        {item.company}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: '#9ca3af' }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
