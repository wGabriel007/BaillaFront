import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  accentColor: string;
  onOpenContact: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  accentColor,
  onOpenContact,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'QUEM SOMOS?', href: '#quem-somos' },
    { label: 'EVENTOS', href: '#eventos' },
    { label: 'REGISTROS', href: '#registros' },
  ];

  return (
    <header className="relative z-20 w-full">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a
          href="#"
          className="font-display-condensed text-xl sm:text-2xl uppercase tracking-wider text-white shrink-0"
        >
          BAILLA
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display-condensed text-sm uppercase tracking-wider text-neutral-200 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenContact}
            style={{ borderColor: accentColor }}
            className="px-4 py-1.5 rounded border font-display-condensed text-sm uppercase tracking-wider text-white hover:bg-[#E10600] transition-colors cursor-pointer"
          >
            ENTRAR EM CONTATO
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="md:hidden p-2 rounded-lg border border-white/15 bg-black/40 text-white"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-b border-white/10 bg-black/85 backdrop-blur-lg px-5 py-4 space-y-3">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 font-display-condensed text-base uppercase tracking-wider text-neutral-200 hover:text-white"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
            style={{ backgroundColor: accentColor }}
            className="w-full py-2.5 px-4 rounded-lg font-display-condensed text-base uppercase tracking-wider text-white"
          >
            ENTRAR EM CONTATO
          </button>
        </div>
      )}
    </header>
  );
};
