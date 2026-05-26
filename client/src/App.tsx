import { Suspense, lazy, Component, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { Loader2 } from 'lucide-react';

// Eager-loaded pages (all except the Quill-heavy admin write page)
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import AdminLogin from './pages/admin/AdminLogin';

// Lazy-load WriteBlog/WriteProject to isolate react-quill or edit assets from the main bundle
const WriteBlog = lazy(() => import('./pages/admin/WriteBlog'));
const WriteProject = lazy(() => import('./pages/admin/WriteProject'));

// ── Error Boundary ──────────────────────────────────────────────────
interface ErrorBoundaryProps { children: ReactNode }
interface ErrorBoundaryState { hasError: boolean; message: string }

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(err: Error): ErrorBoundaryState {
    return { hasError: true, message: err.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
          <p className="font-orb text-2xl mb-3" style={{ color: 'var(--neon-pink)' }}>
            Something went wrong
          </p>
          <p className="font-mono text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
            {this.state.message}
          </p>
          <button className="btn-primary" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Page loader spinner ─────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="flex items-center justify-center" style={{ minHeight: '60vh' }}>
      <Loader2 size={32} className="animate-spin" style={{ color: 'var(--neon-green)' }} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/:id" element={<ProjectDetail />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogDetail />} />
                  {/* Admin routes */}
                  <Route path="/admin" element={<AdminLogin />} />
                  <Route
                    path="/admin/write"
                    element={
                      <ProtectedRoute adminOnly>
                        <WriteBlog />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/write-project"
                    element={
                      <ProtectedRoute adminOnly>
                        <WriteProject />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/edit-blog/:slug"
                    element={
                      <ProtectedRoute adminOnly>
                        <WriteBlog />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/edit-project/:id"
                    element={
                      <ProtectedRoute adminOnly>
                        <WriteProject />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
