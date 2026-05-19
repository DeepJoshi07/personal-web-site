import type { BlogPost } from '../types';

/** Temporary sample posts for previewing the blog UI without Firebase data */
export const DEMO_POSTS: BlogPost[] = [
  {
    id: 'demo-1',
    title: 'Building RAG Systems with LangChain',
    slug: 'rag-systems-langchain',
    excerpt:
      'How to combine LLMs with pgvector retrieval for accurate, up-to-date AI answers in production.',
    content: `<h2>Introduction</h2>
<p>Retrieval-Augmented Generation (RAG) enhances LLM responses by fetching relevant context from your own data before generating an answer. It is one of the most practical patterns for shipping AI features today.</p>
<h2>What is RAG?</h2>
<p>Instead of relying solely on the model's training data, RAG retrieves documents from a vector store and injects them into the prompt. This reduces hallucinations and keeps answers current.</p>
<h2>Minimal pipeline</h2>
<pre><code>from langchain.vectorstores import PGVector
from langchain.chains import RetrievalQA

vectorstore = PGVector(
    connection_string=DATABASE_URL,
    embedding_function=OpenAIEmbeddings(),
    collection_name="documents"
)

qa_chain = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(model="gpt-4"),
    retriever=vectorstore.as_retriever(k=5)
)</code></pre>
<h2>Production tips</h2>
<ul>
  <li>Use overlapping chunks (512 tokens with 64-token overlap works well)</li>
  <li>Combine vector search with BM25 for hybrid retrieval</li>
  <li>Re-rank top results with a cross-encoder before sending to the LLM</li>
</ul>
<blockquote>Great RAG starts with great chunking — not a bigger model.</blockquote>
<h2>Conclusion</h2>
<p>LangChain + PostgreSQL pgvector + FastAPI is a solid stack for production RAG. Start simple, measure retrieval quality, then optimize.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    tags: ['AI/ML', 'LangChain', 'Python'],
    authorId: 'admin',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    published: true,
  },
  {
    id: 'demo-2',
    title: 'TypeScript Generics in Practice',
    slug: 'typescript-generics-guide',
    excerpt:
      'Constraints, conditional types, and a reusable API response wrapper — with copy-paste examples.',
    content: `<h2>Why generics?</h2>
<p>Generics let you write reusable, type-safe utilities without giving up flexibility. They power React hooks, TanStack Query, and Zod.</p>
<h2>Basic example</h2>
<pre><code>function identity&lt;T&gt;(value: T): T {
  return value;
}</code></pre>
<h2>Constraints</h2>
<pre><code>function getProperty&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {
  return obj[key];
}</code></pre>
<h2>API response wrapper</h2>
<pre><code>type ApiResponse&lt;T&gt; =
  | { success: true; data: T }
  | { success: false; error: string };

async function fetchUser(id: string): Promise&lt;ApiResponse&lt;User&gt;&gt; {
  // ...
}</code></pre>
<h2>Takeaways</h2>
<ul>
  <li>Start simple — add constraints only when TypeScript asks for them</li>
  <li>Prefer built-in utilities (Partial, Pick, Omit) before custom types</li>
  <li>Read library type definitions — they are excellent learning material</li>
</ul>`,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    tags: ['TypeScript', 'Tutorial'],
    authorId: 'admin',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
    published: true,
  },
  {
    id: 'demo-3',
    title: 'Scaling Node.js APIs with Redis',
    slug: 'nodejs-redis-scaling',
    excerpt:
      'Caching, rate limiting, and Docker Compose — patterns that cut latency under real traffic.',
    content: `<h2>The problem</h2>
<p>As traffic grows, repeated database queries become your bottleneck. Redis is the first tool to reach for when you need fast reads and request throttling.</p>
<h2>Caching layer</h2>
<pre><code>const cached = await redis.get(\`user:\${id}\`);
if (cached) return JSON.parse(cached);

const user = await db.users.findById(id);
await redis.setex(\`user:\${id}\`, 3600, JSON.stringify(user));
return user;</code></pre>
<h2>Rate limiting</h2>
<p>Track requests per IP with a sliding window counter. Return <code>429 Too Many Requests</code> when the limit is exceeded.</p>
<h2>Docker Compose</h2>
<pre><code>services:
  api:
    build: .
    ports: ["3000:3000"]
    depends_on: [redis]
  redis:
    image: redis:7-alpine</code></pre>
<h2>Metrics to watch</h2>
<ul>
  <li>Cache hit ratio — aim for 80%+ on read-heavy endpoints</li>
  <li>P99 latency before and after caching</li>
  <li>Redis memory — set <code>maxmemory-policy allkeys-lru</code></li>
</ul>`,
    coverImage: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&q=80',
    tags: ['Node.js', 'Redis', 'Backend'],
    authorId: 'admin',
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-03-05'),
    published: true,
  },
];

export function getDemoPostBySlug(slug: string): BlogPost | undefined {
  return DEMO_POSTS.find(p => p.slug === slug);
}

/** Use demo posts whenever Firebase has not returned real published posts */
export function shouldShowDemoPosts(posts: BlogPost[] | undefined): boolean {
  return !posts?.length;
}
