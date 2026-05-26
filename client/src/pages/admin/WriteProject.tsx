import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../../lib/firebase';
import { useCreateProject, useProject, useUpdateProject } from '../../hooks/useProjects';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Save, ImagePlus, Loader2, Check, Tag, Video,
  Globe, ArrowLeft, Trash2, LayoutGrid
} from 'lucide-react';
import YouTubeEmbed from '../../components/projects/YouTubeEmbed';
import { PROJECTS } from '../../data/projects';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const schema = z.object({
  title: z.string().min(3, 'Title too short').max(100),
  id: z.string()
    .min(3, 'Project ID/slug too short')
    .regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens')
    .max(50),
  shortDesc: z.string().min(10, 'Short description too short').max(250),
  fullDesc: z.string().min(20, 'Full description overview too short'),
  youtubeId: z.string().refine(val => !val || val.length === 11, {
    message: 'YouTube Video ID must be exactly 11 characters'
  }),
  tags: z.string().min(1, 'Please enter at least one tag'),
  githubUrl: z.string().refine(val => !val || val.startsWith('http'), {
    message: 'Must be a valid URL starting with http'
  }),
  liveUrl: z.string().refine(val => !val || val.startsWith('http'), {
    message: 'Must be a valid URL starting with http'
  }),
  featured: z.boolean(),
});

type FormData = z.infer<typeof schema>;

