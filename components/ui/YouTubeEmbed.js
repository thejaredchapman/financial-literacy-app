'use client';

import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';

export default function YouTubeEmbed({ videoId, title, thumbnail = true }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-lg"
        style={{ boxShadow: '0 0 0 2px rgba(99, 102, 241, 0.2)' }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[var(--color-bg-tertiary)] cursor-pointer group shadow-lg"
      style={{ boxShadow: '0 0 0 2px rgba(99, 102, 241, 0.1)' }}
      onClick={() => setPlaying(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setPlaying(true)}
      aria-label={`Play ${title}`}
    >
      {thumbnail && (
        <img
          src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
          }}
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
        <div
          className="w-16 h-16 flex items-center justify-center rounded-full shadow-xl transition-all duration-300 group-hover:scale-110"
          style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)' }}
        >
          <Play size={28} className="text-white ml-1" fill="white" />
        </div>
      </div>
      <a
        href={`https://www.youtube.com/watch?v=${videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 right-3 p-2 rounded-xl bg-black/50 text-white hover:bg-black/70 transition-colors"
        onClick={(e) => e.stopPropagation()}
        aria-label="Open in YouTube"
      >
        <ExternalLink size={14} />
      </a>
    </div>
  );
}
