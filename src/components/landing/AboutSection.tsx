import React from 'react';
import { AboutConfig } from '../../types/siteConfig';
import { SectionHeading } from './SectionHeading';
import { RevealOnScroll } from './RevealOnScroll';

interface AboutSectionProps {
  about: AboutConfig;
  accentColor: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  about,
  accentColor,
}) => {
  return (
    <section
      id="quem-somos"
      className="relative py-14 sm:py-20 md:py-28 px-5 sm:px-8 md:px-10 max-w-6xl mx-auto"
    >
      <RevealOnScroll>
        <SectionHeading
          number={about.sectionNumber}
          title={about.sectionTitle}
          accentColor={accentColor}
        />
      </RevealOnScroll>

      <RevealOnScroll delayMs={90}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-12 items-center mb-10 sm:mb-14 md:mb-20">
          <div className="md:col-span-6">
            <h3 className="font-display-condensed text-2xl sm:text-4xl lg:text-[44px] leading-[1.04] tracking-tight">
              <span className="text-white block">{about.headlineWhite}</span>
              <span style={{ color: accentColor }} className="block mt-1">
                {about.headlineAccent}
              </span>
            </h3>
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15 bg-black/35 backdrop-blur-sm aspect-[16/10] shadow-2xl">
              <img
                src={about.imageTopRight}
                alt="Cultura e estética BAILLA"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delayMs={160}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-12 items-center">
          <div className="md:col-span-6 order-2 md:order-1">
            <div className="overflow-hidden rounded-lg border border-white/15 bg-black/35 backdrop-blur-sm aspect-[16/10] shadow-2xl">
              <img
                src={about.imageBottomLeft}
                alt="Atmosfera e palco BAILLA"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="md:col-span-6 order-1 md:order-2 space-y-3.5 sm:space-y-4 text-[13px] sm:text-sm md:text-[14px] leading-relaxed text-neutral-200/90">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
