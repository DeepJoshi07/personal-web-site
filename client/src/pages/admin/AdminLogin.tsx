import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Loader2, Lock, Mail } from 'lucide-react';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormData = z.infer<typeof schema>;

export default function AdminLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      navigate('/admin/write');
    } catch (err: any) {
      setError('Invalid credentials. Make sure you\'ve added your email to Firebase Auth.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(180,0,255,0.08) 0%, transparent 70%)' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="p-8 rounded-xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-dim)' }}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(180,0,255,0.1)', border: '1px solid rgba(180,0,255,0.4)' }}>
              <Shield size={28} style={{ color: 'var(--neon-purple)' }} />
            </div>
            <h1 className="font-orb text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Admin Access
            </h1>
            <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
              Restricted to authorized personnel
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                Email
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }} />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="admin@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded font-mono text-sm outline-none"
                  style={{
                    background: 'var(--bg-surface)',
                    border: `1px solid ${errors.email ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: 'var(--text-primary)',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(180,0,255,0.5)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.email ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
              </div>
              {errors.email && (
                <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }} />
                <input
                  {...register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded font-mono text-sm outline-none"
                  style={{
                    background: 'var(--bg-surface)',
                    border: `1px solid ${errors.password ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: 'var(--text-primary)',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(180,0,255,0.5)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.password ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
              </div>
              {errors.password && (
                <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>
                  {errors.password.message}
                </p>
              )}
            </div>

            {error && (
              <p className="font-mono text-sm p-3 rounded"
                style={{ background: 'rgba(255,0,110,0.08)', border: '1px solid rgba(255,0,110,0.3)', color: 'var(--neon-pink)' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded font-mono font-semibold text-sm transition-all flex items-center justify-center gap-2"
              style={{
                background: 'rgba(180,0,255,0.15)',
                border: '1px solid rgba(180,0,255,0.5)',
                color: 'var(--neon-purple)',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(180,0,255,0.3)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(180,0,255,0.15)'; }}
            >
              {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Authenticating...</> : <><Shield size={16} /> Login</>}
            </button>
          </form>

          <p className="font-mono text-xs text-center mt-6" style={{ color: 'var(--text-muted)' }}>
            Setup: Add your email via Firebase Console → Authentication → Add user
          </p>
        </div>
      </motion.div>
    </div>
  );
}
