import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { usePosts } from '../hooks/useBlog';
import { useAuth } from '../hooks/useAuth';
import { DEMO_POSTS, shouldShowDemoPosts } from '../data/blogs';
import BlogCard from '../components/blog/BlogCard';
import { AlertCircle, PenSquare } from 'lucide-react';

export default function Blog() {
  const { data: posts, isFetching, isError } = usePosts();
  const { isAdmin } = useAuth();

  const showDemo = shouldShowDemoPosts(posts);
  const displayPosts = showDemo ? DEMO_POSTS : posts!;

  return (
    <motion.div className="page-shell">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container-inner"
      >
        <motion.div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 page-header">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="font-mono text-sm page-header-label" style={{ color: 'var(--neon-cyan)' }}>
              // KNOWLEDGE BASE
            </p>
            <h1 className="font-orb text-4xl md:text-5xl font-black gradient-text page-header-title">
              Blog
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Technical articles, tutorials, and engineering insights.
            </p>
          </motion.div>
          {isAdmin && (
            <Link to="/admin/write" className="btn-primary w-fit">
              <PenSquare size={16} /> New Post
            </Link>
          )}
        </motion.div>

        {showDemo && (
          <motion.div
            className="alert-box flex items-center gap-3 mb-8"
            style={{ background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', color: '#ffb800' }}
          >
            <AlertCircle size={16} />
            {isError
              ? 'Showing sample posts — configure Firebase in .env for a live blog.'
              : 'Showing sample posts for preview. Publish posts in Firebase to replace these.'}
            {isFetching && (
              <span className="ml-auto font-mono text-xs opacity-80">syncing…</span>
            )}
          </motion.div>
        )}

        <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {displayPosts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
