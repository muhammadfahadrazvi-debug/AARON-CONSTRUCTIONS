import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Phone, Calendar, Download, Menu, X, Shield, Globe } from 'lucide-react';

interface HeaderProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  onOpenSiteVisit: () => void;
  onOpenEnquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeScreen,
  setActiveScreen,
  onOpenSiteVisit,
  onOpenEnquiry,
}) => {
  const { language, toggleLanguage, t } = useLanguage();
  const { isInstallable, install, isIOS } = usePWAInstall();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'services', label: t('nav.services') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'calculator', label: t('nav.calculator') },
    { id: 'videos', label: t('nav.videos') },
  ];

  const handleNavClick = (id: string) => {
    setActiveScreen(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0A192F]/95 backdrop-blur-md border-b border-slate-800 text-white transition-all">
        {/* Top Bar 3-Zone Contract: Zone 1 (Wordmark) — Zone 2 (4-5 Nav Links) — Zone 3 (1 Primary Action + Utility) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          
          {/* Zone 1: Single text element wordmark with brand insignia */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-white ring-2 ring-amber-500/80 p-1 flex items-center justify-center shadow-md overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
              <img src="/assets/aistudio/unnamed_2f946df2.webp" alt="AARON" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-heading font-extrabold tracking-wider text-white">
                AARON <span className="text-amber-500">CONSTRUCTIONS</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-tight hidden sm:inline-block">
                Er. Fahad Khan · Sambhal, UP
              </span>
            </div>
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
                  activeScreen === item.id
                    ? 'text-amber-400 font-semibold border-b-2 border-amber-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('admin')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 flex items-center gap-1 ${
                activeScreen === 'admin'
                  ? 'text-amber-400 font-semibold border-b-2 border-amber-400'
                  : 'text-slate-400 hover:text-amber-300'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action + Compact Tools (Language & PWA Install) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition"
              title="Toggle English / हिन्दी"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* PWA Install Trigger if available */}
            {isInstallable && (
              <button
                onClick={install}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500/30 transition"
                title="Install PWA on your device"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('btn.installApp')}</span>
              </button>
            )}

            {isIOS && (
              <button
                onClick={() => setShowIOSModal(true)}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium hover:bg-slate-700 transition"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>iOS App</span>
              </button>
            )}

            {/* Primary Action Button */}
            <button
              onClick={onOpenSiteVisit}
              className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-lg shadow-sm transition-transform active:scale-95 whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">{t('hero.cta.book')}</span>
              <span className="sm:hidden">Book Visit</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu for Secondary Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#071120] border-b border-slate-800 px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  activeScreen === item.id
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  handleNavClick('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:bg-slate-800 flex items-center gap-2"
              >
                <Shield className="w-4 h-4 text-amber-500" />
                <span>Er. Fahad Khan Admin Portal</span>
              </button>
              
              {isInstallable && (
                <button
                  onClick={() => {
                    install();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-3 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Install Aaron Constructions PWA</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* iOS Safari Installation Guide Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-[#0F2342] border border-slate-700 p-6 text-white shadow-2xl">
            <h3 className="text-lg font-heading font-bold text-amber-400">Install on iPhone / iPad</h3>
            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              1. Tap the <strong>Share</strong> icon (box with up arrow) in Safari bottom bar.<br />
              2. Scroll down and tap <strong>Add to Home Screen</strong>.<br />
              3. Tap <strong>Add</strong> at top right to use AARON CONSTRUCTIONS as a native app!
            </p>
            <button
              onClick={() => setShowIOSModal(false)}
              className="mt-5 w-full rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};
