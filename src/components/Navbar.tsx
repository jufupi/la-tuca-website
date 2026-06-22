import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BOOKING_URL = 'https://www.booking.com/hotel/es/la-tuca-your-beach-house.es.html';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, lang, toggleLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#inicio', label: t('nav.home') },
    { href: '#apartamento', label: t('nav.apartment') },
    { href: '#galeria', label: t('nav.gallery') },
    { href: '#ubicacion', label: t('nav.location') },
    { href: '#planes', label: lang === 'es' ? 'Planes' : 'Experiences' },
    { href: '#reservas', label: t('nav.contact') },
  ];

  const handleNav = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    const navHeight = window.innerWidth >= 768 ? 96 : 80;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-marfil/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300 ${
        scrolled ? 'h-px bg-arena/20' : 'h-0'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); handleNav('#inicio'); }}
            className="flex items-center"
          >
            <img
              src="/la-tuca-logo-white.png"
              alt="La Tuca"
              className={`transition-all duration-300 object-contain ${
                scrolled
                  ? 'h-11'
                  : 'h-10'
              }`}
              style={{
                filter: scrolled ? 'brightness(0) saturate(100%)' : 'brightness(1)'
              }}
            />
          </a>

          <div className="hidden md:flex items-center gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className={`px-4 py-2 rounded-lg text-sm font-montserrat font-semibold transition-colors ${
                  scrolled
                    ? 'text-carbon hover:text-oceano hover:bg-arena/20'
                    : 'text-marfil/90 hover:text-marfil hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={toggleLang}
              className={`ml-1 flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-montserrat font-semibold transition-colors ${
                scrolled
                  ? 'text-carbon hover:text-oceano hover:bg-arena/20'
                  : 'text-marfil/90 hover:text-marfil hover:bg-white/10'
              }`}
            >
              <Globe size={14} />
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-6 py-2 text-sm font-montserrat font-semibold rounded-lg transition-all bg-oceano text-marfil hover:bg-opacity-90"
            >
              {t('hero.cta.booking')}
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-carbon' : 'text-marfil'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-marfil/95 backdrop-blur-md border-t border-arena/20">
          <div className="px-4 py-4 space-y-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className="block px-4 py-3 rounded-lg text-carbon hover:bg-arena/20 text-sm font-montserrat font-semibold transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => { toggleLang(); setIsOpen(false); }}
              className="flex items-center gap-2 px-4 py-3 rounded-lg text-carbon hover:bg-arena/20 text-sm font-montserrat font-semibold w-full transition-colors"
            >
              <Globe size={14} />
              {lang === 'es' ? 'English' : 'Español'}
            </button>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 bg-oceano text-marfil text-sm font-montserrat font-semibold rounded-lg text-center hover:bg-opacity-90 transition-all"
            >
              {t('hero.cta.booking')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
