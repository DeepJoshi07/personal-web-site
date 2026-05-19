import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ParticleCanvas from '../components/home/ParticleCanvas';
import HeroSection from '../components/home/HeroSection';
import SkillsGrid from '../components/home/SkillsGrid';
import { ProjectCard } from '../components/projects/ProjectCard';
import BlogCard from '../components/blog/BlogCard';
import { PROJECTS } from '../data/projects';
import { DEMO_POSTS, shouldShowDemoPosts } from '../data/blogs';
import { usePosts } from '../hooks/useBlog';
import { ArrowRight, Zap, Globe, Brain } from 'lucide-react';


const STATS = [
  { label: 'Technologies', value: '43+', icon: Zap },
  { label: 'Projects Built', value: '20+', icon: Globe },
  { label: 'AI Systems', value: '8+', icon: Brain },
];

const HOME_BLOG_COUNT = 3;

export default function Home() {
  const featured = PROJECTS.filter(p => p.featured);
  const { data: posts } = usePosts();
  const showDemo = shouldShowDemoPosts(posts);
  const allPosts = showDemo ? DEMO_POSTS : (posts ?? []);
  const latestPosts = allPosts.slice(0, HOME_BLOG_COUNT);

  return (
    <div className="scanlines">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: '100vh' }}>
        <ParticleCanvas />
        {/* Radial glow behind hero */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,255,136,0.08) 0%, transparent 70%)' }} />
        <HeroSection />
      </section>

      {/* Stats */}
      <section className="section-block-sm" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-dim)', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="container-inner">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STATS.map(({ label, value, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
                  <Icon size={20} style={{ color: 'var(--neon-green)' }} />
                </div>
                <div className="font-orb text-4xl font-black neon-text mb-1">{value}</div>
                <div className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <SkillsGrid />

      {/* Featured Projects */}
      <section className="section-block">
        <div className="container-inner">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between page-header"
          >
            <div>
              <p className="font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>// FEATURED WORK</p>
              <h2 className="font-orb text-3xl md:text-4xl font-bold gradient-text">
                Selected Projects
              </h2>
            </div>
            <Link to="/projects" className="btn-secondary hidden md:flex">
              All Projects <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link to="/projects" className="btn-secondary">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      {latestPosts.length > 0 && (
        <section className="section-block" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-dim)' }}>
          <motion.div className="container-inner">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-end justify-between page-header"
            >
              <motion.div>
                <p className="font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>// KNOWLEDGE BASE</p>
                <h2 className="font-orb text-3xl md:text-4xl font-bold gradient-text">
                  Latest from the Blog
                </h2>
              </motion.div>
              <Link to="/blog" className="btn-secondary hidden md:flex">
                All Posts <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </motion.div>

            <motion.div className="text-center mt-8 md:hidden">
              <Link to="/blog" className="btn-secondary">
                View All Posts <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* CTA */}
      <section className="section-block" style={{ background: 'var(--bg-base)', borderTop: '1px solid var(--border-dim)' }}>
        <div className="container-inner text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-sm mb-4" style={{ color: 'var(--neon-cyan)' }}>// INITIATE CONTACT</p>
            <h2 className="font-orb text-3xl md:text-4xl font-bold mb-6 gradient-text">
              Let's Build Something Epic
            </h2>
            <p className="mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
              Open for freelance projects, collaborations, and full-time opportunities.
              Let's turn your vision into code.
            </p>
            <a href="mailto:deepjoshi.dev@gmail.com" className="btn-primary text-lg px-8 py-4">
              Get In Touch <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
