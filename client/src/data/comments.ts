import type { Comment } from '../types';

/** Sample comments for previewing blog detail UI without Firebase */
const DEMO_COMMENTS: Record<string, Comment[]> = {
  'demo-1': [
    {
      id: 'dc-1-1',
      postId: 'demo-1',
      name: 'Alex Chen',
      message:
        'Great breakdown of the RAG pipeline. We switched to hybrid search last month and retrieval quality jumped noticeably.',
      createdAt: new Date('2024-01-18'),
    },
    {
      id: 'dc-1-2',
      postId: 'demo-1',
      name: 'Priya Sharma',
      message:
        'How do you handle chunk overlap for technical PDFs? Curious what settings you use in production.',
      createdAt: new Date('2024-01-20'),
    },
    {
      id: 'dc-1-3',
      postId: 'demo-1',
      name: 'Marcus Webb',
      message: 'The pgvector + LangChain combo is underrated. Clean example, thanks for sharing.',
      createdAt: new Date('2024-01-22'),
    },
  ],
  'demo-2': [
    {
      id: 'dc-2-1',
      postId: 'demo-2',
      name: 'Jordan Lee',
      message:
        'The ApiResponse wrapper pattern saved us a ton of duplication across our React Query hooks.',
      createdAt: new Date('2024-02-12'),
    },
    {
      id: 'dc-2-2',
      postId: 'demo-2',
      name: 'Sam Rivera',
      message: 'Would love a follow-up on conditional types with real-world examples from a codebase.',
      createdAt: new Date('2024-02-14'),
    },
  ],
  'demo-3': [
    {
      id: 'dc-3-1',
      postId: 'demo-3',
      name: 'Taylor Kim',
      message:
        'Implemented the Redis caching layer exactly like this — P99 dropped from 400ms to under 80ms.',
      createdAt: new Date('2024-03-08'),
    },
    {
      id: 'dc-3-2',
      postId: 'demo-3',
      name: 'Chris Okafor',
      message: 'Do you use Redis Cluster or a single instance for rate limiting at scale?',
      createdAt: new Date('2024-03-10'),
    },
    {
      id: 'dc-3-3',
      postId: 'demo-3',
      name: 'Nina Patel',
      message: 'Docker Compose snippet is handy. Bookmarked for our next API project.',
      createdAt: new Date('2024-03-12'),
    },
  ],
};

export function getDemoComments(postId: string): Comment[] {
  return DEMO_COMMENTS[postId] ?? [];
}
