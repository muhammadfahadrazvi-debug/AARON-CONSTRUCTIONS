import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Youtube, Instagram, Facebook, Shield, Award, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface FooterProps {
  onOpenPrivacyTerms: () => void;
  onNavigate: (screen: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyTerms, onNavigate }) => {
  const { t, language } = useLanguage();

  const currentYear = 2026;

  return (
    <footer className="bg-[#071120] text-slate-400 border-t border-slate-800 text-xs pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white ring-2 ring-amber-500/70 p-1 flex items-center justify-center overflow-hidden shrink-0">
                <img src="/assets/aistudio/unnamed_2f946df2.webp" alt="AARON CONSTRUCTIONS" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-base font-heading font-extrabold text-white tracking-wide">
                  AARON <span className="text-amber-500">CONSTRUCTIONS</span>
                </h3>
                <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider block">
                  Er. Fahad Khan (Civil Engineer)
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Architectural planning, structural RCC design, and premium turnkey construction company based in Sambhal, Uttar Pradesh.'
                : 'वास्तुकला प्लानिंग, भूकंपरोधी RCC स्ट्रक्चरल डिजाइन और सम्पूर्ण पक्का मकान निर्माण कंपनी, संभल (उत्तर प्रदेश)।'}
            </p>

            <div className="pt-1">
              <span className="inline-block text-[11px] font-bold text-amber-400 border border-amber-500/30 bg-amber-500/10 px-3 py-1 rounded-md">
                Build Smart • Build Strong • Build With Trust
              </span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
              {language === 'en' ? 'Quick Links' : 'महत्वपूर्ण लिंक्स'}
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-amber-400 transition"
                >
                  18 Specialized Civil Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calculator')}
                  className="hover:text-amber-400 transition"
                >
                  Preliminary Cost Estimator (₹/Sq.ft)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('projects')}
                  className="hover:text-amber-400 transition"
                >
                  Portfolio & 3D Front Elevations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('videos')}
                  className="hover:text-amber-400 transition"
                >
                  Live Site Progress Videos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="hover:text-amber-400 transition flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-amber-500" />
                  <span>Er. Fahad Khan Admin Portal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Company Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
              {language === 'en' ? 'Registered Office' : 'कार्यालय का पता'}
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Near Badh Wali Masjid, Gola Shaheed ki Ziyarat, Sambhal, Uttar Pradesh 244302, India.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+918750457653" className="hover:text-white transition">
                  +91 8750457653
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/918750457653"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition"
                >
                  WhatsApp: +91 8750457653
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:info.aaronconstructions@gmail.com" className="hover:text-white transition">
                  info.aaronconstructions@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Social Media & Coverage Area */}
          <div className="space-y-3">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
              {language === 'en' ? 'Social Channels & Reach' : 'सोशल मीडिया एवं कार्यक्षेत्र'}
            </h4>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              <strong>Service Area:</strong> Sambhal, Chandausi, Moradabad, Badaun, and other locations across Uttar Pradesh (subject to project scale).
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.youtube.com/@aaronconstructions8256"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel @aaronconstructions8256"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-white flex items-center justify-center transition"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/aaronconstructions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-pink-600 text-white flex items-center justify-center transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/aaronconstructions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://maps.google.com/?q=Gola+Shaheed+ki+Ziyarat,+Sambhal,+Uttar+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Direction"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-amber-600 text-white flex items-center justify-center transition"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <a
                href="https://maps.google.com/?q=Gola+Shaheed+ki+Ziyarat,+Sambhal,+Uttar+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                <MapPin className="w-3 h-3" />
                <span>Open Google Map Directions to Sambhal Office</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {currentYear} AARON CONSTRUCTIONS. All Rights Reserved. Founder & CEO: Er. Fahad Khan.
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenPrivacyTerms}
              className="hover:text-slate-300 transition underline underline-offset-4"
            >
              Privacy Policy & Terms
            </button>
            <span>·</span>
            <span className="text-slate-400">PWA Version 1.0 (Sambhal, UP)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
