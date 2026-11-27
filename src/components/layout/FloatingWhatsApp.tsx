import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

interface FloatingWhatsAppProps {
  customMessage?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ customMessage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  const PHONE_RAW = '918750457653';
  const DEFAULT_MESSAGE =
    'Hello AARON CONSTRUCTIONS, I want to discuss my construction/architectural project. Please contact me regarding your services and quotation.';

  const handleOpenWhatsApp = (msg?: string) => {
    const textToSend = encodeURIComponent(msg || customMessage || DEFAULT_MESSAGE);
    const url = `https://wa.me/${PHONE_RAW}?text=${textToSend}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) {
      handleOpenWhatsApp();
      return;
    }
    const fullMsg = `Hello Er. Fahad Khan (AARON CONSTRUCTIONS),\n${quickQuery.trim()}`;
    handleOpenWhatsApp(fullMsg);
    setQuickQuery('');
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-20 md:bottom-8 right-4 md:right-6 z-50 flex flex-col items-end">
        {/* Quick Chat Popup */}
        {isOpen && (
          <div className="mb-3 w-72 sm:w-80 rounded-2xl bg-[#0F2342] border border-amber-500/30 text-white shadow-2xl overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-2">
            {/* Header */}
            <div className="bg-[#071120] p-3.5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
                  <MessageSquare className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Er. Fahad Khan</h4>
                  <span className="text-[10px] text-emerald-400 font-medium">AARON CONSTRUCTIONS Desk</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-3.5 space-y-3">
              <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700 text-xs text-slate-300 leading-relaxed">
                👋 Hello! Looking to plan, design 3D elevation, or construct in Sambhal / UP? Ask Er. Fahad Khan directly.
              </div>

              {/* Quick option buttons */}
              <div className="space-y-1.5">
                <button
                  onClick={() => handleOpenWhatsApp('Hello Er. Fahad Khan, I would like to book a Site Visit in Sambhal.')}
                  className="w-full text-left px-3 py-1.5 rounded-lg bg-slate-800 text-[11px] font-medium text-amber-300 hover:bg-slate-700 transition"
                >
                  📍 Book Site Visit in Sambhal
                </button>
                <button
                  onClick={() => handleOpenWhatsApp('Hello Er. Fahad Khan, please share quotation for 2D/3D House Planning & Elevation.')}
                  className="w-full text-left px-3 py-1.5 rounded-lg bg-slate-800 text-[11px] font-medium text-amber-300 hover:bg-slate-700 transition"
                >
                  📐 2D/3D House Plan & Elevation Quote
                </button>
                <button
                  onClick={() => handleOpenWhatsApp('Hello Er. Fahad Khan, I want to calculate construction with material cost for my plot.')}
                  className="w-full text-left px-3 py-1.5 rounded-lg bg-slate-800 text-[11px] font-medium text-amber-300 hover:bg-slate-700 transition"
                >
                  🏗️ Construction With Material Quotation
                </button>
              </div>

              {/* Custom input */}
              <form onSubmit={handleSendCustom} className="flex gap-1.5 pt-1">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="p-2 bg-[#25D366] text-white rounded-lg hover:bg-emerald-600 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Direct WhatsApp Contact"
          className="group relative flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3.5 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <MessageSquare className="w-6 h-6 fill-current text-white" />
          <span className="hidden sm:inline font-bold text-xs tracking-tight pr-1">
            WhatsApp Us
          </span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-[#0A192F]" />
        </button>
      </div>
    </>
  );
};
