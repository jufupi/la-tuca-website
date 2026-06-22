import { MapPin, Volume2, UtensilsCrossed, Footprints, Bus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const highlights = [
  { key: 'beach', icon: MapPin },
  { key: 'quiet', icon: Volume2 },
  { key: 'restaurants', icon: UtensilsCrossed },
  { key: 'walk', icon: Footprints },
  { key: 'center', icon: Bus },
];

export default function Location() {
  const { t } = useLanguage();

  return (
    <section id="ubicacion" className="py-20 md:py-28 bg-marfil">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon text-center mb-4 tracking-tight">
          {t('home.location.title')}
        </h2>
        <p className="font-inter text-base md:text-lg text-[#7C624D] text-center max-w-2xl mx-auto mb-12 md:mb-16 leading-relaxed font-light">
          {t('home.location.text')}
        </p>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            {highlights.map((h) => (
              <div
                key={h.key}
                className="flex items-start gap-4 bg-arena/10 border border-arena/20 rounded-lg p-4 hover:bg-arena/15 transition-colors"
              >
                <div className="w-10 h-10 bg-oceano/15 text-oceano rounded-lg flex items-center justify-center shrink-0">
                  <h.icon size={20} />
                </div>
                <p className="text-carbon pt-1 text-sm md:text-base font-light">{t(`location.${h.key}`)}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg overflow-hidden shadow-sm border border-arena/20">
            <img
              src="/plano_ubicacion_Latuca.jpg"
              alt="Plano de ubicación La Tuca"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
