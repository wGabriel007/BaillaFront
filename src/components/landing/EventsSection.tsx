import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BaillaEvent, EventsConfig } from '../../types/siteConfig';
import { SectionHeading } from './SectionHeading';
import { RevealOnScroll } from './RevealOnScroll';

interface EventsSectionProps {
  events: EventsConfig;
  accentColor: string;
  onSelectEvent: (event: BaillaEvent) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  accentColor,
  onSelectEvent,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const items = events.items;
  const visibleCount = 3;
  const maxStartIndex = Math.max(0, items.length - visibleCount);
  const safeStart = Math.min(activeIndex, maxStartIndex);
  const visibleEvents =
    items.length <= visibleCount
      ? items
      : items.slice(safeStart, safeStart + visibleCount);

  const handlePrev = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev <= 0 ? maxStartIndex : prev - 1));
  };

  const handleNext = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev >= maxStartIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="eventos"
      className="relative py-14 sm:py-20 md:py-28 px-5 sm:px-8 md:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <SectionHeading
            number={events.sectionNumber}
            title={events.sectionTitle}
            accentColor={accentColor}
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-center">
          {visibleEvents.map((event, idx) => {
            const isFinished = event.status === 'FINALIZADO';
            const isCenterCard = idx === 1 && visibleEvents.length === 3;

            return (
              <RevealOnScroll key={event.id} delayMs={idx * 110}>
                <div
                  className={`group relative overflow-hidden rounded-xl border border-white/15 bg-black/40 backdrop-blur-md transition-all duration-300 ${
                    isCenterCard
                      ? 'aspect-[4/3.6] sm:aspect-[4/4.2] md:aspect-[4/4.3] md:translate-y-2 shadow-2xl'
                      : 'aspect-[4/3.5] sm:aspect-[4/4.1]'
                  }`}
                >
                  {event.image && (
                    <img
                      src={event.image}
                      alt={event.title}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isFinished ? 'opacity-20 grayscale' : 'opacity-35'
                      }`}
                    />
                  )}

                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,10,10,0.35) 0%, rgba(10,10,10,0.88) 100%)',
                    }}
                  />

                  <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-300 font-medium truncate">
                      {event.location || 'IGARASSU • PE'}
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 font-medium truncate">
                      {event.title}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-2.5 sm:gap-3">
                    <div className="px-2.5 sm:px-3 py-2 rounded-lg bg-black/70 border border-white/15 backdrop-blur-sm text-center min-w-[60px] sm:min-w-[68px]">
                      <span
                        className={`font-display-condensed block text-xl sm:text-2xl leading-none ${
                          isFinished ? 'text-neutral-500' : 'text-white'
                        }`}
                      >
                        {event.dayMonth}
                      </span>
                      <span
                        className={`font-display-condensed block text-lg sm:text-xl leading-none mt-0.5 ${
                          isFinished ? 'text-neutral-500' : 'text-white'
                        }`}
                      >
                        {event.year}
                      </span>
                    </div>

                    <button
                      disabled={isFinished}
                      onClick={() => !isFinished && onSelectEvent(event)}
                      className={`flex-1 py-2.5 px-3 sm:px-4 rounded-lg border font-display-condensed text-sm sm:text-base lg:text-lg uppercase tracking-wider transition-all ${
                        isFinished
                          ? 'bg-black/40 border-white/10 text-neutral-400 cursor-not-allowed'
                          : 'bg-black/60 border-white/25 text-white hover:bg-[#E10600] hover:border-[#E10600] cursor-pointer'
                      }`}
                    >
                      {event.status}
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {items.length > 0 && (
          <RevealOnScroll delayMs={180}>
            <div className="flex items-center justify-center gap-3 sm:gap-2.5 mt-7 sm:mt-9">
              {maxStartIndex > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Eventos anteriores"
                  className="p-1.5 rounded-full border border-white/15 bg-black/40 text-white/80 hover:text-white transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
              )}

              <div className="flex items-center gap-2">
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ir para evento ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-2.5 bg-white scale-110'
                          : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  );
                })}
              </div>

              {maxStartIndex > 0 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximos eventos"
                  className="p-1.5 rounded-full border border-white/15 bg-black/40 text-white/80 hover:text-white transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
};