export default function WriteProject() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = !!id;

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const { data: existingProject, isLoading: isLoadingProject } = useProject(id || '');

  const demoProject = id ? PROJECTS.find(p => p.id === id) : undefined;
  const projectData = existingProject ?? demoProject;
  const hasData = !!projectData;

  const [coverImage, setCoverImage] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);

  const [screenshots, setScreenshots] = useState<string[]>([]);
  const [uploadingScreenshots, setUploadingScreenshots] = useState(false);

  const [success, setSuccess] = useState(false);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const screenshotInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { featured: false, youtubeId: '', githubUrl: '', liveUrl: '' },
  });

  const watchYoutubeId = watch('youtubeId', '');

  // Pre-populate fields in edit mode (from Firestore first, then fallback to dummy project)
  useEffect(() => {
    if (projectData) {
      setValue('title', projectData.title);
      setValue('id', projectData.id);
      setValue('shortDesc', projectData.shortDesc);
      setValue('fullDesc', projectData.fullDesc);
      setValue('youtubeId', projectData.youtubeId || '');
      setValue('tags', projectData.tags.join(', '));
      setValue('githubUrl', projectData.githubUrl || '');
      setValue('liveUrl', projectData.liveUrl || '');
      setValue('featured', projectData.featured || false);
      setCoverImage(projectData.coverImage || '');
      setScreenshots(projectData.images || []);
    }
  }, [projectData, setValue]);

  // Auto-generate slug/ID from title (only in create mode)
  const generateSlug = (title: string) => {
    return title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 50);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isEdit) return;
    const title = e.target.value;
    setValue('title', title);
    setValue('id', generateSlug(title));
  };

  const handleCoverUpload = async (file: File) => {
    if (!file) return;
    setUploadingCover(true);
    try {
      const storageRef = ref(storage, `projects/covers/${Date.now()}-${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setCoverImage(url);
    } catch (err) {
      console.error("Cover upload error (using placeholder):", err);
      setCoverImage(URL.createObjectURL(file));
    } finally {
      setUploadingCover(false);
    }
  };

  const handleScreenshotsUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingScreenshots(true);
    const uploadedUrls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const storageRef = ref(storage, `projects/screenshots/${Date.now()}-${file.name}`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);
        uploadedUrls.push(url);
      } catch (err) {
        console.error("Screenshot upload error (using placeholder):", err);
        uploadedUrls.push(URL.createObjectURL(file));
      }
    }
    setScreenshots(prev => [...prev, ...uploadedUrls]);
    setUploadingScreenshots(false);
  };

  const removeScreenshot = (index: number) => {
    setScreenshots(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: FormData) => {
    if (!user) return;
    const tags = data.tags.split(',').map(t => t.trim()).filter(Boolean);
    
    // Save to database as update if we have a Firestore doc, otherwise save as new project doc
    if (isEdit && existingProject) {
      await updateProject.mutateAsync({
        id: existingProject.id,
        data: {
          title: data.title,
          shortDesc: data.shortDesc,
          fullDesc: data.fullDesc,
          coverImage: coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
          images: screenshots,
          youtubeId: data.youtubeId,
          tags,
          githubUrl: data.githubUrl,
          liveUrl: data.liveUrl,
          featured: data.featured,
        }
      });
    } else {
      await createProject.mutateAsync({
        id: data.id,
        title: data.title,
        shortDesc: data.shortDesc,
        fullDesc: data.fullDesc,
        coverImage: coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
        images: screenshots,
        youtubeId: data.youtubeId,
        tags,
        githubUrl: data.githubUrl,
        liveUrl: data.liveUrl,
        featured: data.featured,
      });
    }
    setSuccess(true);
    setTimeout(() => navigate('/projects'), 2000);
  };

  if (!isAdmin) {
    return (
      <div className="page-shell text-center">
        <p className="font-orb text-2xl mb-4" style={{ color: 'var(--neon-pink)' }}>
          Access Denied
        </p>
        <p className="font-mono text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
          You must be logged in as admin to access this page.
        </p>
        <button onClick={() => navigate('/admin')} className="btn-primary">
          Go to Login
        </button>
      </div>
    );
  }

  if (isEdit && isLoadingProject && !hasData) {
    return (
      <div className="flex items-center justify-center page-shell" style={{ minHeight: '60vh' }}>
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--neon-green)' }} />
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="container-inner">
        {/* Back navigation */}
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-2 font-mono text-sm mb-8 transition-colors hover:text-white"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={16} /> Back to Projects
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <p className="font-mono text-sm mb-2" style={{ color: 'var(--neon-purple)' }}>// ADMIN PANEL</p>
          <h1 className="font-orb text-3xl md:text-4xl font-black gradient-text">
            {isEdit ? 'Edit Project' : 'Add New Project'}
          </h1>
        </motion.div>

        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 p-4 rounded-lg mb-6"
            style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)' }}
          >
            <Check size={20} style={{ color: 'var(--neon-green)' }} />
            <span className="font-mono text-sm" style={{ color: 'var(--neon-green)' }}>
              {isEdit ? 'Project updated successfully! Redirecting...' : 'Project saved successfully! Redirecting...'}
            </span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left: Main Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Title */}
              <div>
                <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  Project Title *
                </label>
                <input
                  {...register('title')}
                  onChange={handleTitleChange}
                  placeholder="e.g. DevFlow Editor"
                  className="w-full px-4 py-3 rounded text-xl font-orb font-bold outline-none"
                  style={{
                    background: 'var(--bg-card)',
                    border: `1px solid ${errors.title ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: 'var(--text-primary)'
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.title ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.title && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.title.message}</p>}
              </div>

              {/* ID / Slug */}
              <div>
                <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  Project ID / Slug * (Auto-generated URL identifier)
                </label>
                <input
                  {...register('id')}
                  readOnly={isEdit}
                  placeholder="e.g. devflow-editor"
                  className="w-full px-4 py-2.5 rounded font-mono text-sm outline-none"
                  style={{
                    background: isEdit ? 'var(--bg-card)' : 'var(--bg-surface)',
                    border: `1px solid ${errors.id ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: isEdit ? 'var(--text-muted)' : 'var(--neon-green)',
                    cursor: isEdit ? 'not-allowed' : 'text'
                  }}
                  onFocus={e => { if (!isEdit) e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { if (!isEdit) e.target.style.borderColor = errors.id ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.id && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.id.message}</p>}
              </div>

              {/* Short Description */}
              <div>
                <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  Short Description * (Summarized preview card text)
                </label>
                <textarea
                  {...register('shortDesc')}
                  rows={2}
                  maxLength={250}
                  placeholder="A summary of the project shown on the archive listings page..."
                  className="w-full px-4 py-3 rounded font-mono text-sm outline-none resize-none"
                  style={{
                    background: 'var(--bg-card)',
                    border: `1px solid ${errors.shortDesc ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: 'var(--text-primary)'
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.shortDesc ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.shortDesc && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.shortDesc.message}</p>}
              </div>

              {/* Full Description / Overview */}
              <div>
                <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  Full Description Overview * (Split paragraphs with double enter/line breaks)
                </label>
                <textarea
                  {...register('fullDesc')}
                  rows={8}
                  placeholder="Detailed breakdown of your project, tech stack details, implementation steps, and innovations..."
                  className="w-full px-4 py-3 rounded font-mono text-sm outline-none resize-y"
                  style={{
                    background: 'var(--bg-card)',
                    border: `1px solid ${errors.fullDesc ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: 'var(--text-primary)'
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.fullDesc ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.fullDesc && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.fullDesc.message}</p>}
              </div>

              {/* YouTube Video Section */}
              <div className="p-5 rounded-lg border" style={{ borderColor: 'var(--border-dim)', background: 'var(--bg-card)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Video size={18} style={{ color: 'var(--neon-cyan)' }} />
                  <h3 className="font-orb text-sm font-bold" style={{ color: 'var(--neon-cyan)' }}>
                    DEMO VIDEO
                  </h3>
                </div>
                <p className="font-mono text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                  Paste the 11-character YouTube video ID (e.g. <span className="text-white">dQw4w9WgXcQ</span> from https://youtube.com/watch?v=dQw4w9WgXcQ)
                </p>
                <input
                  {...register('youtubeId')}
                  placeholder="YouTube Video ID (11 chars)"
                  className="w-full px-4 py-2.5 rounded font-mono text-sm outline-none"
                  style={{
                    background: 'var(--bg-surface)',
                    border: `1px solid ${errors.youtubeId ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: 'var(--text-primary)'
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.youtubeId ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.youtubeId && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.youtubeId.message}</p>}

                {/* Live YouTube Preview */}
                {watchYoutubeId && watchYoutubeId.length === 11 && (
                  <div className="mt-4">
                    <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-muted)' }}>// VIDEO PREVIEW</p>
                    <YouTubeEmbed videoId={watchYoutubeId} title="YouTube Demo Live Preview" />
                  </div>
                )}
              </div>
            </div>

            {/* Right: Sidebar Settings & Media */}
            <div className="space-y-6">
              
              {/* Featured toggle */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // FEATURED STATUS
                </h3>
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative">
                    <input {...register('featured')} type="checkbox" className="sr-only" />
                    <div
                      className="w-11 h-6 rounded-full transition-all"
                      style={{
                        background: watch('featured') ? 'var(--neon-green)' : 'var(--border-dim)',
                        boxShadow: watch('featured') ? '0 0 12px rgba(0,255,136,0.4)' : 'none'
                      }}
                    />
                    <div
                      className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform"
                      style={{ transform: watch('featured') ? 'translateX(20px)' : 'none' }}
                    />
                  </div>
                  <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
                    {watch('featured') ? 'Featured Project' : 'Standard Project'}
                  </span>
                </label>
              </div>

              {/* External Links */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // PROJECT LINKS
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-1.5 font-mono text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      <GithubIcon size={12} /> GitHub Repository URL
                    </label>
                    <input
                      {...register('githubUrl')}
                      placeholder="https://github.com/..."
                      className="w-full px-3 py-2 rounded font-mono text-xs outline-none"
                      style={{
                        background: 'var(--bg-surface)',
                        border: `1px solid ${errors.githubUrl ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                        color: 'var(--text-primary)'
                      }}
                      onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                      onBlur={e => { e.target.style.borderColor = errors.githubUrl ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                    />
                    {errors.githubUrl && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.githubUrl.message}</p>}
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 font-mono text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      <Globe size={12} /> Live Demo URL
                    </label>
                    <input
                      {...register('liveUrl')}
                      placeholder="https://example.com"
                      className="w-full px-3 py-2 rounded font-mono text-xs outline-none"
                      style={{
                        background: 'var(--bg-surface)',
                        border: `1px solid ${errors.liveUrl ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                        color: 'var(--text-primary)'
                      }}
                      onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                      onBlur={e => { e.target.style.borderColor = errors.liveUrl ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                    />
                    {errors.liveUrl && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.liveUrl.message}</p>}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  // TECHNOLOGIES
                </h3>
                <p className="font-mono text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                  Comma-separated tags
                </p>
                <div className="relative">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    {...register('tags')}
                    placeholder="React, TypeScript, Tailwind"
                    className="w-full pl-8 pr-3 py-2 rounded font-mono text-xs outline-none"
                    style={{
                      background: 'var(--bg-surface)',
                      border: `1px solid ${errors.tags ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                      color: 'var(--text-primary)'
                    }}
                    onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                    onBlur={e => { e.target.style.borderColor = errors.tags ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                  />
                </div>
                {errors.tags && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.tags.message}</p>}
              </div>

              {/* Cover Image */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // COVER IMAGE
                </h3>
                {coverImage ? (
                  <div className="relative mb-3 rounded overflow-hidden" style={{ height: '120px' }}>
                    <img src={coverImage} alt="cover preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setCoverImage('')}
                      className="absolute top-2 right-2 font-mono text-xs px-2 py-1 rounded transition-colors"
                      style={{ background: 'rgba(255,0,110,0.85)', color: 'white' }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => coverInputRef.current?.click()}
                    disabled={uploadingCover}
                    className="w-full py-8 rounded border-dashed border-2 flex flex-col items-center gap-2 transition-all hover:border-green-400"
                    style={{ borderColor: 'var(--border-dim)', color: 'var(--text-muted)' }}
                  >
                    {uploadingCover ? (
                      <Loader2 size={22} className="animate-spin" style={{ color: 'var(--neon-green)' }} />
                    ) : (
                      <>
                        <ImagePlus size={22} />
                        <span className="font-mono text-xs">Upload cover image</span>
                      </>
                    )}
                  </button>
                )}
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => e.target.files?.[0] && handleCoverUpload(e.target.files[0])}
                />
                
                {/* Manual paste URL fallback */}
                <input
                  type="url"
                  value={coverImage}
                  onChange={e => setCoverImage(e.target.value)}
                  placeholder="Or paste cover URL..."
                  className="w-full mt-3 px-3 py-2 rounded font-mono text-xs outline-none"
                  style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', color: 'var(--text-primary)' }}
                />
              </div>

              {/* Screenshots Gallery upload */}
              <div className="card-body-sm rounded-lg card-bg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-orb text-sm font-bold" style={{ color: 'var(--neon-cyan)' }}>
                    // GALLERY SCREENSHOTS
                  </h3>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {screenshots.length} uploaded
                  </span>
                </div>

                {/* Upload Button */}
                <button
                  type="button"
                  onClick={() => screenshotInputRef.current?.click()}
                  disabled={uploadingScreenshots}
                  className="w-full py-6 rounded border-dashed border-2 flex flex-col items-center gap-2 transition-all hover:border-green-400 mb-4"
                  style={{ borderColor: 'var(--border-dim)', color: 'var(--text-muted)' }}
                >
                  {uploadingScreenshots ? (
                    <Loader2 size={22} className="animate-spin" style={{ color: 'var(--neon-green)' }} />
                  ) : (
                    <>
                      <LayoutGrid size={22} />
                      <span className="font-mono text-xs">Upload multiple screenshots</span>
                    </>
                  )}
                </button>
                <input
                  ref={screenshotInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={e => handleScreenshotsUpload(e.target.files)}
                />

                {/* Uploaded Previews List */}
                {screenshots.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 border-t pt-3" style={{ borderColor: 'var(--border-dim)' }}>
                    {screenshots.map((url, idx) => (
                      <div key={idx} className="relative group rounded overflow-hidden" style={{ height: '56px', border: '1px solid var(--border-dim)' }}>
                        <img src={url} alt={`Screenshot preview ${idx}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeScreenshot(idx)}
                          className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={14} style={{ color: 'var(--neon-pink)' }} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              {(createProject.isError || updateProject.isError) && (
                <div className="p-3 rounded font-mono text-xs"
                  style={{ background: 'rgba(255,0,110,0.08)', border: '1px solid rgba(255,0,110,0.3)', color: 'var(--neon-pink)' }}>
                  Failed to save project. Enable Firestore database.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || createProject.isPending || updateProject.isPending}
                className="btn-primary w-full justify-center"
              >
                {(isSubmitting || createProject.isPending || updateProject.isPending) ? (
                  <><Loader2 size={16} className="animate-spin" /> Saving...</>
                ) : (
                  <><Save size={16} /> {isEdit ? 'Save Changes' : 'Publish Project'}</>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
