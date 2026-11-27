import React from 'react';
import { Home, Grid, Calculator, Image, CalendarCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface BottomNavProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  onOpenSiteVisit: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeScreen,
  setActiveScreen,
  onOpenSiteVisit,
}) => {
  const { t } = useLanguage();

  const tabs = [
    { id: 'home', label: t('nav.home'), icon: Home },
    { id: 'services', label: t('nav.services'), icon: Grid },
    { id: 'calculator', label: 'Estimator', icon: Calculator },
    { id: 'projects', label: t('nav.projects'), icon: Image },
    { id: 'siteVisitAction', label: 'Book Visit', icon: CalendarCheck, isAction: true },
  ];

  const handleTabClick = (tab: typeof tabs[0]) => {
    if (tab.isAction) {
      onOpenSiteVisit();
    } else {
      setActiveScreen(tab.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#071120]/95 backdrop-blur-md border-t border-slate-800 text-slate-300 pb-safe">
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeScreen === tab.id;

          if (tab.isAction) {
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                className="flex flex-col items-center justify-center py-1 transition group text-amber-400 font-semibold active:scale-95"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 flex items-center justify-center shadow-lg -mt-3">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] tracking-tight mt-0.5 text-amber-400 font-bold">
                  {tab.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab)}
              className={`flex flex-col items-center justify-center py-1 transition ${
                isActive ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[10px] tracking-tight mt-1">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
