import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SplashScreen } from './components/layout/SplashScreen';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { Footer } from './components/layout/Footer';
import { HeroBanner } from './components/home/HeroBanner';
import { ServicesSection } from './components/services/ServicesSection';
import { ConstructionCostEstimator } from './components/calculator/ConstructionCostEstimator';
import { ProjectGallery } from './components/gallery/ProjectGallery';
import { YouTubeVideoSection } from './components/videos/YouTubeVideoSection';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { CustomerEnquiryModal } from './components/enquiry/CustomerEnquiryModal';
import { SiteVisitBookingModal } from './components/booking/SiteVisitBookingModal';
import { PrivacyTermsModal } from './components/modals/PrivacyTermsModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import {
  ServiceItem,
  ProjectItem,
  RatesConfig,
  ConstructionVideo,
  TestimonialItem,
  CompanySettings,
  AnnouncementItem,
} from './types';
import {
  Compass,
  Layers,
  Home,
  Hammer,
  ShieldCheck,
  Building2,
  Calendar,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Award,
} from 'lucide-react';

// Robust Fallback Initial Data (matches backend data schema)
const FALLBACK_RATES: RatesConfig = {
  WITH_MATERIAL: {
    BASIC: {
      rate: 1350,
      title: 'Basic Economy (आवश्यक निर्माण)',
      summary: 'Solid reliable construction with standard ISI grade materials.',
      inclusions: [
        'Branded Fe-500 Grade TMT Steel (Kamdhenu / Rathi)',
        'Ultratech / Ambuja Grade 43 Cement',
        'Standard kiln red brick masonry',
        'RCC M20 mix machine mixed',
        'Vitrified floor tiles (up to ₹45/sq.ft value)',
        'Anchor / Havells standard switches & concealed conduits',
        'Asian Paints Tractor Emulsion interior paint'
      ],
      exclusions: ['Modular kitchen woodwork', 'False ceiling gypsum work', 'Boundary wall']
    },
    STANDARD: {
      rate: 1650,
      title: 'Standard Quality (सर्वश्रेष्ठ एवं लोकप्रिय)',
      summary: 'Most requested package in Sambhal offering high-grade durability and modern aesthetic finish.',
      inclusions: [
        'Tata Tiscon / Jindal Panther Fe-550D TMT Steel',
        'UltraTech Super / ACC Gold Cement',
        'Premium A-Class kiln bricks with washed river sand',
        'RCC M25 concrete with mechanical vibration',
        'Anti-termite chemical soil injection treatment',
        'Large vitrified double-charged tiles (up to ₹65/sq.ft)',
        'Granite kitchen counter with stainless sink',
        'Jaquar / Kohler bathroom sanitary & CP fittings',
        'Finolex fire-retardant wiring with Legrand modular switches',
        'Er. Fahad Khan structural milestone quality certifications'
      ],
      exclusions: ['Loose furniture & curtains', 'Solar rooftop setup']
    },
    PREMIUM: {
      rate: 2150,
      title: 'Luxury Turnkey (अल्ट्रा-प्रीमियम फिनिश)',
      summary: 'Architectural-grade luxury residence with turnkey designer interior finishes.',
      inclusions: [
        'Tata Tiscon 550D Corrosion Resistant Steel throughout',
        'UltraTech Weather Plus hydrophobic cement',
        'Italian marble / 4x2 GVT glazed vitrified tile options',
        'Saint-Gobain false ceiling in all rooms with LED cove lighting',
        'Full modular kitchen with German soft-close fittings',
        'Teakwood main door with digital smart biometric lock',
        'UPVC slim-profile aluminum sliding windows',
        'Complete exterior elevation stone cladding accents',
        '10-year structural engineering warranty certificate'
      ],
      exclusions: ['Chandelier & loose artworks', 'Central HVAC cooling system']
    }
  },
  LABOUR_ONLY: {
    BASIC: {
      rate: 220,
      title: 'Basic Labour (साधारण लेबर ठेका)',
      summary: 'Client purchases materials, we supply masons for basic civil construction.',
      inclusions: ['Earthwork excavation', 'Brick masonry laying', 'RCC casting labor', 'Rough plastering'],
      exclusions: ['Tile fixing labor', 'Plumbing & electrical routing labor']
    },
    STANDARD: {
      rate: 280,
      title: 'Standard Civil & Finishing Labour',
      summary: 'Complete skilled workforce under Er. Fahad Khan technical supervision.',
      inclusions: ['All foundation, column & slab work', 'Steel shuttering plates', 'Tile fixing & waterproofing', 'Conduit wall cutting'],
      exclusions: ['Woodwork and modular furniture labor']
    },
    PREMIUM: {
      rate: 360,
      title: 'Architectural Grade Master Labour',
      summary: 'Master craftsmen specialized in laser level alignment, Italian marble polishing, and designer facades.',
      inclusions: ['Complete civil, tile, plaster, plumbing & electrical labor', 'Laser-guided flooring alignment', 'Waterproofing pond testing', 'Elevation stone cladding'],
      exclusions: ['Material costs of any nature']
    }
  }
};

