import React from 'react';
import { ServiceItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { X, CheckCircle2, MessageSquare, Send, ArrowRight } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onRequestQuote,
}) => {
  const { language } = useLanguage();

  if (!service) return null;

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello AARON CONSTRUCTIONS, I am interested in your service: "${service.title}". Please provide detailed quotation and process timeline for my site.`
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0F2342] border border-slate-700 rounded-3xl text-white shadow-2xl overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="p-6 bg-[#071120] border-b border-slate-800 flex items-start justify-between">
          <div>
            <div className="text-[11px] font-bold text-amber-400 uppercase tracking-widest mb-1">
              {service.category} · Er. Fahad Khan Technical Desk
            </div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
              {language === 'en' ? service.title : service.titleHi}
            </h3>
            <div className="mt-2 text-xs font-semibold text-amber-300">
              Starting from: {service.priceStarting}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div>
            <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">
              {language === 'en' ? 'Scope of Service' : 'कार्य का विवरण'}
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              {language === 'en' ? service.shortDesc : service.shortDescHi}
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">
              {language === 'en' ? 'Technical Inclusions & Quality Guarantees' : 'तकनीकी विशेषताएं एवं मानक'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.specs.map((spec, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/70 border border-slate-700 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
            <strong>Sambhal & UP Delivery Note:</strong> All drawings and execution are verified on-site by Chief Civil Engineer Er. Fahad Khan ensuring IS-code safety and local municipal guidelines.
          </div>
        </div>

        {/* Actions Footer */}
        <div className="p-5 bg-[#071120] border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-700 text-xs font-bold text-slate-300 hover:bg-slate-800 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleWhatsApp}
            className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5c] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onRequestQuote(service.title);
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition"
          >
            <Send className="w-4 h-4" />
            <span>Request Quotation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
