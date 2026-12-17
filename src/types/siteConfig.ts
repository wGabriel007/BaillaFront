export interface ThemeConfig {
  bgColor: string;
  surfaceColor: string;
  accentColor: string;
}

export interface GradientConfig {
  enabled: boolean;
  primaryColor: string;
  secondaryColor: string;
  baseColor: string;
  intensity: number; // 0 a 100
  speed: number; // 4 a 40 (segundos por ciclo; menor = mais rápido)
  blur: number; // 30 a 140 (px)
}

export interface HeroConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  brandBadgeLabel?: string;
  logoUrl?: string;
}

export interface AboutConfig {
  sectionNumber: string;
  sectionTitle: string;
  headlineWhite: string;
  headlineAccent: string;
  imageTopRight: string;
  imageBottomLeft: string;
  paragraphs: string[];
}

export type EventStatus = 'PARTICIPAR' | 'FINALIZADO';

export interface BaillaEvent {
  id: string;
  title: string;
  dayMonth: string;
  year: string;
  status: EventStatus;
  image: string;
  ticketUrl: string;
  location?: string;
}

export interface EventsConfig {
  sectionNumber: string;
  sectionTitle: string;
  items: BaillaEvent[];
}

export interface RegistroCollection {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  photos: string[];
}

export interface RegistrosConfig {
  sectionNumber: string;
  sectionTitle: string;
  collections: RegistroCollection[];
}

export interface ContactConfig {
  sectionNumber: string;
  sectionTitle: string;
  bannerTitle: string;
  bannerDescription: string;
  bannerClosing: string;
  buttonLabel: string;
  bannerBackgroundImage: string;
  whatsappOrEmail: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterConfig {
  brandTitleLine1: string;
  brandTitleLine2: string;
  instagramUrl: string;
  tiktokUrl: string;
  legalLinks: FooterLinkItem[];
  connectionsLinks: FooterLinkItem[];
  originText: string;
  copyrightText: string;
}

export interface SiteConfig {
  theme: ThemeConfig;
  gradient: GradientConfig;
  hero: HeroConfig;
  about: AboutConfig;
  events: EventsConfig;
  registros: RegistrosConfig;
  contact: ContactConfig;
  footer: FooterConfig;
}
