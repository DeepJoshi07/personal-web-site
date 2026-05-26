import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  collection, getDocs, doc, addDoc, updateDoc,
  query, where, orderBy, serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { getDemoComments } from '../data/comments';
import type { BlogPost, Comment } from '../types';

const FIRESTORE_TIMEOUT_MS = 8_000;

function withTimeout<T>(promise: Promise<T>, ms = FIRESTORE_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore request timed out')), ms)
    ),
  ]);
}

// ── Fetch all published posts ─────────────────────────────────────
export function usePosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      try {
        const q = query(
          collection(db, 'posts'),
          where('published', '==', true),
          orderBy('createdAt', 'desc')
        );
        const snap = await withTimeout(getDocs(q));
        return snap.docs.map(d => ({ id: d.id, ...d.data() } as BlogPost));
      } catch (err) {
        console.error("Error fetching posts from Firestore:", err);
        return [];
      }
    },
    retry: false,
  });
}

// ── Fetch all posts for admin (including drafts) ──────────────────
export function useAllPosts() {
  return useQuery({
    queryKey: ['posts-all'],
    queryFn: async () => {
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as BlogPost));
    },
  });
}

// ── Fetch single post by slug ─────────────────────────────────────
export function usePost(slug: string) {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: async () => {
      const q = query(collection(db, 'posts'), where('slug', '==', slug));
      const snap = await withTimeout(getDocs(q));
      if (snap.empty) throw new Error('Post not found');
      const d = snap.docs[0];
      return { id: d.id, ...d.data() } as BlogPost;
    },
    enabled: !!slug,
    retry: false,
  });
}

// ── Create new post ───────────────────────────────────────────────
export function useCreatePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>) => {
      const ref = await addDoc(collection(db, 'posts'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return ref.id;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] });
      qc.invalidateQueries({ queryKey: ['posts-all'] });
    },
  });
}

// ── Update post ───────────────────────────────────────────────────
export function useUpdatePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<BlogPost> }) => {
      await updateDoc(doc(db, 'posts', id), {
        ...data,
        updatedAt: serverTimestamp(),
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] });
      qc.invalidateQueries({ queryKey: ['posts-all'] });
    },
  });
}

// ── Fetch comments for a post ─────────────────────────────────────
export function useComments(postId: string) {
  const demoComments = getDemoComments(postId);

  return useQuery({
    queryKey: ['comments', postId],
    queryFn: async () => {
      try {
        const q = query(
          collection(db, 'comments'),
          where('postId', '==', postId),
          orderBy('createdAt', 'asc')
        );
        const snap = await withTimeout(getDocs(q));
        const live = snap.docs.map(d => ({ id: d.id, ...d.data() } as Comment));
        if (live.length) return live;
      } catch (err) {
        console.error("Error fetching comments from Firestore:", err);
        /* fall through to demo */
      }
      return demoComments;
    },
    placeholderData: demoComments.length ? demoComments : undefined,
    enabled: !!postId,
    retry: false,
  });
}

// ── Add comment ───────────────────────────────────────────────────
export function useAddComment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Comment, 'id' | 'createdAt'>) => {
      await addDoc(collection(db, 'comments'), {
        ...data,
        createdAt: serverTimestamp(),
      });
    },
    onSuccess: (_r, vars) => {
      qc.invalidateQueries({ queryKey: ['comments', vars.postId] });
    },
  });
}

// ── Helper: format timestamp ──────────────────────────────────────
export function formatDate(ts: BlogPost['createdAt'] | null | undefined): string {
  try {
    if (!ts) return 'Unknown date';
    const date = typeof (ts as any).toDate === 'function'
      ? (ts as any).toDate()
      : ts instanceof Date
        ? ts
        : typeof ts === 'string'
          ? new Date(ts)
          : new Date();
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return 'Unknown date';
  }
}

export function calcReadTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, '');
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
