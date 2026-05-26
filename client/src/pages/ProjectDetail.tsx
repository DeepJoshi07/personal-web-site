import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import YouTubeEmbed from '../components/projects/YouTubeEmbed';
import ImageGallery from '../components/projects/ImageGallery';
import { ArrowLeft, ExternalLink, Loader2, Edit } from 'lucide-react';
import { useProject } from '../hooks/useProjects';
import { useAuth } from '../hooks/useAuth';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: projectFromDb, isLoading } = useProject(id || '');
  const { isAdmin } = useAuth();

  const staticProject = id ? PROJECTS.find(p => p.id === id) : undefined;
  const project = projectFromDb ?? staticProject;

  if (isLoading && !project) {
    return (
      <div className="flex items-center justify-center page-shell" style={{ minHeight: '60vh' }}>
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--neon-green)' }} />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="page-shell text-center">
        <p className="font-orb text-2xl mb-4" style={{ color: 'var(--neon-pink)' }}>Project not found</p>
        <Link to="/projects" className="btn-primary">Back to Projects</Link>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="container-inner">
        {/* Back and Edit Header Row */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-mono text-sm transition-colors hover:text-white"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft size={16} /> Back to Projects
          </motion.button>
          {isAdmin && (
            <Link
              to={`/admin/edit-project/${project.id}`}
              className="flex items-center gap-1.5 font-mono text-sm px-3.5 py-1.5 rounded transition-all"
              style={{
                background: 'rgba(0,255,255,0.06)',
                border: '1px solid rgba(0,255,255,0.3)',
                color: 'var(--neon-cyan)',
              }}
            >
              <Edit size={14} /> Edit Project
            </Link>
          )}
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {project.featured && (
            <span className="badge badge-cyan mb-3 inline-flex">FEATURED PROJECT</span>
          )}
          <h1 className="font-orb text-3xl md:text-5xl font-black gradient-text mb-4">
            {project.title}
          </h1>
          <p className="text-lg" style={{ color: 'var(--text-muted)', maxWidth: '700px' }}>
            {project.shortDesc}
          </p>
        </motion.div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map(tag => (
            <span key={tag} className="badge badge-green">{tag}</span>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-8">
            {/* YouTube */}
            {project.youtubeId && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="font-orb text-xl font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // Project Demo
                </h2>
                <YouTubeEmbed videoId={project.youtubeId} title={project.title} />
              </motion.div>
            )}

            {/* Description */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 className="font-orb text-xl font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                // Overview
              </h2>
              <div className="rounded-lg card-body card-bg">
                {project.fullDesc.split('\n\n').map((para, i) => (
                  <p key={i} className="mb-4 last:mb-0 leading-relaxed" style={{ color: '#c0c7d4' }}>
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            {project.images && project.images.length > 0 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                <h2 className="font-orb text-xl font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // Screenshots
                </h2>
                <ImageGallery images={project.images} title={project.title} />
              </motion.div>
            )}

            {/* Links */}
            {(project.githubUrl || project.liveUrl) && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="card-body rounded-lg card-bg"
              >
                <h2 className="font-orb text-xl font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // Links
                </h2>
                <div className="space-y-3">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="btn-primary w-full justify-center">
                      <GithubIcon size={16} /> View Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                      className="btn-secondary w-full justify-center">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
