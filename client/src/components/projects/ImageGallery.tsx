import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageGalleryProps {
  images: string[];
  title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length);
  const next = () => setCurrent(c => (c + 1) % images.length);

  return (
    <div>
      {/* Main image */}
      <div className="relative overflow-hidden rounded-lg mb-3 cursor-pointer"
        style={{ height: '360px', border: '1px solid var(--border-dim)' }}
        onClick={() => setLightbox(current)}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${title} screenshot ${current + 1}`}
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 flex items-center justify-between px-4">
          <button onClick={e => { e.stopPropagation(); prev(); }}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
            style={{ background: 'rgba(5,5,16,0.8)', border: '1px solid var(--neon-green)', color: 'var(--neon-green)' }}>
            <ChevronLeft size={18} />
          </button>
          <button onClick={e => { e.stopPropagation(); next(); }}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
            style={{ background: 'rgba(5,5,16,0.8)', border: '1px solid var(--neon-green)', color: 'var(--neon-green)' }}>
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="absolute bottom-3 right-3 font-mono text-xs px-2 py-1 rounded"
          style={{ background: 'rgba(5,5,16,0.8)', color: 'var(--text-muted)' }}>
          {current + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {images.map((img, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="flex-shrink-0 rounded overflow-hidden transition-all"
            style={{
              width: '80px', height: '60px',
              border: `2px solid ${i === current ? 'var(--neon-green)' : 'var(--border-dim)'}`,
              boxShadow: i === current ? '0 0 12px rgba(0,255,136,0.3)' : 'none',
            }}>
            <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 text-white" onClick={() => setLightbox(null)}>
              <X size={28} />
            </button>
            <img
              src={images[lightbox]}
              alt="fullscreen"
              className="max-w-full max-h-full rounded-lg object-contain"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
