import { useLanguage } from '../context/LanguageContext';

const galleryImages = [
  { src: '/bedroom_1_1.png', alt: 'Dormitorio principal - camas individuales' },
  { src: '/bedrom_1_detail.png', alt: 'Detalle dormitorio - alcoba' },
  { src: '/bedroom_1_2.png', alt: 'Dormitorio - vista general' },
  { src: '/habitacion_2_1.jpg', alt: 'Dormitorio secundario' },
  { src: '/entrada_1.png', alt: 'Entrada - recibidor' },
  { src: '/entrada_2.jpg', alt: 'Entrada - detalle' },
  { src: '/vista_general.jpg', alt: 'Vista general del apartamento' },
  { src: '/salon_2.png', alt: 'Salón - sofá' },
  { src: '/salon_3.png', alt: 'Salón - detalle' },
  { src: '/kitchen-01.jpg.png', alt: 'Cocina - equipada' },
  { src: '/desayuno_detalle.jpg.png', alt: 'Desayuno' },
  { src: '/exterior2.jpg', alt: 'Exterior - fachada' },
];

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="galeria" className="py-20 md:py-28 bg-marfil">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-montserrat text-3xl md:text-4xl font-extrabold text-carbon text-center mb-4 tracking-tight">
          {t('gallery.title')}
        </h2>
        <p className="font-inter text-base md:text-lg text-[#7C624D] text-center max-w-2xl mx-auto mb-14 md:mb-16 leading-relaxed font-light">
          {t('gallery.subtitle')}
        </p>

        <div style={{ columnCount: 1, columnGap: '1.25rem' }} className="gallery-masonry">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group border border-arena/15 hover:border-arena/30 transition-colors hover:shadow-sm"
              style={{ breakInside: 'avoid', marginBottom: '1.25rem', display: 'block', borderRadius: '0.5rem' }}
            >
              <div style={{ borderRadius: '0.5rem', overflow: 'hidden' }}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  style={{ display: 'block' }}
                />
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (min-width: 640px) {
            .gallery-masonry { column-count: 2 !important; }
          }
          @media (min-width: 1024px) {
            .gallery-masonry { column-count: 3 !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
