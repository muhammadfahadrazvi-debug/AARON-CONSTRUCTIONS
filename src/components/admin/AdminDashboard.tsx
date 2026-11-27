import React, { useState, useEffect } from 'react';
import {
  CustomerEnquiry,
  SiteVisitBookingItem,
  RatesConfig,
  ServiceItem,
  ProjectItem,
  TestimonialItem,
  CompanySettings,
  AnnouncementItem,
} from '../../types';
import {
  Shield,
  Users,
  Calendar,
  Layers,
  Image,
  Sliders,
  DollarSign,
  CheckCircle,
  Clock,
  Trash2,
  Edit,
  Plus,
  MessageSquare,
  LogOut,
  RefreshCw,
  Bell,
  Settings,
  Video,
  FileText,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

interface AdminDashboardProps {
  onBackToApp: () => void;
  onRefreshData: () => void;
  rates: RatesConfig;
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  settings: CompanySettings;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToApp,
  onRefreshData,
  rates: initialRates,
  services: initialServices,
  projects: initialProjects,
  testimonials: initialTestimonials,
  settings: initialSettings,
}) => {
  // Authentication State
  const [authToken, setAuthToken] = useState<string | null>(() => {
    return localStorage.getItem('aaron_admin_token');
  });
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<
    'analytics' | 'enquiries' | 'bookings' | 'rates' | 'services' | 'projects' | 'announcements' | 'settings'
  >('analytics');

  // Live Backend Data
  const [stats, setStats] = useState<any>(null);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [bookings, setBookings] = useState<SiteVisitBookingItem[]>([]);
  const [rates, setRates] = useState<RatesConfig>(initialRates);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [companySettings, setCompanySettings] = useState<CompanySettings>(initialSettings);
  const [loadingData, setLoadingData] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');

  // Selected Item for View/Edit
  const [selectedEnquiry, setSelectedEnquiry] = useState<CustomerEnquiry | null>(null);

  // New Service Modal
  const [showAddService, setShowAddService] = useState(false);
  const [newServiceForm, setNewServiceForm] = useState({
    title: '',
    titleHi: '',
    category: 'Construction',
    priceStarting: '₹1,500 / sq.ft',
    shortDesc: '',
    shortDescHi: '',
    specs: 'Standard Grade Cement, Fe-550 Steel, Quality bricks',
  });

  // New Project Modal
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjectForm, setNewProjectForm] = useState({
    title: '',
    category: 'Residential Buildings',
    location: 'Sambhal, UP',
    description: '',
    imageUrl: '/src/assets/images/hero_modern_architecture_1792238101637.jpg',
    videoUrl: '',
    completionStatus: 'Completed',
    isDemo: false,
    areaSqFt: 2000,
  });

  // Rate Editing State
  const [editableRates, setEditableRates] = useState<RatesConfig>(initialRates);

  const showNotification = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(''), 4000);
  };

  const fetchAdminData = async (token = authToken) => {
    if (!token) return;
    setLoadingData(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };

      // Stats
      const statsRes = await fetch('/api/stats', { headers });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.data);
      }

      // Enquiries
      const enqRes = await fetch('/api/enquiries', { headers });
      if (enqRes.ok) {
        const enqData = await enqRes.json();
        setEnquiries(enqData.data);
      }

      // Bookings
      const bookRes = await fetch('/api/bookings', { headers });
      if (bookRes.ok) {
        const bookData = await bookRes.json();
        setBookings(bookData.data);
      }

      // Announcements
      const annRes = await fetch('/api/announcements');
      if (annRes.ok) {
        const annData = await annRes.json();
        setAnnouncements(annData.data);
      }

      // Rates
      const ratesRes = await fetch('/api/rates');
      if (ratesRes.ok) {
        const ratesData = await ratesRes.json();
        setRates(ratesData.data);
        setEditableRates(ratesData.data);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (authToken) {
      fetchAdminData(authToken);
    }
  }, [authToken]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput, password: pinInput }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setAuthToken(data.token);
        localStorage.setItem('aaron_admin_token', data.token);
        fetchAdminData(data.token);
      } else {
        setLoginError(data.error || 'Authentication failed. Check PIN or password.');
      }
    } catch (err) {
      setLoginError('Server connection error.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    localStorage.removeItem('aaron_admin_token');
  };

  // Manage Bookings
  const handleUpdateBookingStatus = async (bookingId: string, newStatus: 'Confirmed' | 'Completed') => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          status: newStatus,
          adminRemarks: `Status updated by Er. Fahad Khan to ${newStatus} on ${new Date().toLocaleDateString()}`,
        }),
      });

      if (res.ok) {
        showNotification(`Booking #${bookingId} marked as ${newStatus}`);
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!confirm('Are you sure you want to delete this site visit booking?')) return;
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        showNotification('Site visit booking deleted');
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Manage Enquiries
  const handleToggleEnquiryReviewed = async (enquiryId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/enquiries/${enquiryId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ isReviewed: !currentStatus }),
      });
      if (res.ok) {
        showNotification('Enquiry review status updated');
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEnquiry = async (enquiryId: string) => {
    if (!confirm('Delete this customer enquiry record?')) return;
    try {
      const res = await fetch(`/api/enquiries/${enquiryId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        showNotification('Enquiry deleted');
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Save Rates
  const handleSaveRates = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/rates', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(editableRates),
      });
      if (res.ok) {
        showNotification('Construction rates updated in real-time for customer calculator!');
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add Service
  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const specsArray = newServiceForm.specs.split(',').map((s) => s.trim()).filter(Boolean);
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          ...newServiceForm,
          specs: specsArray,
        }),
      });

      if (res.ok) {
        showNotification('New Service successfully added to catalog');
        setShowAddService(false);
        onRefreshData();
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add Project
  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(newProjectForm),
      });

      if (res.ok) {
        showNotification('Project added to company portfolio');
        setShowAddProject(false);
        onRefreshData();
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // If Not Authenticated, show Login Screen
  if (!authToken) {
    return (
      <div className="min-h-screen bg-[#071120] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0F2342] border border-amber-500/40 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto mb-3">
              <Shield className="w-8 h-8 text-amber-400" />
            </div>
            <h2 className="text-2xl font-heading font-extrabold text-white">
              Er. Fahad Khan Portal
            </h2>
            <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider mt-1">
              AARON CONSTRUCTIONS Management Desk
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Secure administrator access for enquiries, bookings, rates, and projects.
            </p>
          </div>

          {loginError && (
            <div className="p-3 mb-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                Admin Security PIN or Master Password
              </label>
              <input
                type="password"
                required
                placeholder="Enter 4-digit PIN (8750) or Password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono tracking-widest"
              />
              <div className="flex justify-between items-center mt-2 text-[11px] text-slate-400">
                <span>Default Demo PIN: <strong className="text-amber-400 font-mono">8750</strong></span>
                <span>or password: <strong className="text-amber-400 font-mono">admin</strong></span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition"
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>

            <button
              type="button"
              onClick={onBackToApp}
              className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-xs font-semibold transition"
            >
              ← Return to Public Website
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#071120] text-white pb-20">
      
      {/* Admin Top Navigation */}
      <header className="bg-[#0A192F] border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white ring-2 ring-amber-500/70 p-1 flex items-center justify-center overflow-hidden shrink-0">
              <img src="/assets/aistudio/unnamed_2f946df2.webp" alt="AARON" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-sm font-heading font-extrabold text-white">
                AARON CONSTRUCTIONS
              </span>
              <span className="text-[10px] text-amber-400 block -mt-0.5 font-semibold">
                Er. Fahad Khan · Executive Portal
              </span>
            </div>
          </div>

          {actionSuccessMsg && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs rounded-full">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>{actionSuccessMsg}</span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchAdminData()}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin text-amber-400' : ''}`} />
            </button>

            <button
              onClick={onBackToApp}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              Live App
            </button>

            <button
              onClick={handleLogout}
              className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 border-b border-slate-800">
          {[
            { id: 'analytics', label: 'Overview & KPIs', icon: Sliders },
            { id: 'enquiries', label: `Customer Enquiries (${enquiries.length})`, icon: Users },
            { id: 'bookings', label: `Site Visits (${bookings.length})`, icon: Calendar },
            { id: 'rates', label: 'Cost Calculator Rates', icon: DollarSign },
            { id: 'services', label: '18 Services Catalog', icon: Layers },
            { id: 'projects', label: 'Portfolio Projects', icon: Image },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-[#0F2342] text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* KPI Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800">
                <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Enquiries</span>
                <div className="text-3xl font-extrabold text-white mt-1 tabular-nums">
                  {enquiries.length}
                </div>
                <div className="text-xs text-amber-400 mt-1">
                  {enquiries.filter((e) => !e.isReviewed).length} Pending Review
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800">
                <span className="text-[11px] text-slate-400 uppercase font-semibold">Site Visit Requests</span>
                <div className="text-3xl font-extrabold text-white mt-1 tabular-nums">
                  {bookings.length}
                </div>
                <div className="text-xs text-amber-400 mt-1">
                  {bookings.filter((b) => b.status === 'Pending').length} Awaiting Confirmation
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800">
                <span className="text-[11px] text-slate-400 uppercase font-semibold">Confirmed Visits</span>
                <div className="text-3xl font-extrabold text-emerald-400 mt-1 tabular-nums">
                  {bookings.filter((b) => b.status === 'Confirmed').length}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Sambhal & Uttar Pradesh
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0F2342] border border-slate-800">
                <span className="text-[11px] text-slate-400 uppercase font-semibold">Services Active</span>
                <div className="text-3xl font-extrabold text-white mt-1 tabular-nums">
                  18
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Civil, RCC, 3D & Turnkey
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Enquiries Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Site Visits Requiring Attention */}
              <div className="p-6 rounded-2xl bg-[#0F2342] border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Site Visits Pending Er. Fahad Khan Confirmation</span>
                  </h3>
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-3">
                  {bookings.filter((b) => b.status === 'Pending').slice(0, 3).map((b) => (
                    <div key={b.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white">{b.customerName}</span>
                        <div className="text-slate-400 text-[11px] mt-0.5">
                          📍 {b.projectLocation} · 📅 {b.preferredDate}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateBookingStatus(b.id, 'Confirmed')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-500"
                        >
                          Confirm
                        </button>
                      </div>
                    </div>
                  ))}
                  {bookings.filter((b) => b.status === 'Pending').length === 0 && (
                    <div className="text-xs text-slate-500 text-center py-4">
                      All site visits currently reviewed!
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Enquiries Preview */}
              <div className="p-6 rounded-2xl bg-[#0F2342] border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>Latest Customer Enquiries</span>
                  </h3>
                  <button
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    View All
                  </button>
                </div>

                <div className="space-y-3">
                  {enquiries.slice(0, 3).map((e) => (
                    <div key={e.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{e.customerName}</span>
                          {!e.isReviewed && (
                            <span className="w-2 h-2 rounded-full bg-amber-400" title="Unread" />
                          )}
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5">
                          {e.cityLocation} · {e.propertyType} · {e.plotDimensions || 'No plot size'}
                        </div>
                      </div>
                      <a
                        href={`https://wa.me/91${e.whatsappNumber || e.mobileNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#25D366]/20 text-emerald-400 hover:bg-[#25D366] hover:text-white transition"
                        title="Chat with Customer"
                      >
                        <MessageSquare className="w-4 h-4 fill-current" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOMER ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-heading font-bold text-white">
                  Customer Enquiries ({enquiries.length})
                </h3>
                <p className="text-xs text-slate-400">
                  Stored securely in persistent backend database. Click WhatsApp to instantly reply to clients.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0F2342]">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Contact</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Plot & Budget</th>
                    <th className="p-3.5">Services Needed</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {enquiries.map((e) => (
                    <tr key={e.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-3.5">
                        <span className="font-bold text-white block">{e.customerName}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{e.id}</span>
                      </td>
                      <td className="p-3.5">
                        <div className="font-mono text-slate-300">{e.mobileNumber}</div>
                        {e.whatsappNumber && (
                          <span className="text-[10px] text-emerald-400 font-mono">WA: {e.whatsappNumber}</span>
                        )}
                      </td>
                      <td className="p-3.5">
                        <span className="text-slate-300">{e.cityLocation}</span>
                        <span className="text-[10px] text-slate-500 block">{e.propertyType}</span>
                      </td>
                      <td className="p-3.5">
                        <div className="text-slate-300">{e.plotDimensions || '—'}</div>
                        <span className="text-[10px] text-amber-400 font-semibold">{e.constructionBudget}</span>
                      </td>
                      <td className="p-3.5 max-w-xs">
                        <span className="text-slate-300 truncate block">
                          {e.requiredServices.join(', ') || 'General Enquiry'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <button
                          onClick={() => handleToggleEnquiryReviewed(e.id, e.isReviewed)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${
                            e.isReviewed
                              ? 'bg-slate-800 text-slate-400 border-slate-700'
                              : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          }`}
                        >
                          {e.isReviewed ? 'Reviewed' : 'New / Unread'}
                        </button>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={`https://wa.me/91${e.whatsappNumber || e.mobileNumber}?text=${encodeURIComponent(
                              `Hello ${e.customerName}, Er. Fahad Khan here from AARON CONSTRUCTIONS Sambhal regarding your enquiry (${e.id}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[#25D366]/20 text-emerald-400 hover:bg-[#25D366] hover:text-white transition"
                            title="WhatsApp Client"
                          >
                            <MessageSquare className="w-3.5 h-3.5 fill-current" />
                          </a>

                          <button
                            onClick={() => setSelectedEnquiry(e)}
                            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                            title="View Full Details"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteEnquiry(e.id)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                            title="Delete Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SITE VISIT BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-bold text-white">
                Site Visit Appointments ({bookings.length})
              </h3>
              <p className="text-xs text-slate-400">
                Rule: Bookings remain <strong>Pending</strong> until verified and confirmed by you.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0F2342]">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">Client Name</th>
                    <th className="p-3.5">Phone Number</th>
                    <th className="p-3.5">Site Location & Landmark</th>
                    <th className="p-3.5">Requested Date & Slot</th>
                    <th className="p-3.5">Work Description</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Verification Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-3.5 font-bold text-white">{b.customerName}</td>
                      <td className="p-3.5 font-mono text-slate-300">{b.mobileNumber}</td>
                      <td className="p-3.5">
                        <span className="text-white block">{b.projectLocation}</span>
                        {b.landmark && (
                          <span className="text-[10px] text-slate-400">Near: {b.landmark}</span>
                        )}
                      </td>
                      <td className="p-3.5">
                        <span className="font-semibold text-white block">{b.preferredDate}</span>
                        <span className="text-[10px] text-amber-400">{b.preferredTime}</span>
                      </td>
                      <td className="p-3.5 max-w-xs text-slate-300 truncate">
                        {b.workDescription || 'Site Inspection'}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            b.status === 'Confirmed'
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                              : b.status === 'Completed'
                              ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                              : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {b.status === 'Pending' && (
                            <button
                              onClick={() => handleUpdateBookingStatus(b.id, 'Confirmed')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                            >
                              Confirm
                            </button>
                          )}
                          {b.status === 'Confirmed' && (
                            <button
                              onClick={() => handleUpdateBookingStatus(b.id, 'Completed')}
                              className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px]"
                            >
                              Done
                            </button>
                          )}
                          <a
                            href={`https://wa.me/91${b.whatsappNumber || b.mobileNumber}?text=${encodeURIComponent(
                              `Hello ${b.customerName}, Er. Fahad Khan from AARON CONSTRUCTIONS. Regarding your site visit on ${b.preferredDate} at ${b.projectLocation}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[#25D366]/20 text-emerald-400 hover:bg-[#25D366] hover:text-white"
                          >
                            <MessageSquare className="w-3.5 h-3.5 fill-current" />
                          </a>
                          <button
                            onClick={() => handleDeleteBooking(b.id)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: CONFIGURABLE RATES */}
        {activeTab === 'rates' && (
          <form onSubmit={handleSaveRates} className="space-y-8 max-w-4xl">
            <div>
              <h3 className="text-lg font-heading font-bold text-white">
                Construction Rates Configurator (₹ / Sq.Ft)
              </h3>
              <p className="text-xs text-slate-400">
                Adjust rates per square foot in Sambhal. Changes immediately update client-facing cost calculator.
              </p>
            </div>

            {/* With Material Rates */}
            <div className="p-6 rounded-2xl bg-[#0F2342] border border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                1. With Material (Turnkey Contract) Rates
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Basic Economy Rate (₹/sq.ft)
                  </label>
                  <input
                    type="number"
                    value={editableRates.WITH_MATERIAL.BASIC.rate}
                    onChange={(e) =>
                      setEditableRates({
                        ...editableRates,
                        WITH_MATERIAL: {
                          ...editableRates.WITH_MATERIAL,
                          BASIC: { ...editableRates.WITH_MATERIAL.BASIC, rate: Number(e.target.value) },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Standard Quality Rate (₹/sq.ft)
                  </label>
                  <input
                    type="number"
                    value={editableRates.WITH_MATERIAL.STANDARD.rate}
                    onChange={(e) =>
                      setEditableRates({
                        ...editableRates,
                        WITH_MATERIAL: {
                          ...editableRates.WITH_MATERIAL,
                          STANDARD: { ...editableRates.WITH_MATERIAL.STANDARD, rate: Number(e.target.value) },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Premium Luxury Rate (₹/sq.ft)
                  </label>
                  <input
                    type="number"
                    value={editableRates.WITH_MATERIAL.PREMIUM.rate}
                    onChange={(e) =>
                      setEditableRates({
                        ...editableRates,
                        WITH_MATERIAL: {
                          ...editableRates.WITH_MATERIAL,
                          PREMIUM: { ...editableRates.WITH_MATERIAL.PREMIUM, rate: Number(e.target.value) },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-white"
                  />
                </div>
              </div>
            </div>

            {/* Labour Only Rates */}
            <div className="p-6 rounded-2xl bg-[#0F2342] border border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                2. Labour Only Contract Rates
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Basic Labour (₹/sq.ft)
                  </label>
                  <input
                    type="number"
                    value={editableRates.LABOUR_ONLY.BASIC.rate}
                    onChange={(e) =>
                      setEditableRates({
                        ...editableRates,
                        LABOUR_ONLY: {
                          ...editableRates.LABOUR_ONLY,
                          BASIC: { ...editableRates.LABOUR_ONLY.BASIC, rate: Number(e.target.value) },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Standard Civil Labour (₹/sq.ft)
                  </label>
                  <input
                    type="number"
                    value={editableRates.LABOUR_ONLY.STANDARD.rate}
                    onChange={(e) =>
                      setEditableRates({
                        ...editableRates,
                        LABOUR_ONLY: {
                          ...editableRates.LABOUR_ONLY,
                          STANDARD: { ...editableRates.LABOUR_ONLY.STANDARD, rate: Number(e.target.value) },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Architectural Master Labour (₹/sq.ft)
                  </label>
                  <input
                    type="number"
                    value={editableRates.LABOUR_ONLY.PREMIUM.rate}
                    onChange={(e) =>
                      setEditableRates({
                        ...editableRates,
                        LABOUR_ONLY: {
                          ...editableRates.LABOUR_ONLY,
                          PREMIUM: { ...editableRates.LABOUR_ONLY.PREMIUM, rate: Number(e.target.value) },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition"
              >
                Save & Update Calculator Rates
              </button>
            </div>
          </form>
        )}

        {/* TAB 5: SERVICES CATALOG */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-heading font-bold text-white">
                  18 Civil Engineering & Architectural Services
                </h3>
                <p className="text-xs text-slate-400">
                  Manage service offerings, pricing labels, and technical specifications.
                </p>
              </div>
              <button
                onClick={() => setShowAddService(true)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Custom Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s.id} className="p-4 rounded-xl bg-[#0F2342] border border-slate-800 flex justify-between items-start text-xs">
                  <div>
                    <span className="text-[10px] text-amber-400 font-bold uppercase">{s.category}</span>
                    <h4 className="font-bold text-white mt-0.5">{s.title}</h4>
                    <span className="text-[11px] text-slate-400 block mt-1">{s.priceStarting}</span>
                    <p className="text-slate-300 text-[11px] mt-1 line-clamp-2">{s.shortDesc}</p>
                  </div>
                  <button
                    onClick={async () => {
                      if (!confirm(`Delete service "${s.title}"?`)) return;
                      await fetch(`/api/services/${s.id}`, {
                        method: 'DELETE',
                        headers: { Authorization: `Bearer ${authToken}` },
                      });
                      fetchAdminData();
                    }}
                    className="p-1.5 rounded text-slate-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: PROJECTS PORTFOLIO */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-heading font-bold text-white">
                  Portfolio Projects & 3D Elevations ({projects.length})
                </h3>
                <p className="text-xs text-slate-400">
                  Upload images, video URLs, and mark demo concepts vs executed site work in Sambhal.
                </p>
              </div>
              <button
                onClick={() => setShowAddProject(true)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {projects.map((p) => (
                <div key={p.id} className="rounded-xl bg-[#0F2342] border border-slate-800 overflow-hidden text-xs">
                  <div className="h-32 bg-slate-800 relative">
                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                    {p.isDemo && (
                      <span className="absolute top-2 left-2 bg-amber-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded">
                        DEMO
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <span className="text-[10px] text-amber-400 font-bold uppercase">{p.category}</span>
                    <h4 className="font-bold text-white truncate mt-0.5">{p.title}</h4>
                    <span className="text-[10px] text-slate-400 block">{p.location}</span>
                    <div className="pt-2 mt-2 border-t border-slate-800 flex justify-between items-center">
                      <span className="text-[10px] text-emerald-400 font-semibold">{p.completionStatus}</span>
                      <button
                        onClick={async () => {
                          if (!confirm(`Delete project "${p.title}"?`)) return;
                          await fetch(`/api/projects/${p.id}`, {
                            method: 'DELETE',
                            headers: { Authorization: `Bearer ${authToken}` },
                          });
                          fetchAdminData();
                        }}
                        className="text-slate-500 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal for Customer Enquiry */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0F2342] border border-slate-700 rounded-3xl max-w-lg w-full p-6 text-white text-xs space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <span className="text-amber-400 text-[10px] font-bold uppercase font-mono">{selectedEnquiry.id}</span>
                <h3 className="text-base font-bold text-white">{selectedEnquiry.customerName}</h3>
              </div>
              <button onClick={() => setSelectedEnquiry(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-500 block">Calling Number:</span>
                <span className="font-mono text-white font-semibold">{selectedEnquiry.mobileNumber}</span>
              </div>
              <div>
                <span className="text-slate-500 block">WhatsApp:</span>
                <span className="font-mono text-emerald-400 font-semibold">{selectedEnquiry.whatsappNumber}</span>
              </div>
              <div>
                <span className="text-slate-500 block">City & Location:</span>
                <span className="text-white">{selectedEnquiry.cityLocation}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Property Type:</span>
                <span className="text-white">{selectedEnquiry.propertyType}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Plot Dimensions:</span>
                <span className="text-white font-bold">{selectedEnquiry.plotDimensions || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Budget:</span>
                <span className="text-amber-400 font-bold">{selectedEnquiry.constructionBudget}</span>
              </div>
            </div>
            {selectedEnquiry.additionalRequirements && (
              <div>
                <span className="text-slate-500 block mb-1">Notes / Requirements:</span>
                <p className="p-3 bg-slate-900 rounded-xl text-slate-300 leading-relaxed">
                  {selectedEnquiry.additionalRequirements}
                </p>
              </div>
            )}
            <div className="pt-2 flex justify-end gap-2">
              <a
                href={`https://wa.me/91${selectedEnquiry.whatsappNumber || selectedEnquiry.mobileNumber}?text=${encodeURIComponent(
                  `Hello ${selectedEnquiry.customerName}, Er. Fahad Khan here regarding your project in ${selectedEnquiry.cityLocation}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#25D366] text-white rounded-xl font-bold flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Service */}
      {showAddService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form onSubmit={handleCreateService} className="bg-[#0F2342] border border-slate-700 rounded-3xl max-w-md w-full p-6 text-white text-xs space-y-3">
            <h3 className="text-base font-bold text-white mb-2">Add New Civil Service</h3>
            <div>
              <label className="block text-slate-400 mb-1">Service Title (English)</label>
              <input
                required
                type="text"
                placeholder="e.g. Soil Bearing Capacity Testing"
                value={newServiceForm.title}
                onChange={(e) => setNewServiceForm({ ...newServiceForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Service Title (Hindi)</label>
              <input
                type="text"
                placeholder="e.g. मिट्टी परीक्षण"
                value={newServiceForm.titleHi}
                onChange={(e) => setNewServiceForm({ ...newServiceForm, titleHi: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 mb-1">Category</label>
                <select
                  value={newServiceForm.category}
                  onChange={(e) => setNewServiceForm({ ...newServiceForm, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                >
                  <option value="Planning">Planning</option>
                  <option value="Architecture">Architecture</option>
                  <option value="Construction">Construction</option>
                  <option value="Interior">Interior</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Starting Price</label>
                <input
                  type="text"
                  value={newServiceForm.priceStarting}
                  onChange={(e) => setNewServiceForm({ ...newServiceForm, priceStarting: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Short Description</label>
              <textarea
                rows={2}
                value={newServiceForm.shortDesc}
                onChange={(e) => setNewServiceForm({ ...newServiceForm, shortDesc: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Specifications (comma separated)</label>
              <input
                type="text"
                value={newServiceForm.specs}
                onChange={(e) => setNewServiceForm({ ...newServiceForm, specs: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddService(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold"
              >
                Add Service
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add New Project */}
      {showAddProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form onSubmit={handleCreateProject} className="bg-[#0F2342] border border-slate-700 rounded-3xl max-w-md w-full p-6 text-white text-xs space-y-3">
            <h3 className="text-base font-bold text-white mb-2">Add New Portfolio Project</h3>
            <div>
              <label className="block text-slate-400 mb-1">Project Title</label>
              <input
                required
                type="text"
                placeholder="e.g. Modern Elevation & Duplex Frame"
                value={newProjectForm.title}
                onChange={(e) => setNewProjectForm({ ...newProjectForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 mb-1">Category</label>
                <select
                  value={newProjectForm.category}
                  onChange={(e) => setNewProjectForm({ ...newProjectForm, category: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                >
                  <option value="Residential Buildings">Residential Buildings</option>
                  <option value="Commercial Buildings">Commercial Buildings</option>
                  <option value="Interior Design">Interior Design</option>
                  <option value="3D Front Elevations">3D Front Elevations</option>
                  <option value="Construction Progress">Construction Progress</option>
                  <option value="RCC and Structural Work">RCC and Structural Work</option>
                  <option value="Renovation and Demolition">Renovation and Demolition</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Location</label>
                <input
                  type="text"
                  value={newProjectForm.location}
                  onChange={(e) => setNewProjectForm({ ...newProjectForm, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Description</label>
              <textarea
                rows={2}
                value={newProjectForm.description}
                onChange={(e) => setNewProjectForm({ ...newProjectForm, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Image URL or Asset Path</label>
              <input
                type="text"
                value={newProjectForm.imageUrl}
                onChange={(e) => setNewProjectForm({ ...newProjectForm, imageUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="isDemoCheck"
                checked={newProjectForm.isDemo}
                onChange={(e) => setNewProjectForm({ ...newProjectForm, isDemo: e.target.checked })}
                className="w-4 h-4 accent-amber-500 rounded"
              />
              <label htmlFor="isDemoCheck" className="text-slate-300">
                Mark as Sample Demo Concept
              </label>
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddProject(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold"
              >
                Publish Project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
