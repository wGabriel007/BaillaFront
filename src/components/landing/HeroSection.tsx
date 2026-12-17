import React from 'react';
import { HeroConfig } from '../../types/siteConfig';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  hero: HeroConfig;
  accentColor: string;
  onOpenContact: () => void;
  onOpenAdmin: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  hero,
  accentColor,
  onOpenContact,
  onOpenAdmin,
}) => {
  return (
    <section className="relative min-h-[68vh] sm:min-h-[76vh] md:min-h-[84vh] flex flex-col justify-between overflow-hidden">
      {hero.backgroundImage && (
        <img
          src={hero.backgroundImage}
          alt="Atmosfera BAILLA"
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity scale-105 pointer-events-none"
        />
      )}

      <Navbar
        accentColor={accentColor}
        onOpenContact={onOpenContact}
        onOpenAdmin={onOpenAdmin}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 md:px-10 pt-14 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-28">
        <div className="max-w-lg">
          <p
            style={{ color: accentColor }}
            className="font-display-condensed text-[11px] sm:text-sm md:text-base uppercase tracking-[0.08em] mb-1.5"
          >
            {hero.eyebrow}
          </p>

          <h1 className="font-display-condensed text-[64px] xs:text-[74px] sm:text-[104px] md:text-[128px] leading-[0.88] uppercase text-white tracking-tight mb-4 break-words">
            {hero.title}
          </h1>

          <p className="text-[13px] sm:text-sm md:text-[15px] leading-relaxed text-neutral-200 max-w-full sm:max-w-sm">
            {hero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
