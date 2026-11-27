import React, { useState } from 'react';
import { ProjectItem, ProjectCategory } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { APP_IMAGES } from '../../assets/images';
import { ExternalLink, Tag, MapPin, Eye, Play, MessageSquare, CheckCircle, Clock } from 'lucide-react';

interface ProjectGalleryProps {
  projects: ProjectItem[];
  onRequestConsultation: (projectTitle: string) => void;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  projects,
  onRequestConsultation,
}) => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: ProjectCategory[] = [
    'All',
    'Residential Buildings',
    'Commercial Buildings',
    'Interior Design',
    '3D Front Elevations',
    'RCC and Structural Work',
    'Renovation and Demolition',
  ];

  const filteredProjects = projects.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  const getImageSrc = (url: string) => {
    // If it references one of our asset image paths, map to bundled asset or use url
    if (url.includes('hero_modern_architecture')) return APP_IMAGES.hero;
    if (url.includes('rcc_structure_site')) return APP_IMAGES.rccSite;
    if (url.includes('interior_luxury_hall')) return APP_IMAGES.interior;
    if (url.includes('elevation_3d_render')) return APP_IMAGES.elevation3D;
    if (url.includes('commercial_complex_modern')) return APP_IMAGES.commercial;
    return url;
  };

  const handleWhatsAppInquiry = (proj: ProjectItem) => {
    const text = encodeURIComponent(
      `Hello Er. Fahad Khan, I saw your project "${proj.title}" (${proj.location}). I would like similar construction/elevation work for my site. Please guide me.`
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects-section" className="py-16 md:py-24 bg-[#0A192F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-semibold tracking-widest text-amber-400 uppercase mb-2">
            Executed Portfolio · Sambhal & Uttar Pradesh
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white">
            {t('sec.gallery.title')}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            {t('sec.gallery.subtitle')}
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-x-auto no-scrollbar mb-10 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col bg-[#0F2342] rounded-2xl border border-slate-800 hover:border-amber-500/50 overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              {/* Image Frame */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-800">
                <img
                  src={getImageSrc(item.imageUrl)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Overlays: Demo Badge vs Sambhal Site Badge */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  {item.isDemo ? (
                    <span className="bg-amber-500/95 text-slate-950 text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-md shadow-md">
                      Sample Concept / 3D Demo
                    </span>
                  ) : (
                    <span className="bg-emerald-600/90 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md shadow-md">
                      Verified Sambhal Project
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md shadow ${
                    item.completionStatus === 'Completed'
                      ? 'bg-slate-900/90 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-900/90 text-amber-400 border border-amber-500/30'
                  }`}>
                    {item.completionStatus}
                  </span>
                </div>

                {/* Zoom Trigger Button on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => setSelectedProject(item)}
                    className="p-3 bg-amber-500 text-slate-950 rounded-full font-bold shadow-lg hover:scale-110 transition"
                    title="View Project Details"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  {item.videoUrl && (
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-red-600 text-white rounded-full font-bold shadow-lg hover:scale-110 transition"
                      title="Watch Project Video"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mb-1">
                    {item.category}
                  </div>
                  <h3 className="text-base font-heading font-bold text-white group-hover:text-amber-300 transition">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row Actions */}
                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    {item.areaSqFt ? `${item.areaSqFt} sq.ft` : 'Architectural Design'}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleWhatsAppInquiry(item)}
                      className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366] text-emerald-400 hover:text-white transition"
                      title="Ask about this design on WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <button
                      onClick={() => onRequestConsultation(item.title)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold transition"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0F2342] border border-slate-700 rounded-3xl max-w-2xl w-full overflow-hidden text-white shadow-2xl">
            <div className="relative h-72 sm:h-80 w-full">
              <img
                src={getImageSrc(selectedProject.imageUrl)}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs text-amber-400 uppercase font-bold tracking-wider">
                  {selectedProject.category} · {selectedProject.completionStatus}
                </span>
                <h3 className="text-xl font-heading font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedProject.location}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.isDemo && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
                  ⚠️ <strong>Demo Concept Notice:</strong> This architectural render illustrates modern styling capabilities for prospective clients in Sambhal. Actual on-site execution is tailored to your site plot boundaries and Vastu preferences.
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleWhatsAppInquiry(selectedProject);
                    setSelectedProject(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Discuss Similar Project on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
