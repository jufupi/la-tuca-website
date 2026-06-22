import { Users, Waves, Sun, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BOOKING_URL = 'https://www.booking.com/hotel/es/la-tuca-your-beach-house.es.html';
const WHATSAPP_URL = 'https://wa.me/34655030205';

const galleryImages = [
  { src: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Living room' },
  { src: 'https://images.pexels.com/photos/279796/pexels-photo-279796.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Bedroom' },
  { src: 'https://images.pexels.com/photos/3285902/pexels-photo-3285902.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Kitchen' },
  { src: 'https://images.pexels.com/photos/3375989/pexels-photo-3375989.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Beach' },
];

export function Description() {
  const { t } = useLanguage();

  return (
    <section id="descripcion" className="py-20 md:py-28 bg-marfil">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon mb-6 tracking-tight">
          {t('home.description.title')}
        </h2>
        <p className="font-cormorant text-lg text-madera leading-relaxed max-w-2xl mx-auto">
          {t('home.description.text')}
        </p>
      </div>
    </section>
  );
}

export function Features() {
  const { t } = useLanguage();

  const features = [
    { icon: Users, title: t('home.feature.guests'), desc: t('home.feature.guests.desc'), color: 'bg-oceano/10 text-oceano' },
    { icon: Waves, title: t('home.feature.beach'), desc: t('home.feature.beach.desc'), color: 'bg-salvia/20 text-salvia' },
    { icon: Sun, title: t('home.feature.cozy'), desc: t('home.feature.cozy.desc'), color: 'bg-arena/30 text-madera' },
    { icon: UtensilsCrossed, title: t('home.feature.equipped'), desc: t('home.feature.equipped.desc'), color: 'bg-oceano/10 text-oceano' },
  ];

  return (
    <section className="py-20 md:py-28 bg-arena/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon text-center mb-14 tracking-tight">
          {t('home.features.title')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-marfil rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-all border border-arena/30"
            >
              <div className={`w-14 h-14 ${f.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <f.icon size={26} />
              </div>
              <h3 className="font-montserrat font-semibold text-carbon mb-2">{f.title}</h3>
              <p className="text-sm text-madera">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-marfil">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon text-center mb-14 tracking-tight">
          {t('home.gallery.title')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="aspect-square rounded-xl overflow-hidden group cursor-pointer border border-arena/30"
              onClick={() => {
                document.querySelector('#galeria')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href="#galeria"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#galeria')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-oceano font-montserrat font-semibold hover:text-oceano/70 transition-colors"
          >
            {t('home.gallery.cta')} &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}

export function LocationHighlight() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-arena/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon mb-6 tracking-tight">
              {t('home.location.title')}
            </h2>
            <p className="font-cormorant text-lg text-madera leading-relaxed mb-6">
              {t('home.location.text')}
            </p>
            <a
              href="#ubicacion"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#ubicacion')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-oceano font-montserrat font-semibold hover:text-oceano/70 transition-colors"
            >
              {t('nav.location')} &rarr;
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg h-72 md:h-80 border border-arena/30">
            <iframe
              title="La Tuca location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d-3.7892797!3d43.4750764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDI4JzMwLjMiTiAzwrA0Nyc0MS40Ilc!5e0!3m2!1ses!2ses!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CallToAction() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-carbon to-carbon/90">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-marfil mb-6 tracking-tight">
          {t('home.cta.title')}
        </h2>
        <p className="font-cormorant text-lg text-marfil/80 mb-10">
          {t('home.cta.text')}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-oceano text-marfil font-montserrat font-semibold rounded-lg hover:bg-opacity-90 transition-all hover:shadow-lg hover:shadow-oceano/30 text-lg"
          >
            {t('hero.cta.booking')}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 border-2 border-marfil text-marfil font-montserrat font-semibold rounded-lg hover:bg-marfil hover:text-carbon transition-all text-lg"
          >
            {t('hero.cta.whatsapp')}
          </a>
        </div>
      </div>
    </section>
  );
}
