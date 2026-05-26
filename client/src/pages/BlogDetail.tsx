import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePost, formatDate, calcReadTime } from '../hooks/useBlog';
import { getDemoPostBySlug } from '../data/blogs';
import { CommentForm } from '../components/blog/CommentForm';
import { CommentList } from '../components/blog/CommentList';
import { ArrowLeft, Calendar, Clock, Share2, Loader2, Edit } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: post, isLoading } = usePost(slug || '');
  const { isAdmin } = useAuth();

  const demoPost = slug ? getDemoPostBySlug(slug) : undefined;
  const displayPost = post ?? demoPost;
  const isDemoPost = !post && !!demoPost;

  if (isLoading && !displayPost) {
    return (
      <motion.div className="flex items-center justify-center page-shell" style={{ minHeight: '60vh' }}>
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--neon-green)' }} />
      </motion.div>
    );
  }

  if (!displayPost) {
    return (
      <motion.div className="page-shell text-center container-inner">
        <p className="font-orb text-2xl mb-4" style={{ color: 'var(--neon-pink)' }}>Post not found</p>
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </motion.div>
    );
  }

  const readTime = calcReadTime(displayPost.content || '');

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: displayPost.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="page-shell"
    >
      <div className="container-inner">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 font-mono text-sm mb-8 transition-colors hover:text-white"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={16} /> Back to Blog
        </button>

        {isDemoPost && (
          <div
            className="alert-box mb-8"
            style={{ background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', color: '#ffb800' }}
          >
            Sample post for preview — not loaded from Firebase.
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          {/* Tags */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-2 mb-6">
            {displayPost.tags.map(tag => (
              <span key={tag} className="badge badge-cyan">{tag}</span>
            ))}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-orb text-3xl md:text-4xl font-black mb-6 leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {displayPost.title}
          </motion.h1>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6"
            style={{ borderBottom: '1px solid var(--border-dim)' }}
          >
            <div className="flex items-center gap-6 font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} style={{ color: 'var(--neon-cyan)' }} />
                {formatDate(displayPost.createdAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} style={{ color: 'var(--neon-cyan)' }} />
                {readTime} min read
              </span>
            </div>
            <div className="flex items-center gap-4">
              {isAdmin && (
                <Link
                  to={`/admin/edit-blog/${displayPost.slug}`}
                  className="flex items-center gap-2 font-mono text-sm transition-colors hover:text-white"
                  style={{ color: 'var(--neon-cyan)' }}
                >
                  <Edit size={14} /> Edit Post
                </Link>
              )}
              <button
                onClick={handleShare}
                className="flex items-center gap-2 font-mono text-sm transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                <Share2 size={14} /> Share
              </button>
            </div>
          </motion.div>

          {/* Cover Image */}
          {displayPost.coverImage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-10 rounded-xl overflow-hidden"
              style={{ border: '1px solid var(--border-dim)' }}
            >
              <img
                src={displayPost.coverImage}
                alt={displayPost.title}
                className="w-full object-cover"
                style={{ maxHeight: '400px' }}
              />
            </motion.div>
          )}

          {/* Blog Content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="blog-content mb-16"
            dangerouslySetInnerHTML={{ __html: displayPost.content }}
          />

          {/* Divider */}
          <motion.div className="section-divider" />

          {/* Comments Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <div className="mb-10">
              <h2 className="font-orb text-2xl font-bold mb-2" style={{ color: 'var(--neon-cyan)' }}>
                // Comments
              </h2>
              <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
                Join the conversation — no account needed.
              </p>
            </div>

            <CommentList postId={displayPost.id} />

            <div className="mt-10 pt-8" style={{ borderTop: '1px solid var(--border-dim)' }}>
              <CommentForm postId={displayPost.id} />
            </div>
          </motion.section>
        </div>
      </div>
    </motion.div>
  );
}
