import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/34655030205';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-oceano text-marfil rounded-full flex items-center justify-center shadow-lg hover:bg-opacity-90 hover:shadow-xl hover:scale-110 transition-all md:bottom-8 md:right-8"
      aria-label="Contactar por WhatsApp"
      style={{ backgroundColor: '#295A7A' }}
    >
      <MessageCircle size={26} />
    </a>
  );
}
