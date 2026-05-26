import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../../lib/firebase';
import { useCreatePost, usePost, useUpdatePost } from '../../hooks/useBlog';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Eye, EyeOff, ImagePlus, Loader2, Check, Tag, ArrowLeft } from 'lucide-react';
import { getDemoPostBySlug } from '../../data/blogs';

const schema = z.object({
  title: z.string().min(3, 'Title too short').max(200),
  slug: z.string()
    .min(3)
    .regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens')
    .max(100),
  excerpt: z.string().min(10, 'Excerpt too short').max(500),
  content: z.string().min(20, 'Content too short'),
  tags: z.string(),
  published: z.boolean(),
});

type FormData = z.infer<typeof schema>;

const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    ['blockquote', 'code-block'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
};

const QUILL_FORMATS = [
  'header', 'bold', 'italic', 'underline', 'strike',
  'blockquote', 'code-block', 'list', 'link', 'image',
];

export default function WriteBlog() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug?: string }>();
  const isEdit = !!slug;

  const createPost = useCreatePost();
  const updatePost = useUpdatePost();
  const { data: existingPost, isLoading: isLoadingPost } = usePost(slug || '');

  const demoPost = slug ? getDemoPostBySlug(slug) : undefined;
  const postData = existingPost ?? demoPost;
  const hasData = !!postData;

  const [coverImage, setCoverImage] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [preview, setPreview] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, control, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { published: true },
  });

  const watchContent = watch('content', '');

  // Pre-populate fields in edit mode (from Firestore first, then fallback to dummy post)
  useEffect(() => {
    if (postData) {
      setValue('title', postData.title);
      setValue('slug', postData.slug);
      setValue('excerpt', postData.excerpt);
      setValue('content', postData.content);
      setValue('tags', postData.tags.join(', '));
      setValue('published', postData.published);
      setCoverImage(postData.coverImage || '');
    }
  }, [postData, setValue]);

  // Auto-generate slug from title (only in create mode)
  const generateSlug = (title: string) => {
    return title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 100);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isEdit) return;
    const title = e.target.value;
    setValue('title', title);
    setValue('slug', generateSlug(title));
  };

  const handleCoverUpload = async (file: File) => {
    if (!file) return;
    setUploadingCover(true);
    try {
      const storageRef = ref(storage, `covers/${Date.now()}-${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setCoverImage(url);
    } catch {
      // Firebase not configured — use a placeholder
      setCoverImage(URL.createObjectURL(file));
    } finally {
      setUploadingCover(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!user) return;
    const tags = data.tags.split(',').map(t => t.trim()).filter(Boolean);
    
    // Edit existing document if it exists in Firestore, otherwise save it as new document
    if (isEdit && existingPost) {
      await updatePost.mutateAsync({
        id: existingPost.id,
        data: {
          title: data.title,
          excerpt: data.excerpt,
          content: data.content,
          coverImage,
          tags,
          published: data.published,
        }
      });
    } else {
      await createPost.mutateAsync({
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        coverImage,
        tags,
        authorId: user.uid,
        published: data.published,
      });
    }

    setSuccess(true);
    setTimeout(() => navigate('/blog'), 2000);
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

  if (isEdit && isLoadingPost && !hasData) {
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
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 font-mono text-sm mb-8 transition-colors hover:text-white"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={16} /> Back to Blog
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <p className="font-mono text-sm mb-2" style={{ color: 'var(--neon-purple)' }}>// ADMIN PANEL</p>
          <h1 className="font-orb text-3xl md:text-4xl font-black gradient-text">
            {isEdit ? 'Edit Blog Post' : 'Write New Post'}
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
              {isEdit ? 'Post updated successfully! Redirecting...' : 'Post published! Redirecting to blog...'}
            </span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main editor */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  Title *
                </label>
                <input
                  {...register('title')}
                  onChange={handleTitleChange}
                  placeholder="Your post title..."
                  className="w-full px-4 py-3 rounded text-xl font-orb font-bold outline-none"
                  style={{ background: 'var(--bg-card)', border: `1px solid ${errors.title ? 'var(--neon-pink)' : 'var(--border-dim)'}`, color: 'var(--text-primary)' }}
                  onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.title ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.title && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.title.message}</p>}
              </div>

              {/* Excerpt */}
              <div>
                <label className="block font-mono text-sm mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  Excerpt *
                </label>
                <textarea
                  {...register('excerpt')}
                  rows={3}
                  placeholder="Brief summary shown in the blog listing..."
                  className="w-full px-4 py-3 rounded font-mono text-sm outline-none resize-none"
                  style={{ background: 'var(--bg-card)', border: `1px solid ${errors.excerpt ? 'var(--neon-pink)' : 'var(--border-dim)'}`, color: 'var(--text-primary)' }}
                  onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { e.target.style.borderColor = errors.excerpt ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.excerpt && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.excerpt.message}</p>}
              </div>

              {/* Rich Text Editor */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="font-mono text-sm" style={{ color: 'var(--neon-cyan)' }}>
                    Content * (HTML supported)
                  </label>
                  <button
                    type="button"
                    onClick={() => setPreview(!preview)}
                    className="flex items-center gap-1 font-mono text-xs transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {preview ? <EyeOff size={14} /> : <Eye size={14} />}
                    {preview ? 'Edit' : 'Preview'}
                  </button>
                </div>

                {preview ? (
                  <div
                    className="blog-content min-h-96 p-6 rounded-lg"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-dim)' }}
                    dangerouslySetInnerHTML={{ __html: watchContent }}
                  />
                ) : (
                  <div style={{ border: `1px solid ${errors.content ? 'var(--neon-pink)' : 'var(--border-dim)'}`, borderRadius: '6px', overflow: 'hidden' }}>
                    <Controller
                      name="content"
                      control={control}
                      render={({ field }) => (
                        <ReactQuill
                          theme="snow"
                          value={field.value || ''}
                          onChange={field.onChange}
                          modules={QUILL_MODULES}
                          formats={QUILL_FORMATS}
                          placeholder="Start writing your post..."
                        />
                      )}
                    />
                  </div>
                )}
                {errors.content && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.content.message}</p>}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Publish toggle */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // PUBLISH SETTINGS
                </h3>
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative">
                    <input {...register('published')} type="checkbox" className="sr-only" />
                    <div
                      className="w-11 h-6 rounded-full transition-all"
                      style={{ background: watch('published') ? 'var(--neon-green)' : 'var(--border-dim)', boxShadow: watch('published') ? '0 0 12px rgba(0,255,136,0.4)' : 'none' }}
                    />
                    <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform"
                      style={{ transform: watch('published') ? 'translateX(20px)' : 'none' }} />
                  </div>
                  <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
                    {watch('published') ? 'Publish now' : 'Save as draft'}
                  </span>
                </label>
              </div>

              {/* Slug */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // URL SLUG
                </h3>
                <input
                  {...register('slug')}
                  readOnly={isEdit}
                  placeholder="url-friendly-slug"
                  className="w-full px-3 py-2 rounded font-mono text-sm outline-none"
                  style={{
                    background: isEdit ? 'var(--bg-card)' : 'var(--bg-surface)',
                    border: `1px solid ${errors.slug ? 'var(--neon-pink)' : 'var(--border-dim)'}`,
                    color: isEdit ? 'var(--text-muted)' : 'var(--neon-green)',
                    cursor: isEdit ? 'not-allowed' : 'text'
                  }}
                  onFocus={e => { if (!isEdit) e.target.style.borderColor = 'var(--neon-green)'; }}
                  onBlur={e => { if (!isEdit) e.target.style.borderColor = errors.slug ? 'var(--neon-pink)' : 'var(--border-dim)'; }}
                />
                {errors.slug && <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-pink)' }}>{errors.slug.message}</p>}
              </div>

              {/* Tags */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-2" style={{ color: 'var(--neon-cyan)' }}>
                  // TAGS
                </h3>
                <p className="font-mono text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                  Comma-separated
                </p>
                <div className="relative">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    {...register('tags')}
                    placeholder="React, TypeScript, Tutorial"
                    className="w-full pl-8 pr-3 py-2 rounded font-mono text-sm outline-none"
                    style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', color: 'var(--text-primary)' }}
                    onFocus={e => { e.target.style.borderColor = 'var(--neon-green)'; }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border-dim)'; }}
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div className="card-body-sm rounded-lg card-bg">
                <h3 className="font-orb text-sm font-bold mb-4" style={{ color: 'var(--neon-cyan)' }}>
                  // COVER IMAGE
                </h3>
                {coverImage ? (
                  <div className="relative mb-3 rounded overflow-hidden" style={{ height: '120px' }}>
                    <img src={coverImage} alt="cover" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setCoverImage('')}
                      className="absolute top-2 right-2 font-mono text-xs px-2 py-1 rounded"
                      style={{ background: 'rgba(255,0,110,0.8)', color: 'white' }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingCover}
                    className="w-full py-8 rounded border-dashed border-2 flex flex-col items-center gap-2 transition-all hover:border-green-400"
                    style={{ borderColor: 'var(--border-dim)', color: 'var(--text-muted)' }}
                  >
                    {uploadingCover ? (
                      <Loader2 size={24} className="animate-spin" />
                    ) : (
                      <>
                        <ImagePlus size={24} />
                        <span className="font-mono text-xs">Upload cover image</span>
                      </>
                    )}
                  </button>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => e.target.files?.[0] && handleCoverUpload(e.target.files[0])}
                />

                {/* Or paste URL */}
                <input
                  type="url"
                  value={coverImage}
                  onChange={e => setCoverImage(e.target.value)}
                  placeholder="Or paste image URL..."
                  className="w-full mt-3 px-3 py-2 rounded font-mono text-xs outline-none"
                  style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', color: 'var(--text-primary)' }}
                />
              </div>

              {/* Submit */}
              {(createPost.isError || updatePost.isError) && (
                <div className="p-3 rounded font-mono text-sm"
                  style={{ background: 'rgba(255,0,110,0.08)', border: '1px solid rgba(255,0,110,0.3)', color: 'var(--neon-pink)' }}>
                  Failed to save. Configure Firebase to enable posting.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || createPost.isPending || updatePost.isPending}
                className="btn-primary w-full justify-center"
              >
                {(isSubmitting || createPost.isPending || updatePost.isPending) ? (
                  <><Loader2 size={16} className="animate-spin" /> Saving...</>
                ) : (
                  <><Save size={16} /> {isEdit ? 'Save Changes' : 'Publish Post'}</>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
