import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { companySettings, submitQuoteRequest } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [city, setCity] = useState('');
  const [itemsSummary, setItemsSummary] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitQuoteRequest({
      name,
      phone,
      email,
      companyName,
      city,
      itemsSummary,
      message,
    });
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${companySettings.whatsapp.replace(/\D/g, '')}`;

  return (
    <div className="bg-brand-surface min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-sky-soft px-3 py-1 rounded-full">
            Contact &amp; Bulk Quotations
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy mt-3">
            Get in Touch With {companySettings.name}
          </h1>
          <p className="text-slate-600 mt-2 max-w-2xl">
            Request custom quotations for bulk construction orders, coordinate site deliveries, or
            speak with our supply team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-brand-navy text-white rounded-3xl p-8 space-y-6 shadow-card">
              <h2 className="font-display font-bold text-2xl">Direct Contact</h2>
              <div className="space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Plant &amp; Supply Yard</div>
                    <p className="mt-0.5">{companySettings.address}</p>
                    <p className="text-xs text-slate-400">{companySettings.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
                  <div className="flex flex-wrap gap-2">
                    <a href={`tel:${companySettings.phone}`} className="hover:text-white font-semibold">
                      {companySettings.phone}
                    </a>
                    {companySettings.secondaryPhone && (
                      <>
                        <span className="text-slate-400">/</span>
                        <a
                          href={`tel:${companySettings.secondaryPhone}`}
                          className="hover:text-white font-semibold"
                        >
                          {companySettings.secondaryPhone}
                        </a>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-yellow shrink-0" />
                  <a href={`mailto:${companySettings.email}`} className="hover:text-white">
                    {companySettings.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <a
                  href={companySettings.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h2 className="font-display font-bold text-2xl text-brand-navy">
                    Quote Request Received
                  </h2>
                  <p className="text-sm text-slate-600">
                    Thank you! Our team will review your material requirements and reach out shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-brand-blue text-white font-bold text-sm"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display font-bold text-2xl text-brand-navy">
                    Request a Custom Quote
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Company / Site City
                      </label>
                      <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Materials &amp; Approximate Quantities *
                      </label>
                      <input
                        required
                        value={itemsSummary}
                        onChange={(e) => setItemsSummary(e.target.value)}
                        placeholder="e.g., 500 Solid Blocks (6 inch), 100 Cement Bags, 2 Units M-Sand"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Project / Delivery Notes
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-sm shadow-yellow flex items-center gap-2 transition"
                  >
                    <Send className="w-4 h-4" /> Submit Quote Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
