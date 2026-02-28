'use client';

import { useState } from 'react';
import { Play, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import Card from '@/components/ui/Card';
import YouTubeEmbed from '@/components/ui/YouTubeEmbed';
import Badge from '@/components/ui/Badge';

export default function VideoSection({ videos, savedVideos = [], onToggleSave }) {
  const [activeVideo, setActiveVideo] = useState(null);

  if (!videos || videos.length === 0) return null;

  return (
    <div>
      <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">Recommended Videos</h3>
      {activeVideo && (
        <div className="mb-4 animate-slide-up">
          <YouTubeEmbed videoId={activeVideo.youtubeId} title={activeVideo.title} />
          <div className="mt-2 flex items-center justify-between">
            <div>
              <h4 className="font-medium text-sm text-[var(--color-text)]">{activeVideo.title}</h4>
              <p className="text-xs text-[var(--color-text-muted)]">{activeVideo.creator}</p>
            </div>
            <button
              onClick={() => setActiveVideo(null)}
              className="text-xs text-[var(--color-primary)] hover:underline font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
      <div className="grid gap-3">
        {videos.map((video) => {
          const isSaved = savedVideos.includes(video.id);
          return (
            <Card key={video.id} hover className="p-3 group" onClick={() => setActiveVideo(video)}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)' }}>
                  <Play size={16} className="text-white ml-0.5" fill="white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-[var(--color-text)] truncate">{video.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                    <span>{video.creator}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {video.duration}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {video.tags && video.tags[0] && <Badge color="gray">{video.tags[0]}</Badge>}
                  <button
                    onClick={(e) => { e.stopPropagation(); onToggleSave?.(video.id); }}
                    className="p-1.5 hover:bg-[var(--color-bg-tertiary)] rounded-lg transition-colors"
                    aria-label={isSaved ? 'Unsave video' : 'Save video'}
                  >
                    {isSaved ? <BookmarkCheck size={16} className="text-[var(--color-primary)]" /> : <Bookmark size={16} className="text-[var(--color-text-muted)]" />}
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
