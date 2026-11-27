import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { en: 'Home', hi: 'होम' },
  'nav.services': { en: 'Services', hi: 'सेवाएं' },
  'nav.projects': { en: 'Projects', hi: 'प्रोजेक्ट्स' },
  'nav.calculator': { en: 'Cost Calculator', hi: 'लागत कैलकुलेटर' },
  'nav.siteVisit': { en: 'Book Site Visit', hi: 'साइट विजिट बुक करें' },
  'nav.videos': { en: 'Site Videos', hi: 'निर्माण वीडियो' },
  'nav.admin': { en: 'Admin Portal', hi: 'एडमिन पोर्टल' },

  // Hero
  'hero.badge': { en: 'Official Civil Engineering & Architecture Desk', hi: 'अधिकृत सिविल इंजीनियरिंग एवं आर्किटेक्चरल डेस्क' },
  'hero.heading': { en: 'Your Dream Home, Our Responsibility.', hi: 'आपका सपनों का आशियाना, हमारी जिम्मेदारी।' },
  'hero.tagline': { en: 'Build Smart • Build Strong • Build With Trust', hi: 'स्मार्ट निर्माण • मजबूत निर्माण • अटूट विश्वास' },
  'hero.desc': {
    en: 'Led by Er. Fahad Khan in Sambhal, UP. We specialize in Vastu-compliant 2D/3D house planning, earthquake-resilient RCC structures, turnkey construction, and luxury bespoke interiors.',
    hi: 'इंजीनियर फहद खान के नेतृत्व में संभल (उ.प्र.)। हम वास्तु अनुरूप 2D/3D हाउस प्लानिंग, भूकंपरोधी RCC स्ट्रक्चर, मटेरियल सहित पक्का निर्माण एवं आलीशान इंटीरियर्स के विशेषज्ञ हैं।'
  },
  'hero.cta.consult': { en: 'Get Free Consultation', hi: 'निःशुल्क परामर्श लें' },
  'hero.cta.book': { en: 'Book Site Visit', hi: 'साइट विजिट बुक करें' },
  'hero.cta.whatsapp': { en: 'WhatsApp Er. Fahad Khan', hi: 'इंजी. फहद खान से व्हाट्सएप पर बात करें' },

  // Sections
  'sec.services.title': { en: 'Complete Civil & Architectural Services', hi: 'सम्पूर्ण सिविल एवं आर्किटेक्चरल सेवाएं' },
  'sec.services.subtitle': { en: '18 specialized engineering and interior design solutions delivered with uncompromising structural standards.', hi: 'अत्याधुनिक 18 तकनीकी सेवाएं - गुणवत्ता, समयबद्धता और विश्वसनीयता के साथ।' },
  'sec.gallery.title': { en: 'Executed Projects & 3D Elevations', hi: 'पूर्ण प्रोजेक्ट्स एवं 3D एलिवेशन गैलरी' },
  'sec.gallery.subtitle': { en: 'Explore our residential villas, commercial complexes, RCC castings, and interior designs across Sambhal and Uttar Pradesh.', hi: 'संभल और उत्तर प्रदेश में हमारे द्वारा निर्मित मकान, कमर्शियल भवन व 3D डिजाइन देखें।' },
  'sec.calc.title': { en: 'Preliminary Construction Cost Estimator', hi: 'मकान निर्माण लागत कैलकुलेटर' },
  'sec.calc.subtitle': { en: 'Instant indicative budget calculation based on current Sambhal civil engineering material & labor rates.', hi: 'संभल के वर्तमान मटेरियल और लेबर दरों पर आधारित तुरंत अनुमानित लागत प्राप्त करें।' },
  'sec.why.title': { en: 'Why Choose AARON CONSTRUCTIONS', hi: 'आरोन कंस्ट्रक्शंस को ही क्यों चुनें?' },
  'sec.why.subtitle': { en: 'Civil engineering excellence under direct leadership of Er. Fahad Khan.', hi: 'इंजीनियर फहद खान के प्रत्यक्ष तकनीकी मार्गदर्शन में निर्माण।' },

  // Buttons & Common
  'btn.viewDetails': { en: 'View Details', hi: 'विस्तार से देखें' },
  'btn.requestQuote': { en: 'Request Quotation', hi: 'कोटेशन प्राप्त करें' },
  'btn.enquireWhatsApp': { en: 'Enquire on WhatsApp', hi: 'व्हाट्सएप पर पूछें' },
  'btn.submit': { en: 'Submit Details', hi: 'विवरण सबमिट करें' },
  'btn.close': { en: 'Close', hi: 'बंद करें' },
  'btn.call': { en: 'Call Er. Fahad Khan', hi: 'कॉल करें' },
  'btn.installApp': { en: 'Install App', hi: 'ऐप इंस्टॉल करें' },

  // Form Fields
  'form.name': { en: 'Full Name', hi: 'पूरा नाम' },
  'form.phone': { en: 'Calling Number', hi: 'मोबाइल नंबर' },
  'form.whatsapp': { en: 'WhatsApp Number', hi: 'व्हाट्सएप नंबर' },
  'form.location': { en: 'City / Site Location', hi: 'शहर / साइट का पता' },
  'form.plotSize': { en: 'Plot Dimensions (e.g. 25x50 ft / 1250 sqft)', hi: 'प्लॉट साइज (लंबाई x चौड़ाई)' },
  'form.budget': { en: 'Estimated Budget Range', hi: 'अनुमानित बजट' },
  'form.date': { en: 'Preferred Visit Date', hi: 'साइट विजिट की तारीख' },
  'form.requirements': { en: 'Additional Work Details', hi: 'आवश्यक कार्य का विवरण' },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aaron_lang');
      if (saved === 'en' || saved === 'hi') return saved;
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aaron_lang', lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const t = (key: string): string => {
    if (translations[key] && translations[key][language]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
