import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

interface ProjectCardProps {
  project: typeof PROJECTS[0];
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group rounded-lg overflow-hidden card-bg transition-all duration-300"
      style={{ border: '1px solid var(--border-dim)' }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,255,136,0.4)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(0,255,136,0.1)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-dim)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '200px' }}>
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
          style={{ background: 'rgba(5,5,16,0.8)' }}>
          <Link to={`/projects/${project.id}`} className="btn-primary btn-sm">
            View Details
          </Link>
        </div>
        {project.featured && (
          <div className="absolute top-3 left-3">
            <span className="badge badge-cyan font-orb" style={{ fontSize: '0.65rem' }}>FEATURED</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="card-body-sm">
        <h3 className="font-orb font-bold text-lg mb-2 group-hover:text-green-400 transition-colors"
          style={{ color: 'var(--text-primary)' }}>
          {project.title}
        </h3>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {project.shortDesc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map(tag => (
            <span key={tag} className="badge badge-green badge-sm">
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="badge badge-pink badge-sm">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-3" style={{ borderTop: '1px solid var(--border-dim)' }}>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 font-mono text-xs transition-all duration-200 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.5)] origin-left"
            style={{ color: 'var(--text-muted)' }}>
            <GithubIcon size={14} /> Code
          </a>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 font-mono text-xs transition-all duration-200 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_8px_var(--neon-cyan)] origin-left"
            style={{ color: 'var(--neon-cyan)' }}>
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
