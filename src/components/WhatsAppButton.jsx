import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${COMPANY_INFO.contact.whatsappClean}?text=${encodeURIComponent(
        'Hello Newark Frontiers, I would like to inquire about a business loan.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-600/95 px-4 py-2.5 text-xs font-bold text-white shadow-lift backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-emerald-500 hover:shadow-glow animate-fade-in"
    >
      <MessageCircle className="h-4 w-4" />
      <span>WhatsApp Support</span>
    </a>
  );
}
