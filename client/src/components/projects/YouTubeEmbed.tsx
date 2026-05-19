interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-dim)' }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-dim)' }}>
        <div className="w-3 h-3 rounded-full" style={{ background: '#ff006e' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#ffb800' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: 'var(--neon-green)' }} />
        <span className="font-mono text-xs ml-2" style={{ color: 'var(--text-muted)' }}>
          {title} — Demo
        </span>
      </div>
      <div className="relative" style={{ paddingBottom: '56.25%' }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&color=white`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
