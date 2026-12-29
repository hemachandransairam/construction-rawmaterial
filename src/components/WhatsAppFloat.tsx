import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WhatsAppFloat: React.FC = () => {
  const { companySettings } = useStore();
  const url = `https://wa.me/${companySettings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hello Sakthi Murugan team, I need assistance with construction materials.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-xl hover:shadow-2xl transition transform hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Support</span>
    </a>
  );
};
