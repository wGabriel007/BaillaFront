import { SiteConfig } from '../types/siteConfig';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  theme: {
    bgColor: '#0A0101',
    surfaceColor: '#190202',
    accentColor: '#E10600',
  },
  gradient: {
    enabled: true,
    primaryColor: '#E10600',
    secondaryColor: '#5C0404',
    baseColor: '#0A0101',
    intensity: 68,
    speed: 14,
    blur: 90,
  },
  hero: {
    eyebrow: 'CULTURA, ARTE E MÚSICA INDEPENDENTE',
    title: 'BAILLA',
    subtitle:
      'Não viemos repetir o que já existe. Viemos criar o que ainda não foi vivido.',
    backgroundImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=80',
    brandBadgeLabel: 'BAILLA',
    logoUrl: '',
  },
  about: {
    sectionNumber: '01',
    sectionTitle: 'QUEM SOMOS?',
    headlineWhite: 'Não criamos apenas eventos.',
    headlineAccent: 'Criamos memórias que continuam depois da última música.',
    imageTopRight:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    imageBottomLeft:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
    paragraphs: [
      'O BAILLA nasce em Igarassu, Pernambuco, da vontade de fazer diferente. Somos um movimento independente que acredita na força da cultura, na liberdade da música e no poder de reunir pessoas em torno de experiências que merecem ser vividas.',
      'Mais do que produzir festas, queremos construir momentos. Criar atmosferas, provocar sensações e transformar espaços em universos onde a música, a arte, a estética e as pessoas se encontram.',
      'Somos independentes por essência, experimentais por natureza e coletivos por propósito.',
    ],
  },
  events: {
    sectionNumber: '02',
    sectionTitle: 'EVENTOS',
    items: [
      {
        id: 'evt-1',
        title: 'BAILLA EDITION I — IGARASSU',
        dayMonth: '12.12',
        year: '2026',
        status: 'FINALIZADO',
        image:
          'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
        ticketUrl: '#contato',
        location: 'Igarassu, PE',
      },
      {
        id: 'evt-2',
        title: 'ALL WHITE PARTY — NATAL EDITION',
        dayMonth: '25.12',
        year: '2026',
        status: 'PARTICIPAR',
        image:
          'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
        ticketUrl: '#contato',
        location: 'Igarassu, PE',
      },
      {
        id: 'evt-3',
        title: 'BAILLA SUMMER SESSIONS',
        dayMonth: '23.01',
        year: '2027',
        status: 'PARTICIPAR',
        image:
          'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80',
        ticketUrl: '#contato',
        location: 'Pernambuco',
      },
      {
        id: 'evt-4',
        title: 'NOITE SUBTERRÂNEA #04',
        dayMonth: '14.02',
        year: '2027',
        status: 'PARTICIPAR',
        image:
          'https://images.unsplash.com/photo-1571266028243-d220c6a8b0e5?auto=format&fit=crop&w=800&q=80',
        ticketUrl: '#contato',
        location: 'Igarassu, PE',
      },
      {
        id: 'evt-5',
        title: 'BAILLA ART & SOUND',
        dayMonth: '20.03',
        year: '2027',
        status: 'PARTICIPAR',
        image:
          'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80',
        ticketUrl: '#contato',
        location: 'Recife / Igarassu, PE',
      },
      {
        id: 'evt-6',
        title: 'FESTIVAL BAILLA 2027',
        dayMonth: '10.04',
        year: '2027',
        status: 'PARTICIPAR',
        image:
          'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80',
        ticketUrl: '#contato',
        location: 'Igarassu, PE',
      },
    ],
  },
  registros: {
    sectionNumber: '03',
    sectionTitle: 'REGISTROS',
    collections: [
      {
        id: 'reg-1',
        title: 'ALL WHITE PARTY',
        description: 'descrição breve sobre o produto sua mensagem e origem',
        buttonLabel: 'VER REGISTROS',
        photos: [
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
          'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
        ],
      },
      {
        id: 'reg-2',
        title: 'BAILLA ORIGINALS',
        description: 'Atmosfera, luz vermelha e pista pulsante em Igarassu.',
        buttonLabel: 'VER REGISTROS',
        photos: [
          'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
          'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=600&q=80',
          'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=80',
        ],
      },
    ],
  },
  contact: {
    sectionNumber: '04',
    sectionTitle: 'CONTATO',
    bannerTitle: 'O PRÓXIMO MOVIMENTO PODE COMEÇAR COM VOCÊ.',
    bannerDescription:
      'Acreditamos na colaboração, nas ideias inesperadas e nas pessoas que têm vontade de fazer acontecer. Somos um projeto independente e estamos sempre abertos a novas conexões. Se você é artista, produtor, marca, coletivo ou simplesmente tem uma ideia que merece sair do papel, queremos conhecer.',
    bannerClosing: 'Vamos criar algo que ainda não existe?',
    buttonLabel: 'ENVIAR MENSAGEM',
    bannerBackgroundImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80',
    whatsappOrEmail: 'contato@baillafestival.com.br',
  },
  footer: {
    brandTitleLine1: 'BAILLA',
    brandTitleLine2: 'FESTIVAL',
    instagramUrl: 'https://instagram.com',
    tiktokUrl: 'https://tiktok.com',
    legalLinks: [
      { label: 'Eventos', href: '#eventos' },
      { label: 'Política de privacidade', href: '#privacidade' },
      { label: 'Termos de uso', href: '#termos' },
      { label: 'Segurança', href: '#seguranca' },
    ],
    connectionsLinks: [
      { label: 'Fale conosco', href: '#contato' },
      { label: 'Seja um parceiro', href: '#contato' },
      { label: 'Artistas e Inscrições', href: '#contato' },
      { label: 'FAQ', href: '#contato' },
    ],
    originText: 'Feito de forma independente em Igarassu, Pernambuco, para o mundo.',
    copyrightText: '© BAILLA FESTIVAL. TODOS OS DIREITOS RESERVADOS.',
  },
};
