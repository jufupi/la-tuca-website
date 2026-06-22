import { useLanguage } from '../context/LanguageContext';

const BOOKING_URL = 'https://www.booking.com/hotel/es/la-tuca-your-beach-house.es.html';
const WHATSAPP_URL = 'https://wa.me/34655030205';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="inicio" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <picture>
        <source media="(max-width: 768px)" srcSet="/la-tuca-hero-mobile.jpg.png" />
        <img
          src="/la-tuca-hero-main.jpg.png"
          alt="La Tuca – Tu casita de la playa"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>

      <div className="absolute inset-0 bg-gradient-to-b from-carbon/40 via-carbon/30 to-marfil/20" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in flex flex-col items-center justify-center -translate-y-16 md:-translate-y-20">
        <div className="mb-6 md:mb-8 flex justify-center">
          <img
            src="/la-tuca-logo-white.png"
            alt="La Tuca"
            className="h-24 md:h-28 object-contain animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          />
        </div>

        <h1 className="font-montserrat text-6xl sm:text-7xl md:text-8xl font-extrabold text-marfil tracking-tight leading-tight mb-6 md:mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          LA TUCA
        </h1>

        <p className="font-inter text-lg sm:text-xl md:text-2xl text-[#F8F6F2] font-light mb-4 md:mb-5 animate-fade-in max-w-2xl leading-relaxed" style={{ animationDelay: '0.4s' }}>
          {t('hero.tagline')}
        </p>

        <p className="font-inter text-sm sm:text-[0.9rem] text-[#F8F6F2]/90 font-medium mb-5 md:mb-6 animate-fade-in tracking-wide" style={{ animationDelay: '0.45s' }}>
          {t('hero.rating')}
        </p>

        <p className="font-inter text-sm sm:text-base md:text-lg text-marfil/80 font-light mb-10 md:mb-12 animate-fade-in tracking-wide" style={{ animationDelay: '0.5s' }}>
          {t('hero.specs')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-oceano text-marfil font-montserrat font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-200 hover:shadow-lg hover:shadow-oceano/30 text-lg"
          >
            {t('hero.cta.book')}
          </a>
          <a
            href="#apartamento"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#apartamento')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 border-2 border-marfil text-marfil font-montserrat font-semibold rounded-lg hover:bg-marfil hover:text-carbon transition-all duration-200 text-lg"
          >
            {t('hero.cta.discover')}
          </a>
        </div>
      </div>


      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
