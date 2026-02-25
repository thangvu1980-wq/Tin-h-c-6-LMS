import React, { useState } from 'react';
import { Play, Youtube } from 'lucide-react';

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const getYouTubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;
    return id ? { id, embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1` } : null;
  };

  const youtubeData = getYouTubeEmbedUrl(videoUrl);

  if (!youtubeData) return null;

  return (
    <div className="mb-10 animate-fade-in">
      <div className="flex items-center space-x-2 mb-4">
        <div className="p-2 bg-red-100 text-red-600 rounded-lg">
          <Youtube size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-800">Video bài giảng</h3>
      </div>
      
      <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 relative group">
        {isPlaying ? (
          <iframe 
            src={youtubeData.embedUrl} 
            title={title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          />
        ) : (
          <button 
            onClick={() => setIsPlaying(true)}
            className="w-full h-full flex items-center justify-center relative"
          >
            <img 
              src={`https://img.youtube.com/vi/${youtubeData.id}/maxresdefault.jpg`}
              alt="Video thumbnail"
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 opacity-20" />
            
            <div className="relative z-10 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <Play size={32} className="text-white fill-current ml-1" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;