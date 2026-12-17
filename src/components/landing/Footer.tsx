import React from 'react';
import { Instagram } from 'lucide-react';
import { FooterConfig } from '../../types/siteConfig';

interface FooterProps {
  footer: FooterConfig;
  accentColor: string;
  onOpenAdmin?: () => void;
}

const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ footer }) => {
  return (
    <footer className="relative bg-black/45 backdrop-blur-md border-t border-white/10 pt-12 sm:pt-16 pb-8 sm:pb-10 px-5 sm:px-8 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-14">
          <div className="sm:col-span-2 md:col-span-5">
            <div className="font-display-condensed text-3xl sm:text-5xl leading-[0.92] uppercase text-white mb-4 sm:mb-5">
              <span className="block">{footer.brandTitleLine1}</span>
              <span className="block">{footer.brandTitleLine2}</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={footer.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram BAILLA"
                className="w-9 h-9 rounded-lg border border-white/15 bg-black/45 flex items-center justify-center text-white hover:border-white/40 transition-colors"
              >
                <Instagram size={17} />
              </a>

              <a
                href={footer.tiktokUrl || 'https://tiktok.com'}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok BAILLA"
                className="w-9 h-9 rounded-lg border border-white/15 bg-black/45 flex items-center justify-center text-white hover:border-white/40 transition-colors"
              >
                <TikTokIcon size={17} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display-condensed text-base sm:text-lg uppercase tracking-wide text-white mb-2.5 sm:mb-3">
              INFORMAÇÕES LEGAIS
            </h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              {footer.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display-condensed text-base sm:text-lg uppercase tracking-wide text-white mb-2.5 sm:mb-3">
              CONEXÕES
            </h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              {footer.connectionsLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-neutral-400">
          <div className="space-y-1">
            <p>{footer.originText}</p>
            <p className="uppercase tracking-wider text-neutral-500">
              {footer.copyrightText}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
