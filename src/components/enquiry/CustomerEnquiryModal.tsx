import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ServiceItem } from '../../types';
import { X, Send, CheckCircle2, MessageSquare, Upload, AlertCircle, FileText } from 'lucide-react';

interface CustomerEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  allServices: ServiceItem[];
  preSelectedService?: string;
  onSuccess?: () => void;
}

export const CustomerEnquiryModal: React.FC<CustomerEnquiryModalProps> = ({
  isOpen,
  onClose,
  allServices,
  preSelectedService,
  onSuccess,
}) => {
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    whatsappNumber: '',
    cityLocation: 'Sambhal',
    propertyType: 'Residential House',
    plotDimensions: '',
    requiredServices: [] as string[],
    constructionBudget: '₹20 Lakh - ₹35 Lakh',
    preferredSiteDate: '',
    additionalRequirements: '',
    plotImage: null as string | null,
  });

  const [fileName, setFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preSelectedService) {
      setFormData((prev) => ({
        ...prev,
        requiredServices: prev.requiredServices.includes(preSelectedService)
          ? prev.requiredServices
          : [...prev.requiredServices, preSelectedService],
      }));
    }
  }, [preSelectedService]);

  if (!isOpen) return null;

  const handleServiceToggle = (srvTitle: string) => {
    setFormData((prev) => ({
      ...prev,
      requiredServices: prev.requiredServices.includes(srvTitle)
        ? prev.requiredServices.filter((s) => s !== srvTitle)
        : [...prev.requiredServices, srvTitle],
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, plotImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.customerName || !formData.mobileNumber) {
      setErrorMessage('Please provide your name and mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmittedEnquiry(data.data);
        if (onSuccess) onSuccess();
      } else {
        setErrorMessage(data.error || 'Failed to submit enquiry.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Network error submitting enquiry. You can also chat directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppChat = () => {
    if (!submittedEnquiry) return;
    const text = encodeURIComponent(
      `Hello Er. Fahad Khan (AARON CONSTRUCTIONS),\nI just submitted a project enquiry:\n\n` +
      `• Ref ID: ${submittedEnquiry.id}\n` +
      `• Name: ${submittedEnquiry.customerName}\n` +
      `• City: ${submittedEnquiry.cityLocation}\n` +
      `• Property: ${submittedEnquiry.propertyType}\n` +
      `• Plot Dimensions: ${submittedEnquiry.plotDimensions}\n` +
      `• Services: ${submittedEnquiry.requiredServices.join(', ')}\n` +
      `• Budget: ${submittedEnquiry.constructionBudget}\n\n` +
      `Please review and share initial consultation.`
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#0F2342] border border-slate-700 rounded-3xl text-white shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-6 bg-[#071120] border-b border-slate-800 flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-1">
              Er. Fahad Khan Consultation Desk
            </div>
            <h3 className="text-xl font-heading font-bold text-white">
              {language === 'en' ? 'Get Official Project Quotation' : 'परियोजना कोटेशन एवं परामर्श'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Serving Sambhal, Chandausi, Moradabad and across Uttar Pradesh
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedEnquiry ? (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <h4 className="text-xl font-heading font-bold text-white">
                Enquiry Successfully Registered!
              </h4>
              <p className="text-xs text-slate-300 mt-2 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{submittedEnquiry.customerName}</strong>. Er. Fahad Khan and our Sambhal technical team will review your requirements and reach out within 4 business hours.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#071120] border border-slate-800 text-left text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Reference ID:</span>
                <span className="font-mono text-amber-400 font-bold">{submittedEnquiry.id}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Location:</span>
                <span className="font-bold text-white">{submittedEnquiry.cityLocation}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Services Selected:</span>
                <span className="font-semibold text-white truncate max-w-[200px]">
                  {submittedEnquiry.requiredServices.join(', ') || 'General Consultation'}
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <button
                onClick={handleWhatsAppChat}
                className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5c] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Open Instant WhatsApp Chat with Er. Fahad Khan</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 text-xs font-semibold hover:bg-slate-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mohd. Tariq"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Calling Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit number"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  placeholder="WhatsApp number"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  City and Project Location *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sambhal, Moradabad Road"
                  value={formData.cityLocation}
                  onChange={(e) => setFormData({ ...formData, cityLocation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Property Type
                </label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Residential House">Residential House / Kothi</option>
                  <option value="Commercial Shop / Complex">Commercial Complex / Showroom</option>
                  <option value="Duplex Villa">Luxury Duplex Villa</option>
                  <option value="Hospital / School / Institution">Hospital / School / Institution</option>
                  <option value="Renovation Only">Renovation / Retrofitting</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Plot Dimensions
                </label>
                <input
                  type="text"
                  placeholder="e.g. 25 x 50 ft (1250 sqft)"
                  value={formData.plotDimensions}
                  onChange={(e) => setFormData({ ...formData, plotDimensions: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Required Services Selection */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                Select Required Services
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-slate-900 rounded-xl border border-slate-800">
                {allServices.map((srv) => {
                  const isChecked = formData.requiredServices.includes(srv.title);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => handleServiceToggle(srv.title)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border transition ${
                        isChecked
                          ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      {srv.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Construction Budget
                </label>
                <select
                  value={formData.constructionBudget}
                  onChange={(e) => setFormData({ ...formData, constructionBudget: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Under ₹15 Lakh">Under ₹15 Lakh (Basic/Planning)</option>
                  <option value="₹15 Lakh - ₹35 Lakh">₹15 Lakh - ₹35 Lakh (Standard G+1)</option>
                  <option value="₹35 Lakh - ₹60 Lakh">₹35 Lakh - ₹60 Lakh (Premium Villa)</option>
                  <option value="₹60 Lakh - ₹1 Crore">₹60 Lakh - ₹1 Crore</option>
                  <option value="₹1 Crore+">₹1 Crore+ (Commercial / Luxury)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Preferred Visit Date
                </label>
                <input
                  type="date"
                  value={formData.preferredSiteDate}
                  onChange={(e) => setFormData({ ...formData, preferredSiteDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* File Upload Simulation */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                Upload Plot Photo / Existing Plan (Optional)
              </label>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 cursor-pointer transition">
                  <Upload className="w-4 h-4 text-amber-400" />
                  <span>Choose Image / PDF</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                {fileName && (
                  <span className="text-[11px] text-emerald-400 truncate max-w-[200px]">
                    ✓ {fileName}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                Additional Requirements / Notes
              </label>
              <textarea
                rows={2}
                placeholder="Number of bedrooms, shop frontage, Vastu specific room placement..."
                value={formData.additionalRequirements}
                onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-lg transition"
              >
                {submitting ? 'Submitting Details...' : 'Submit Official Enquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
