import { Phone, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BOOKING_URL = 'https://www.booking.com/hotel/es/la-tuca-your-beach-house.es.html';
const WHATSAPP_URL = 'https://wa.me/34655030205';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="reservas" className="py-20 md:py-28 bg-gradient-to-br from-carbon to-carbon/90">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-marfil text-center mb-4 tracking-tight">
          {t('home.cta.title')}
        </h2>
        <p className="font-inter text-base md:text-lg text-marfil/80 text-center max-w-2xl mx-auto mb-12 md:mb-16 leading-relaxed font-light">
          {t('home.cta.text')}
        </p>

        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          <a
            href="tel:+34655030205"
            className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-11 h-11 bg-oceano/20 text-oceano rounded-lg flex items-center justify-center mb-4 group-hover:bg-oceano/30 transition-colors">
              <Phone size={22} />
            </div>
            <p className="text-sm text-marfil/60 mb-1 font-light">{t('contact.phone')}</p>
            <p className="text-base font-montserrat font-semibold text-marfil group-hover:text-oceano transition-colors">
              +34 655 030 205
            </p>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-11 h-11 bg-oceano/20 text-oceano rounded-lg flex items-center justify-center mb-4 group-hover:bg-oceano/30 transition-colors">
              <MessageCircle size={22} />
            </div>
            <p className="text-sm text-marfil/60 mb-1 font-light">WhatsApp</p>
            <p className="text-base font-montserrat font-semibold text-marfil group-hover:text-oceano transition-colors">
              +34 655 030 205
            </p>
          </a>

          <a
            href="mailto:hola@latuca.info"
            className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-11 h-11 bg-oceano/20 text-oceano rounded-lg flex items-center justify-center mb-4 group-hover:bg-oceano/30 transition-colors">
              <Mail size={22} />
            </div>
            <p className="text-sm text-marfil/60 mb-1 font-light">{t('contact.email')}</p>
            <p className="text-base font-montserrat font-semibold text-marfil group-hover:text-oceano transition-colors">
              hola@latuca.info
            </p>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-oceano text-marfil font-montserrat font-semibold rounded-lg hover:bg-oceano/90 transition-all hover:shadow-lg hover:shadow-oceano/30 text-lg"
          >
            {t('hero.cta.booking')}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 border-2 border-marfil/40 text-marfil font-montserrat font-semibold rounded-lg hover:bg-marfil hover:text-carbon transition-all text-lg"
          >
            {t('hero.cta.whatsapp')}
          </a>
        </div>
      </div>
    </section>
  );
}
