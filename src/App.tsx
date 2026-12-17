import React, { useEffect, useState } from 'react';
import { BaillaEvent, SiteConfig } from './types/siteConfig';
import { siteConfigService } from './services/siteConfigService';
import { HeroSection } from './components/landing/HeroSection';
import { AboutSection } from './components/landing/AboutSection';
import { EventsSection } from './components/landing/EventsSection';
import { RegistrosSection } from './components/landing/RegistrosSection';
import { ContactSection } from './components/landing/ContactSection';
import { Footer } from './components/landing/Footer';
import { ContactModal } from './components/landing/ContactModal';
import { AdminPanel } from './components/admin/AdminPanel';

export function App() {
  const [config, setConfig] = useState<SiteConfig>(() =>
    siteConfigService.getSiteConfig()
  );

  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    return (
      window.location.pathname === '/admin' ||
      window.location.hash === '#/admin'
    );
  });

  const [contactOpen, setContactOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<BaillaEvent | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bailla-bg', config.theme.bgColor);
    root.style.setProperty('--bailla-surface', config.theme.surfaceColor);
    root.style.setProperty('--bailla-accent', config.theme.accentColor);

    root.style.setProperty('--grad-base', config.gradient.baseColor);
    root.style.setProperty('--grad-primary', config.gradient.primaryColor);
    root.style.setProperty('--grad-secondary', config.gradient.secondaryColor);
    root.style.setProperty(
      '--grad-opacity',
      String(config.gradient.enabled ? config.gradient.intensity / 100 : 0)
    );
    root.style.setProperty('--grad-speed', `${config.gradient.speed}s`);
    root.style.setProperty('--grad-blur', `${config.gradient.blur}px`);
  }, [config.theme, config.gradient]);

  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSite = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminRoute) {
    return (
      <AdminPanel
        config={config}
        onUpdateConfig={setConfig}
        onBackToSite={navigateToSite}
      />
    );
  }

  const accent = config.theme.accentColor;

  return (
    <div className="relative min-h-screen text-white">
      {/* Fundo gradiente animado 100% tela cheia */}
      <div className="bailla-global-gradient" aria-hidden="true">
        {config.gradient.enabled && (
          <>
            <div className="bailla-orb bailla-orb--one" />
            <div className="bailla-orb bailla-orb--two" />
            <div className="bailla-orb bailla-orb--three" />
          </>
        )}
        <div className="bailla-global-vignette" />
      </div>

      <div className="relative z-10">
        <HeroSection
          hero={config.hero}
          accentColor={accent}
          onOpenContact={() => {
            setSelectedEvent(null);
            setContactOpen(true);
          }}
          onOpenAdmin={navigateToAdmin}
        />

        <AboutSection about={config.about} accentColor={accent} />

        <EventsSection
          events={config.events}
          accentColor={accent}
          onSelectEvent={(evt) => {
            setSelectedEvent(evt);
            setContactOpen(true);
          }}
        />

        <RegistrosSection registros={config.registros} accentColor={accent} />

        <ContactSection
          contact={config.contact}
          accentColor={accent}
          onOpenContactModal={() => {
            setSelectedEvent(null);
            setContactOpen(true);
          }}
        />

        <Footer
          footer={config.footer}
          accentColor={accent}
          onOpenAdmin={navigateToAdmin}
        />
      </div>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        accentColor={accent}
        selectedEvent={selectedEvent}
        destinationEmail={config.contact.whatsappOrEmail}
      />
    </div>
  );
}

export default App;
