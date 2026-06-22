import { Waves, Mountain, Landmark, Wine, Ship, Wind, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const planKeys = [
  { key: 'beaches', icon: Waves },
  { key: 'coastal', icon: Mountain },
  { key: 'culture', icon: Landmark },
  { key: 'gastronomy', icon: Wine },
  { key: 'excursions', icon: Ship },
  { key: 'nature', icon: Wind },
  { key: 'services', icon: MapPin },
];

export default function Plans() {
  const { t } = useLanguage();

  return (
    <section id="planes" className="py-20 md:py-28 bg-marfil">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon text-center mb-4 tracking-tight">
          {t('plans.title')}
        </h2>
        <p className="font-inter text-base md:text-lg text-[#7C624D] text-center max-w-2xl mx-auto mb-14 md:mb-16 leading-relaxed font-light">
          {t('plans.subtitle')}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {planKeys.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="bg-white border border-arena/15 rounded-lg p-7 hover:border-arena/30 transition-all hover:shadow-sm"
            >
              <div className="w-11 h-11 bg-oceano/12 text-oceano rounded-lg flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-montserrat font-semibold text-carbon mb-3 text-lg">
                {t(`plans.${key}.title`)}
              </h3>
              <p className="text-sm md:text-base text-[#7C624D] leading-relaxed font-light">
                {t(`plans.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
