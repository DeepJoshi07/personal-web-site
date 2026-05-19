import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAddComment } from '../../hooks/useBlog';
import { Send, Loader2 } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  message: z.string().min(5, 'Comment must be at least 5 characters').max(1000),
});

type FormData = z.infer<typeof schema>;

interface CommentFormProps {
  postId: string;
}

export function CommentForm({ postId }: CommentFormProps) {
  const addComment = useAddComment();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await addComment.mutateAsync({ postId, name: data.name, message: data.message });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="font-orb text-xl font-bold mb-6" style={{ color: 'var(--neon-green)' }}>
        // Leave a Comment
      </h3>

      <div>
        <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
          Name *
        </label>
        <input
          {...register('name')}
          placeholder="Your name"
          className="w-full px-4 py-3 rounded font-mono text-sm outline-none transition-all"
          style={{
            background: 'var(--bg-surface)',
            border: `1px solid ${errors.name ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
            color: 'var(--text-primary)',
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--neon-cyan)'; e.target.style.boxShadow = '0 0 0 2px rgba(0,229,255,0.1)'; }}
          onBlur={e => { e.target.style.borderColor = errors.name ? 'var(--neon-pink)' : 'var(--border-dim)'; e.target.style.boxShadow = 'none'; }}
        />
        {errors.name && (
          <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
          Comment *
        </label>
        <textarea
          {...register('message')}
          placeholder="Share your thoughts..."
          rows={4}
          className="w-full px-4 py-3 rounded font-mono text-sm outline-none transition-all resize-none"
          style={{
            background: 'var(--bg-surface)',
            border: `1px solid ${errors.message ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
            color: 'var(--text-primary)',
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--neon-cyan)'; e.target.style.boxShadow = '0 0 0 2px rgba(0,229,255,0.1)'; }}
          onBlur={e => { e.target.style.borderColor = errors.message ? 'var(--neon-pink)' : 'var(--border-dim)'; e.target.style.boxShadow = 'none'; }}
        />
        {errors.message && (
          <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>
            {errors.message.message}
          </p>
        )}
      </div>

      {addComment.isError && (
        <p className="font-mono text-sm p-3 rounded" style={{ background: 'rgba(255,0,110,0.1)', border: '1px solid rgba(255,0,110,0.3)', color: 'var(--neon-pink)' }}>
          Failed to post comment. Please check Firebase configuration.
        </p>
      )}

      {addComment.isSuccess && (
        <p className="font-mono text-sm p-3 rounded" style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)', color: 'var(--neon-green)' }}>
          ✓ Comment posted successfully!
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || addComment.isPending}
        className="btn-primary"
      >
        {(isSubmitting || addComment.isPending)
          ? <><Loader2 size={16} className="animate-spin" /> Posting...</>
          : <><Send size={16} /> Post Comment</>
        }
      </button>
    </form>
  );
}
