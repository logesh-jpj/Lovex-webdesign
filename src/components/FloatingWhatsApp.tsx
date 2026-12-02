import { MessageCircle } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/agencyData';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <span
        aria-hidden="true"
        className="animate-pulse-gold-ring absolute inset-0 rounded-full border-2 border-[#D4AF37]"
      />
      <a
        href={getWhatsAppUrl(`Hello ${BRAND.name}, I would like to start a project.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with LOVEX WEBDESIGN on WhatsApp"
        className="btn-gold relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
