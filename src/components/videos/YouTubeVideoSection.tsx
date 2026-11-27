import React, { useState } from 'react';
import { ConstructionVideo } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Youtube, Play, X, Share2, ExternalLink, Check, Eye } from 'lucide-react';
import { APP_IMAGES } from '../../assets/images';

interface YouTubeVideoSectionProps {
  videos: ConstructionVideo[];
}

export const YouTubeVideoSection: React.FC<YouTubeVideoSectionProps> = ({ videos }) => {
  const { language } = useLanguage();
  const [activeVideo, setActiveVideo] = useState<ConstructionVideo | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const channelUrl = 'https://www.youtube.com/@aaronconstructions8256';

  const handleShare = (vid: ConstructionVideo) => {
    const shareUrl = `https://www.youtube.com/watch?v=${vid.youtubeId}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedId(vid.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const getVideoThumbnail = (vid: ConstructionVideo) => {
    if (vid.thumbnail.includes('rcc_structure_site')) return APP_IMAGES.rccSite;
    if (vid.thumbnail.includes('elevation_3d_render')) return APP_IMAGES.elevation3D;
    if (vid.thumbnail.includes('interior_luxury_hall')) return APP_IMAGES.interior;
    if (vid.thumbnail.includes('hero_modern_architecture')) return APP_IMAGES.hero;
    return vid.thumbnail || APP_IMAGES.rccSite;
  };

  return (
    <section id="site-videos" className="py-16 md:py-24 bg-[#071120] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Subscribe Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-red-500 uppercase mb-2">
              <Youtube className="w-4 h-4" />
              <span>Official YouTube: @aaronconstructions8256</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white">
              {language === 'en'
                ? 'On-Site Civil Construction Progress Videos'
                : 'साइट पर चल रहे वास्तविक निर्माण वीडियो'}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Watch real footage of column vibration, seismic beam reinforcement, slab pump casting, and finishings supervised by Er. Fahad Khan in Sambhal.
            </p>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg transition transform active:scale-95 shrink-0"
          >
            <Youtube className="w-4 h-4 fill-current" />
            <span>Subscribe on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((vid) => (
            <div
              key={vid.id}
              className="group bg-[#0F2342] rounded-2xl border border-slate-800 hover:border-red-500/40 overflow-hidden shadow-lg transition duration-300 flex flex-col justify-between"
            >
              {/* Thumbnail Container */}
              <div className="relative h-48 w-full bg-slate-800 overflow-hidden">
                <img
                  src={getVideoThumbnail(vid)}
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                  referrerPolicy="no-referrer"
                />

                {/* Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Play Button Trigger */}
                <button
                  onClick={() => setActiveVideo(vid)}
                  aria-label={`Play video: ${vid.title}`}
                  className="absolute inset-0 flex items-center justify-center group/btn"
                >
                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl group-hover/btn:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </button>

                {/* Category label */}
                <div className="absolute top-3 left-3 bg-[#071120]/90 backdrop-blur-sm border border-slate-700 px-2.5 py-0.5 rounded text-[10px] font-semibold text-amber-400">
                  {vid.category}
                </div>

                {vid.duration && (
                  <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-0.5 rounded text-[10px] font-mono text-white">
                    {vid.duration}
                  </div>
                )}
              </div>

              {/* Title & Share */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h4 className="text-xs sm:text-sm font-heading font-bold text-white group-hover:text-amber-300 transition line-clamp-2">
                  {vid.title}
                </h4>

                <div className="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[11px] text-slate-500">{vid.date || 'Sambhal Site'}</span>

                  <button
                    onClick={() => handleShare(vid)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition flex items-center gap-1 text-[11px]"
                    title="Copy video link"
                  >
                    {copiedId === vid.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl bg-[#0F2342] border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="p-4 bg-[#071120] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Youtube className="w-5 h-5 text-red-500" />
                <h3 className="text-sm font-bold text-white truncate max-w-md">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Frame */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#071120] flex items-center justify-between text-xs">
              <span className="text-amber-400 font-semibold">{activeVideo.category}</span>
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>Watch more on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
