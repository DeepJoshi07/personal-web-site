import { motion } from 'framer-motion';
import { useComments, formatDate } from '../../hooks/useBlog';
import { getDemoComments } from '../../data/comments';
import { User, Loader2 } from 'lucide-react';

interface CommentListProps {
  postId: string;
}

export function CommentList({ postId }: CommentListProps) {
  const { data: comments, isLoading, isFetching } = useComments(postId);
  const displayComments = comments ?? [];
  const isDemo =
    displayComments.length > 0 &&
    getDemoComments(postId).length > 0 &&
    displayComments.every(c => c.id.startsWith('dc-'));

  if (isLoading && displayComments.length === 0) {
    return (
      <div className="flex items-center gap-2 py-6" style={{ color: 'var(--text-muted)' }}>
        <Loader2 size={16} className="animate-spin" />
        <span className="font-mono text-sm">Loading comments...</span>
      </div>
    );
  }

  if (displayComments.length === 0) {
    return (
      <div className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
        <p className="font-mono text-sm">No comments yet. Be the first!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
          {displayComments.length} comment{displayComments.length !== 1 ? 's' : ''}
        </p>
        {isDemo && (
          <span
            className="font-mono text-xs px-2 py-0.5 rounded"
            style={{ background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', color: '#ffb800' }}
          >
            sample
          </span>
        )}
        {isFetching && !isLoading && (
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>syncing…</span>
        )}
      </div>
      {displayComments.map((comment, i) => (
        <motion.div
          key={comment.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className="card-body-sm rounded-lg"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)' }}
            >
              <User size={16} style={{ color: 'var(--neon-green)' }} />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                {comment.name}
              </p>
              <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {formatDate(comment.createdAt)}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed pl-11" style={{ color: '#c0c7d4' }}>
            {comment.message}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
