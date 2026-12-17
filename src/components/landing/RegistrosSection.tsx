import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { RegistrosConfig } from '../../types/siteConfig';
import { SectionHeading } from './SectionHeading';
import { RevealOnScroll } from './RevealOnScroll';

interface RegistrosSectionProps {
  registros: RegistrosConfig;
  accentColor: string;
}

export const RegistrosSection: React.FC<RegistrosSectionProps> = ({
  registros,
  accentColor,
}) => {
  const [collectionIndex, setCollectionIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  const collections = registros.collections;
  const activeCollection =
    collections[collectionIndex % Math.max(1, collections.length)];

  const handleNextCollection = () => {
    if (collections.length <= 1) return;
    setCollectionIndex((prev) => (prev + 1) % collections.length);
  };

  if (!activeCollection) return null;

  return (
    <section
      id="registros"
      className="relative py-14 sm:py-20 md:py-28 px-5 sm:px-8 md:px-10 max-w-6xl mx-auto"
    >
      <RevealOnScroll>
        <SectionHeading
          number={registros.sectionNumber}
          title={registros.sectionTitle}
          accentColor={accentColor}
        />
      </RevealOnScroll>

      <RevealOnScroll delayMs={110}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-4 flex flex-col justify-between py-1 sm:py-2 gap-5">
            <div>
              <h3 className="font-display-condensed text-2xl sm:text-3xl uppercase text-white tracking-wide mb-2">
                {activeCollection.title}
              </h3>
              <p className="text-[13px] sm:text-sm text-neutral-200/90 leading-relaxed max-w-full sm:max-w-[260px]">
                {activeCollection.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  activeCollection.photos[0] &&
                  setLightboxPhoto(activeCollection.photos[0])
                }
                className="flex-1 sm:flex-initial sm:min-w-[220px] py-2.5 px-6 sm:px-7 rounded-lg border border-white/25 bg-black/45 backdrop-blur-sm hover:bg-white/10 font-display-condensed text-base sm:text-lg uppercase tracking-wider text-white transition-all"
              >
                {activeCollection.buttonLabel || 'VER REGISTROS'}
              </button>

              {collections.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextCollection}
                  aria-label="Próxima coleção de registros"
                  className="lg:hidden p-2.5 rounded-lg border border-white/20 bg-black/45 text-white/90 hover:text-white transition-all"
                >
                  <ChevronRight size={20} strokeWidth={1.85} />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 flex items-center gap-3 sm:gap-4">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 flex-1">
              {activeCollection.photos.slice(0, 3).map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-white/15 bg-black/40 focus:outline-none"
                >
                  <img
                    src={photo}
                    alt={`${activeCollection.title} registro ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {collections.length > 1 && (
              <button
                type="button"
                onClick={handleNextCollection}
                aria-label="Próxima coleção de registros"
                className="hidden lg:flex p-2 text-white/80 hover:text-white hover:translate-x-0.5 transition-all"
              >
                <ChevronRight size={28} strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      </RevealOnScroll>

      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-xl overflow-hidden border border-white/20 bg-[#0D0D0D]"
          >
            <button
              onClick={() => setLightboxPhoto(null)}
              aria-label="Fechar visualização"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-[#E10600] transition-colors"
            >
              <X size={20} />
            </button>
            <img
              src={lightboxPhoto}
              alt="Registro ampliado"
              className="w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
