import { Bed, Armchair, CookingPot, Bath, DoorOpen, TreePine } from 'lucide-react';
import {
  Wifi, Tv, UtensilsCrossed, Shirt, Flame, WashingMachine, Sparkles,
  Wind, Coffee, Microwave, Refrigerator, Inbox
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const layoutItems = [
  { key: 'bedroom', titleKey: 'apartment.layout.bedroom' },
  { key: 'alcove', titleKey: 'apartment.layout.alcove' },
  { key: 'living', titleKey: 'apartment.layout.living' },
  { key: 'kitchen', titleKey: 'apartment.layout.kitchen' },
  { key: 'bathroom', titleKey: 'apartment.layout.bathroom' },
  { key: 'patio', titleKey: 'apartment.layout.patio' },
];

const layoutIcons = {
  bedroom: Bed,
  alcove: DoorOpen,
  living: Armchair,
  kitchen: CookingPot,
  bathroom: Bath,
  patio: TreePine,
};

const amenities = [
  { key: 'wifi', icon: Wifi },
  { key: 'tv', icon: Tv },
  { key: 'kitchen', icon: UtensilsCrossed },
  { key: 'towels', icon: Shirt },
  { key: 'heating', icon: Flame },
  { key: 'washer', icon: WashingMachine },
  { key: 'iron', icon: Sparkles },
  { key: 'hairdryer', icon: Wind },
  { key: 'coffee', icon: Coffee },
  { key: 'microwave', icon: Microwave },
  { key: 'fridge', icon: Refrigerator },
  { key: 'elevator', icon: Inbox },
];

export default function Apartment() {
  const { t } = useLanguage();

  const getTitleForLayout = (key: string) => {
    if (key === 'bedroom') return 'Dormitorio principal';
    if (key === 'living') return 'Salón-comedor';
    return t(`apartment.layout.${key}`);
  };

  return (
    <section id="apartamento" className="py-16 md:py-20 bg-gradient-to-b from-marfil/20 to-marfil">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon text-center mb-4 md:mb-5 tracking-tight">
          {t('apartment.title')}
        </h2>
        <p className="font-inter text-base md:text-lg text-[#7C624D] text-center max-w-2xl mx-auto mb-10 md:mb-11 leading-relaxed font-light">
          {t('apartment.description')}
        </p>

        <div className="mb-16">
          <h3 className="font-montserrat text-2xl font-semibold text-carbon mb-6 md:mb-8 text-center">
            {t('apartment.layout.title')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {layoutItems.map((item) => {
              const IconComponent = layoutIcons[item.key as keyof typeof layoutIcons];
              return (
                <div
                  key={item.key}
                  className="bg-marfil border border-arena/20 rounded-lg p-6 hover:border-arena/40 transition-all hover:shadow-sm"
                >
                  <div className="w-10 h-10 bg-oceano/15 text-oceano rounded-lg flex items-center justify-center mb-4">
                    <IconComponent size={20} />
                  </div>
                  <h4 className="font-inter font-semibold text-carbon mb-2">
                    {getTitleForLayout(item.key)}
                  </h4>
                  <p className="text-sm text-[#7C624D] leading-relaxed font-light">
                    {t(`apartment.layout.${item.key}.desc`)}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="text-center mt-8 text-[#7C624D] font-light text-sm">
            {t('apartment.capacity')}
          </p>
        </div>

        <div>
          <h3 className="font-montserrat text-2xl font-semibold text-carbon mb-6 md:mb-8 text-center">
            {t('apartment.amenities.title')}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {amenities.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-3 bg-marfil border border-arena/20 rounded-lg px-4 py-3 hover:bg-arena/10 transition-all"
              >
                <item.icon size={18} className="text-oceano shrink-0" />
                <span className="text-sm text-carbon font-light">{t(`apartment.amenity.${item.key}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
