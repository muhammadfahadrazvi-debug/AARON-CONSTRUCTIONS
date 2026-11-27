import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { X, Calendar, Clock, MapPin, CheckCircle2, AlertCircle, MessageSquare, ShieldCheck } from 'lucide-react';

interface SiteVisitBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const SiteVisitBookingModal: React.FC<SiteVisitBookingModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    whatsappNumber: '',
    projectLocation: 'Sambhal',
    landmark: '',
    preferredDate: '',
    preferredTime: '11:00 AM - 01:00 PM',
    workDescription: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.customerName || !formData.mobileNumber || !formData.projectLocation || !formData.preferredDate) {
      setErrorMessage('Please fill in all mandatory fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmittedBooking(data.data);
        if (onSuccess) onSuccess();
      } else {
        setErrorMessage(data.error || 'Failed to submit site visit booking.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Network error while booking. Please try again or WhatsApp us.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppConfirm = () => {
    if (!submittedBooking) return;
    const text = encodeURIComponent(
      `Hello Er. Fahad Khan (AARON CONSTRUCTIONS),\nI just submitted a Site Visit Booking request:\n\n` +
      `• Booking Ref: ${submittedBooking.id}\n` +
      `• Name: ${submittedBooking.customerName}\n` +
      `• Location: ${submittedBooking.projectLocation} (${submittedBooking.landmark || 'Sambhal'})\n` +
      `• Date: ${submittedBooking.preferredDate} (${submittedBooking.preferredTime})\n` +
      `• Work: ${submittedBooking.workDescription}\n\n` +
      `Kindly verify and confirm the site visit slot.`
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#0F2342] border border-slate-700 rounded-3xl text-white shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-6 bg-[#071120] border-b border-slate-800 flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Direct Civil Engineering Site Visit</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-white">
              {language === 'en' ? 'Book Site Visit in Sambhal' : 'साइट विजिट बुक करें'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Physical inspection, plot measurement & soil check by Er. Fahad Khan
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {submittedBooking ? (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <h4 className="text-xl font-heading font-bold text-white">
                Site Visit Request Registered!
              </h4>
              <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
                Your request has been saved in our engineering desk.
              </p>
            </div>

            {/* Mandatory Status Card - STRICTLY SHOW PENDING PER REQUIREMENTS */}
            <div className="p-4 rounded-2xl bg-[#071120] border border-amber-500/30 text-left space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Current Status:</span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
                  <Clock className="w-3 h-3" />
                  <span>Pending Administrator Confirmation</span>
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                <strong>Important Notice:</strong> To ensure optimal scheduling, booking status remains <em>Pending</em> until verified and confirmed by Er. Fahad Khan. You will receive confirmation via call and WhatsApp.
              </div>
              <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-500 block">Requested Date:</span>
                  <span className="font-semibold text-white">{submittedBooking.preferredDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Slot:</span>
                  <span className="font-semibold text-white">{submittedBooking.preferredTime}</span>
                </div>
              </div>
            </div>

            {/* WhatsApp Confirmation */}
            <div className="pt-2 space-y-3">
              <button
                onClick={handleWhatsAppConfirm}
                className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5c] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Confirm Slot with Er. Fahad Khan on WhatsApp</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 text-xs font-semibold hover:bg-slate-800 transition"
              >
                Done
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

            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Mohd. Zubair"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Calling Mobile *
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

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  placeholder="Same as mobile"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Project Location / City *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sambhal, Chandausi, etc."
                  value={formData.projectLocation}
                  onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Nearest Landmark
                </label>
                <input
                  type="text"
                  placeholder="e.g. Near Badh Wali Masjid"
                  value={formData.landmark}
                  onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Preferred Time Slot
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM (Morning)</option>
                  <option value="12:00 PM - 02:00 PM">12:00 PM - 02:00 PM (Afternoon)</option>
                  <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM (Evening)</option>
                  <option value="05:00 PM - 07:00 PM">05:00 PM - 07:00 PM (Sunset)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                Description of Work Required
              </label>
              <textarea
                rows={3}
                placeholder="e.g. New 1500 sq.ft plot measurement, soil check, or renovation inspection..."
                value={formData.workDescription}
                onChange={(e) => setFormData({ ...formData, workDescription: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300">
              📌 <strong>Notice:</strong> Submitting will record your request as <span className="text-amber-400 font-bold">Pending</span>. Er. Fahad Khan reviews all incoming appointments to prevent site clashes.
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
                {submitting ? 'Registering Booking...' : 'Submit Site Visit Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
