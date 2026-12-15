import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../data/clubData';

export default function WhatsAppButton() {
  const href = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${BRAND_CONFIG.name} on WhatsApp`}
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#40C42C] text-black shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-108 hover:bg-[#5CFA44]"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
