import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { APP_IMAGES } from '../../assets/images';
import { CalendarCheck, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HeroBannerProps {
  onOpenConsultation: () => void;
  onOpenSiteVisit: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenConsultation,
  onOpenSiteVisit,
}) => {
  const { t, language } = useLanguage();

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      'Hello AARON CONSTRUCTIONS, I want to discuss my construction/architectural project. Please contact me regarding your services and quotation.'
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden bg-[#0A192F] text-white pt-8 pb-16 md:pt-14 md:pb-24 border-b border-slate-800">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Heading, Tagline & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Quiet Trust Marker Kicker */}
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-400">
              {language === 'en'
                ? 'Civil Engineering & Architectural Excellence · Sambhal, UP'
                : 'सिविल इंजीनियरिंग एवं आर्किटेक्चरल विशेषज्ञता · संभल (उ.प्र.)'}
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight text-balance">
              {language === 'en' ? (
                <>
                  Your Dream Home, <br className="hidden sm:inline" />
                  <span className="text-amber-400">Our Responsibility.</span>
                </>
              ) : (
                <>
                  आपका सपनों का आशियाना, <br className="hidden sm:inline" />
                  <span className="text-amber-400">हमारी जिम्मेदारी।</span>
                </>
              )}
            </h1>

            {/* Tagline */}
            <div className="inline-block text-sm sm:text-base font-semibold text-amber-300 tracking-wide">
              Build Smart • Build Strong • Build With Trust
            </div>

            {/* Value Proposition Description */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {language === 'en'
                ? 'Under the direct civil engineering leadership of Er. Fahad Khan, AARON CONSTRUCTIONS delivers complete residential & commercial architectural planning, IS-code compliant RCC structural design, and turnkey material construction in Sambhal and across Uttar Pradesh.'
                : 'इंजीनियर फहद खान के नेतृत्व में, आरोन कंस्ट्रक्शंस संभल एवं उत्तर प्रदेश में वास्तु अनुरूप 2D/3D हाउस प्लानिंग, भूकंपरोधी RCC स्ट्रक्चर और उच्च कोटि के मटेरियल सहित पक्का निर्माण सुनिश्चित करता है।'}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition transform active:scale-95"
              >
                <span>{t('hero.cta.consult')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenSiteVisit}
                className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <CalendarCheck className="w-4 h-4 text-amber-400" />
                <span>{t('hero.cta.book')}</span>
              </button>

              <button
                onClick={handleWhatsApp}
                className="px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5c] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp Us</span>
              </button>
            </div>

            {/* Engineering Standard Proof Strip */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Vastu Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>IS 456 RCC Grade</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Fe-550 TMT Steel</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Cost Overrun</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero High-Fidelity Architectural Visual Asset */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800 group">
              <img
                src={APP_IMAGES.hero}
                alt="AARON CONSTRUCTIONS Villa Project"
                className="w-full h-80 sm:h-96 lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Measured contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071120] via-transparent to-transparent opacity-80" />

              {/* Floating Overlay Badge on Media */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0A192F]/90 backdrop-blur-md border border-slate-700 text-white flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
                    {language === 'en' ? 'Featured Execution' : 'विशेष निर्माण'}
                  </div>
                  <div className="text-sm font-heading font-bold text-white">
                    Modern Luxury Villa Design
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Civil Lines, Sambhal · Designed by Er. Fahad Khan
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-amber-400 block tabular-nums">
                    3,200 SQ.FT
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    Turnkey Handover
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
