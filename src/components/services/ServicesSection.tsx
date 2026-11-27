import React, { useState } from 'react';
import { ServiceItem, ServiceCategory } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { ServiceDetailModal } from './ServiceDetailModal';
import { CheckCircle2, MessageSquare, Send, Info, Search } from 'lucide-react';

interface ServicesSectionProps {
  services: ServiceItem[];
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onRequestQuote,
}) => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const categories: ServiceCategory[] = ['All', 'Planning', 'Architecture', 'Construction', 'Interior', 'Engineering'];

  const filteredServices = services.filter((srv) => {
    const matchesCategory = activeCategory === 'All' || srv.category === activeCategory;
    const matchesSearch =
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.titleHi.includes(searchQuery) ||
      srv.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleServiceWhatsApp = (serviceTitle: string) => {
    const text = encodeURIComponent(
      `Hello AARON CONSTRUCTIONS, I am inquiring about "${serviceTitle}". Please contact me regarding requirements, schedule, and quotation for my project.`
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="services-section" className="py-16 md:py-24 bg-[#0A192F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold tracking-widest text-amber-400 uppercase mb-2">
              Engineering Expertise · 18 Specialized Solutions
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white">
              {t('sec.services.title')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {t('sec.services.subtitle')}
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder={language === 'en' ? 'Search 18 civil services...' : 'सेवाएं खोजें...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0F2342] border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-xl border border-slate-800 overflow-x-auto no-scrollbar mb-10 max-w-2xl">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid (All 18 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv, index) => (
            <div
              key={srv.id}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-[#0F2342] border border-slate-800 hover:border-amber-500/50 shadow-lg hover:shadow-2xl transition duration-300 relative"
            >
              <div>
                {/* Quiet unboxed metadata line per anti-slop guidelines */}
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span className="font-semibold text-amber-400">{srv.category}</span>
                  <span className="text-slate-400 tabular-nums font-mono text-[11px]">{srv.priceStarting}</span>
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-heading font-bold text-white group-hover:text-amber-300 transition mb-1">
                  {language === 'en' ? srv.title : srv.titleHi}
                </h3>
                {language === 'en' && srv.titleHi && (
                  <p className="text-xs text-slate-400 mb-3 font-medium">
                    {srv.titleHi}
                  </p>
                )}

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                  {language === 'en' ? srv.shortDesc : srv.shortDescHi}
                </p>

                {/* Key Spec Bullets */}
                <div className="space-y-1.5 mb-6">
                  {srv.specs.slice(0, 3).map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions for each service card */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedService(srv)}
                  className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition"
                  title="View full service specifications"
                >
                  <Info className="w-3.5 h-3.5 text-amber-400" />
                  <span>Details</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleServiceWhatsApp(srv.title)}
                    className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366] text-emerald-400 hover:text-white border border-[#25D366]/30 transition"
                    title={`Chat on WhatsApp about ${srv.title}`}
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                  </button>

                  <button
                    onClick={() => onRequestQuote(srv.title)}
                    className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1 shadow transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Quote</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">
            No services found matching your search. Please adjust criteria or contact Er. Fahad Khan directly.
          </div>
        )}
      </div>

      {/* Modal View for detailed breakdown */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={onRequestQuote}
      />
    </section>
  );
};
