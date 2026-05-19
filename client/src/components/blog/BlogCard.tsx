import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import type { BlogPost } from '../../types';
import { formatDate, calcReadTime } from '../../hooks/useBlog';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
  const readTime = calcReadTime(post.content || post.excerpt || '');

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group rounded-lg overflow-hidden card-bg"
      style={{ border: '1px solid var(--border-dim)', transition: 'all 0.3s ease' }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,229,255,0.4)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(0,229,255,0.08)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-dim)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Cover Image */}
      {post.coverImage && (
        <div className="overflow-hidden" style={{ height: '200px' }}>
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="card-body">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {(post.tags || []).slice(0, 3).map(tag => (
            <span key={tag} className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>
              {tag}
            </span>
          ))}
        </div>

        <h2 className="font-orb text-lg font-bold mb-3 group-hover:text-cyan-400 transition-colors leading-snug"
          style={{ color: 'var(--text-primary)' }}>
          {post.title}
        </h2>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {post.excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--border-dim)' }}>
          <div className="flex items-center gap-4 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {formatDate(post.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {readTime} min read
            </span>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="font-mono text-xs flex items-center gap-1 transition-colors"
            style={{ color: 'var(--neon-cyan)' }}
          >
            Read <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
