import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/projects/ProjectCard';
import { PROJECTS } from '../data/projects';
import { Filter } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';

export default function Projects() {
  const [activeTag, setActiveTag] = useState('All');
  const [search, setSearch] = useState('');
  const { data: projectsFromDb } = useProjects();

  // Merge dynamic projects from Firestore with static projects, avoiding duplicates
  const allProjects = projectsFromDb && projectsFromDb.length > 0
    ? [...projectsFromDb, ...PROJECTS.filter(sp => !projectsFromDb.some(dp => dp.id === sp.id))]
    : PROJECTS;

  const allTags = ['All', ...Array.from(new Set(allProjects.flatMap(p => p.tags || []))).sort()];

  const filtered = allProjects.filter(p => {
    const matchTag = activeTag === 'All' || p.tags.includes(activeTag);
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchTag && matchSearch;
  });

  return (
    <motion.div className="page-shell">
      <div className="container-inner">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <p className="font-mono text-sm page-header-label" style={{ color: 'var(--neon-cyan)' }}>// PROJECT ARCHIVE</p>
          <h1 className="font-orb text-4xl md:text-5xl font-black gradient-text page-header-title">
            My Projects
          </h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
            A collection of systems, tools, and experiments built at the intersection of engineering and innovation.
          </p>
        </motion.div>

        {/* Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="flex-1 px-4 py-3 rounded font-mono text-sm outline-none"
            style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border-dim)',
              color: 'var(--text-primary)',
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
            onBlur={e => { e.target.style.borderColor = 'var(--border-dim)'; }}
          />
        </div>

        {/* Tag Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          <span className="flex items-center gap-1 font-mono text-xs mr-2" style={{ color: 'var(--text-muted)' }}>
            <Filter size={12} /> Filter:
          </span>
          {allTags.slice(0, 15).map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className="badge transition-all"
              style={{
                background: activeTag === tag ? 'rgba(0,255,136,0.15)' : 'transparent',
                borderColor: activeTag === tag ? 'var(--neon-green)' : 'var(--border-dim)',
                color: activeTag === tag ? 'var(--neon-green)' : 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16" style={{ color: 'var(--text-muted)' }}>
            <p className="font-mono">No projects match your filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
