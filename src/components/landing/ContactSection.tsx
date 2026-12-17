import React from 'react';
import { ContactConfig } from '../../types/siteConfig';
import { SectionHeading } from './SectionHeading';
import { RevealOnScroll } from './RevealOnScroll';

interface ContactSectionProps {
  contact: ContactConfig;
  accentColor: string;
  onOpenContactModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  contact,
  accentColor,
  onOpenContactModal,
}) => {
  return (
    <section
      id="contato"
      className="relative py-14 sm:py-20 md:py-28 px-5 sm:px-8 md:px-10 max-w-6xl mx-auto"
    >
      <RevealOnScroll>
        <SectionHeading
          number={contact.sectionNumber}
          title={contact.sectionTitle}
          accentColor={accentColor}
        />
      </RevealOnScroll>

      <RevealOnScroll delayMs={120}>
        <div className="relative overflow-hidden rounded-xl border border-white/15 bg-black/45 backdrop-blur-md px-5 py-8 sm:px-12 sm:py-14">
          {contact.bannerBackgroundImage && (
            <img
              src={contact.bannerBackgroundImage}
              alt="Contato BAILLA"
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
            />
          )}

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,10,10,0.85) 0%, rgba(18,18,18,0.68) 55%, rgba(10,10,10,0.85) 100%)',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-lg">
              <h3 className="font-display-condensed text-xl sm:text-3xl md:text-[32px] leading-[1.06] uppercase text-white mb-3 sm:mb-4">
                {contact.bannerTitle}
              </h3>

              <p className="text-[13px] sm:text-sm text-neutral-200 leading-relaxed mb-4 sm:mb-5">
                {contact.bannerDescription}
              </p>

              <p className="text-[13px] sm:text-sm text-white font-medium">
                {contact.bannerClosing}
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <button
                onClick={onOpenContactModal}
                style={{ backgroundColor: accentColor }}
                className="w-full sm:w-auto px-7 sm:px-9 py-3.5 rounded-lg font-display-condensed text-base sm:text-xl uppercase tracking-wider text-white shadow-xl hover:brightness-110 active:scale-[0.99] transition-all"
              >
                {contact.buttonLabel}
              </button>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