const MainAppContent: React.FC = () => {
  const { language } = useLanguage();

  // Screen State
  const [activeScreen, setActiveScreen] = useState('home');

  // Modals State
  const [siteVisitModalOpen, setSiteVisitModalOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<string | undefined>(undefined);

  // Data State
  const [rates, setRates] = useState<RatesConfig>(FALLBACK_RATES);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [videos, setVideos] = useState<ConstructionVideo[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [settings, setSettings] = useState<CompanySettings>({
    companyName: 'AARON CONSTRUCTIONS',
    tagline: 'Build Smart • Build Strong • Build With Trust',
    founder: 'Er. Fahad Khan',
    designation: 'Founder & Chief Civil Engineer',
    phone: '+91 8750457653',
    whatsappNumber: '+91 8750457653',
    whatsappRaw: '918750457653',
    email: 'info.aaronconstructions@gmail.com',
    officeAddress: 'Near Badh Wali Masjid, Gola Shaheed ki Ziyarat, Sambhal, Uttar Pradesh 244302, India',
    serviceArea: 'Sambhal, Chandausi, Moradabad, Badaun, and other locations across Uttar Pradesh',
    googleMapsUrl: 'https://maps.google.com/?q=Gola+Shaheed+ki+Ziyarat,+Sambhal,+Uttar+Pradesh',
    youtubeHandle: '@aaronconstructions8256',
    youtubeUrl: 'https://www.youtube.com/@aaronconstructions8256',
    instagramUrl: 'https://www.instagram.com/aaronconstructions',
    facebookUrl: 'https://www.facebook.com/aaronconstructions',
  });

  const loadAllData = async () => {
    try {
      const [srvRes, projRes, ratesRes, vidRes, testRes, annRes, setRes] = await Promise.all([
        fetch('/api/services'),
        fetch('/api/projects'),
        fetch('/api/rates'),
        fetch('/api/videos'),
        fetch('/api/testimonials'),
        fetch('/api/announcements'),
        fetch('/api/settings'),
      ]);

      if (srvRes.ok) {
        const s = await srvRes.json();
        if (s.data?.length) setServices(s.data);
      }
      if (projRes.ok) {
        const p = await projRes.json();
        if (p.data?.length) setProjects(p.data);
      }
      if (ratesRes.ok) {
        const r = await ratesRes.json();
        if (r.data) setRates(r.data);
      }
      if (vidRes.ok) {
        const v = await vidRes.json();
        if (v.data?.length) setVideos(v.data);
      }
      if (testRes.ok) {
        const t = await testRes.json();
        if (t.data?.length) setTestimonials(t.data);
      }
      if (annRes.ok) {
        const a = await annRes.json();
        if (a.data) setAnnouncements(a.data);
      }
      if (setRes.ok) {
        const s = await setRes.json();
        if (s.data) setSettings(s.data);
      }
    } catch (e) {
      console.warn('API fetch warning, using seeded defaults:', e);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleRequestQuote = (serviceTitle: string) => {
    setPreSelectedService(serviceTitle);
    setEnquiryModalOpen(true);
  };

  const activeAnnouncement = announcements.find((a) => a.active);

  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-100 flex flex-col selection:bg-amber-500 selection:text-slate-950">
      
      {/* Promotional Top Announcement Strip (if active) */}
      {activeAnnouncement && activeScreen !== 'admin' && (
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 px-4 py-2 text-center text-xs font-bold flex items-center justify-center gap-2 shadow-sm">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="truncate">{activeAnnouncement.title}: {activeAnnouncement.text}</span>
          <button
            onClick={() => {
              setPreSelectedService('3D Front Elevation');
              setEnquiryModalOpen(true);
            }}
            className="hidden sm:inline-block underline ml-2 hover:opacity-80"
          >
            Claim Offer →
          </button>
        </div>
      )}

      {/* Main Header */}
      {activeScreen !== 'admin' && (
        <Header
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          onOpenSiteVisit={() => setSiteVisitModalOpen(true)}
          onOpenEnquiry={() => setEnquiryModalOpen(true)}
        />
      )}

      {/* VIEW SWITCHER */}
      <main className="flex-1">
        {activeScreen === 'admin' ? (
          <AdminDashboard
            onBackToApp={() => setActiveScreen('home')}
            onRefreshData={loadAllData}
            rates={rates}
            services={services}
            projects={projects}
            testimonials={testimonials}
            settings={settings}
          />
        ) : activeScreen === 'services' ? (
          <div className="pt-4">
            <ServicesSection
              services={services}
              onRequestQuote={handleRequestQuote}
            />
          </div>
        ) : activeScreen === 'projects' ? (
          <div className="pt-4">
            <ProjectGallery
              projects={projects}
              onRequestConsultation={(title) => handleRequestQuote(title)}
            />
          </div>
        ) : activeScreen === 'calculator' ? (
          <div className="pt-4">
            <ConstructionCostEstimator
              rates={rates}
              onBookSiteVisit={() => setSiteVisitModalOpen(true)}
            />
          </div>
        ) : activeScreen === 'videos' ? (
          <div className="pt-4">
            <YouTubeVideoSection videos={videos} />
          </div>
        ) : (
          /* HOME SCREEN (Comprehensive Landing & Discovery Experience) */
          <div>
            {/* Hero Banner with Brand Messaging & Visual Asset */}
            <HeroBanner
              onOpenConsultation={() => setEnquiryModalOpen(true)}
              onOpenSiteVisit={() => setSiteVisitModalOpen(true)}
            />

            {/* Quick Service Categories Grid */}
            <section className="py-12 bg-[#071120] border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  
                  <button
                    onClick={() => setActiveScreen('services')}
                    className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800 hover:border-amber-500/40 text-left transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-heading font-bold text-white group-hover:text-amber-300">
                      2D / 3D House Planning
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Vastu layouts, municipal approval & 3D elevations.
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveScreen('services')}
                    className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800 hover:border-amber-500/40 text-left transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Hammer className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-heading font-bold text-white group-hover:text-amber-300">
                      Turnkey Construction
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Tata steel, UltraTech cement & A-grade kiln bricks.
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveScreen('services')}
                    className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800 hover:border-amber-500/40 text-left transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-heading font-bold text-white group-hover:text-amber-300">
                      RCC & Structural Design
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Earthquake-safe footings, columns & slab bar bending.
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveScreen('services')}
                    className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800 hover:border-amber-500/40 text-left transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-heading font-bold text-white group-hover:text-amber-300">
                      Commercial & Interiors
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Complexes, schools, modular kitchen & false ceilings.
                    </p>
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Preview of Services */}
            <ServicesSection
              services={services}
              onRequestQuote={handleRequestQuote}
            />

            {/* Interactive Preliminary Cost Estimator */}
            <ConstructionCostEstimator
              rates={rates}
              onBookSiteVisit={() => setSiteVisitModalOpen(true)}
            />

            {/* Project Gallery & 3D Elevations */}
            <ProjectGallery
              projects={projects}
              onRequestConsultation={(title) => handleRequestQuote(title)}
            />

            {/* Site Progress Videos (YouTube Integration) */}
            <YouTubeVideoSection videos={videos} />

            {/* Why Choose Us & Verified Testimonials */}
            <WhyChooseUs testimonials={testimonials} />

            {/* Direct Office & Location Card */}
            <section className="py-16 bg-[#071120] text-white border-t border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0F2342] to-[#0A1629] border border-slate-700 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-7 space-y-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                      Sambhal Head Office · Meet Er. Fahad Khan
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                      Visit Our Engineering Office or Schedule an On-Site Inspection
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Whether you have an empty plot in Sambhal, Chandausi, or Moradabad, or want to renovate an existing structure, our team provides complete architectural blueprinting and structural guidance.
                    </p>

                    <div className="space-y-2.5 pt-2 text-xs">
                      <div className="flex items-start gap-2.5 text-slate-300">
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>Near Badh Wali Masjid, Gola Shaheed ki Ziyarat, Sambhal, Uttar Pradesh 244302</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-slate-300">
                        <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                        <a href="tel:+918750457653" className="hover:text-amber-300 font-mono font-bold">
                          +91 8750457653
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5 text-slate-300">
                        <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                        <a href="mailto:info.aaronconstructions@gmail.com" className="hover:text-amber-300">
                          info.aaronconstructions@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-3">
                    <button
                      onClick={() => setSiteVisitModalOpen(true)}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Free Site Visit in Sambhal</span>
                    </button>

                    <a
                      href="https://maps.google.com/?q=Gola+Shaheed+ki+Ziyarat,+Sambhal,+Uttar+Pradesh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition"
                    >
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <span>Open Location on Google Maps</span>
                    </a>

                    <a
                      href={`https://wa.me/918750457653?text=${encodeURIComponent(
                        'Hello Er. Fahad Khan, I want to discuss my construction/architectural project in Sambhal.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Direct WhatsApp with Founder</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Global Modals */}
      <SiteVisitBookingModal
        isOpen={siteVisitModalOpen}
        onClose={() => setSiteVisitModalOpen(false)}
        onSuccess={loadAllData}
      />

      <CustomerEnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => {
          setEnquiryModalOpen(false);
          setPreSelectedService(undefined);
        }}
        allServices={services}
        preSelectedService={preSelectedService}
        onSuccess={loadAllData}
      />

      <PrivacyTermsModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />

      {/* Floating WhatsApp Action Button (Active on every major screen) */}
      {activeScreen !== 'admin' && <FloatingWhatsApp />}

      {/* Mobile Ergonomic Bottom Tab Navigation */}
      {activeScreen !== 'admin' && (
        <BottomNav
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          onOpenSiteVisit={() => setSiteVisitModalOpen(true)}
        />
      )}

      {/* Corporate Civil Engineering Footer */}
      {activeScreen !== 'admin' && (
        <Footer
          onOpenPrivacyTerms={() => setPrivacyModalOpen(true)}
          onNavigate={(screen) => {
            setActiveScreen(screen);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <SplashScreen />
      <MainAppContent />
    </LanguageProvider>
  );
}
