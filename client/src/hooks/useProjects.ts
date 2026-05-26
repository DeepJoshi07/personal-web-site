import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  collection, getDocs, getDoc, doc, setDoc, updateDoc,
  query, orderBy, serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Project } from '../types';

const FIRESTORE_TIMEOUT_MS = 8_000;

function withTimeout<T>(promise: Promise<T>, ms = FIRESTORE_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore request timed out')), ms)
    ),
  ]);
}

// ── Fetch all projects ──────────────────────────────────────────────
export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      try {
        const q = query(
          collection(db, 'projects'),
          orderBy('createdAt', 'desc')
        );
        const snap = await withTimeout(getDocs(q));
        return snap.docs.map(d => ({ id: d.id, ...d.data() } as Project));
      } catch (err) {
        console.error("Error fetching projects from Firestore:", err);
        return [];
      }
    },
    retry: false,
  });
}

// ── Fetch single project by ID (slug) ──────────────────────────────
export function useProject(id: string) {
  return useQuery({
    queryKey: ['project', id],
    queryFn: async () => {
      if (!id) throw new Error('Project ID is required');
      const docRef = doc(db, 'projects', id);
      const snap = await withTimeout(getDoc(docRef));
      if (!snap.exists()) {
        throw new Error('Project not found in Firestore');
      }
      return { id: snap.id, ...snap.data() } as Project;
    },
    enabled: !!id,
    retry: false,
  });
}

// ── Create new project ──────────────────────────────────────────────
export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Project) => {
      // Use the project ID as the document ID (slug)
      const docRef = doc(db, 'projects', data.id);
      await withTimeout(setDoc(docRef, {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }));
      return data.id;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

// ── Update project ──────────────────────────────────────────────────
export function useUpdateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Project> }) => {
      const docRef = doc(db, 'projects', id);
      await withTimeout(updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp(),
      }));
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['project', vars.id] });
    },
  });
}
