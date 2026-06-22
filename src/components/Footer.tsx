import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BOOKING_URL = 'https://www.booking.com/hotel/es/la-tuca-your-beach-house.es.html';

export default function Footer() {
  const { t, lang, toggleLang } = useLanguage();

  return (
    <footer className="bg-carbon text-marfil/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img
              src="/logo_La_Tuca.jpg"
              alt="La Tuca"
              className="h-16 object-contain mb-4"
            />
            <p className="text-sm leading-relaxed">
              {lang === 'es'
                ? 'Tu casita de la playa en Santander. Un apartamento acogedor a 100 metros de la playa de El Sardinero.'
                : 'Your beach house in Santander. A cozy apartment 100 meters from the beach of El Sardinero.'}
            </p>
          </div>

          <div>
            <h3 className="text-marfil text-sm font-montserrat font-semibold uppercase tracking-wider mb-3">
              {t('nav.contact')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="tel:+34655030205" className="hover:text-marfil transition-colors">+34 655 030 205</a></li>
              <li><a href="mailto:hola@latuca.info" className="hover:text-marfil transition-colors">hola@latuca.info</a></li>
              <li>
                <a href="https://wa.me/34655030205" target="_blank" rel="noopener noreferrer" className="hover:text-marfil transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-marfil text-sm font-montserrat font-semibold uppercase tracking-wider mb-3">
              Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hover:text-marfil transition-colors">
                  {t('footer.booking')}
                </a>
              </li>
              <li>
                <a href="#inicio" onClick={(e) => { e.preventDefault(); document.querySelector('#inicio')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-marfil transition-colors">
                  {t('nav.home')}
                </a>
              </li>
              <li>
                <a href="#apartamento" onClick={(e) => { e.preventDefault(); document.querySelector('#apartamento')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-marfil transition-colors">
                  {t('nav.apartment')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-marfil text-sm font-montserrat font-semibold uppercase tracking-wider mb-3">
              {lang === 'es' ? 'Idioma' : 'Language'}
            </h3>
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 text-sm hover:text-marfil transition-colors"
            >
              <Globe size={16} />
              {lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
            </button>
            <div className="mt-6 space-y-2 text-xs">
              <a href="#" className="hover:text-marfil transition-colors block">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-marfil transition-colors block">{t('footer.terms')}</a>
              <a href="#" className="hover:text-marfil transition-colors block">{t('footer.cookies')}</a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-carbon/50 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} La Tuca. {t('footer.rights')}.</p>
        </div>
      </div>
    </footer>
  );
}
