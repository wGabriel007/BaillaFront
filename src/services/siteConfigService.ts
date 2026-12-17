import { DEFAULT_SITE_CONFIG } from '../data/defaultSiteConfig';
import { SiteConfig } from '../types/siteConfig';

const STORAGE_KEY = 'bailla_festival_site_config_v1';
const AUTH_KEY = 'bailla_festival_admin_auth_v1';

export const siteConfigService = {
  getSiteConfig(): SiteConfig {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_SITE_CONFIG);
      const parsed = JSON.parse(raw) as Partial<SiteConfig>;
      return {
        ...DEFAULT_SITE_CONFIG,
        ...parsed,
        theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
        gradient: { ...DEFAULT_SITE_CONFIG.gradient, ...parsed.gradient },
        hero: { ...DEFAULT_SITE_CONFIG.hero, ...parsed.hero },
        about: { ...DEFAULT_SITE_CONFIG.about, ...parsed.about },
        events: { ...DEFAULT_SITE_CONFIG.events, ...parsed.events },
        registros: { ...DEFAULT_SITE_CONFIG.registros, ...parsed.registros },
        contact: { ...DEFAULT_SITE_CONFIG.contact, ...parsed.contact },
        footer: { ...DEFAULT_SITE_CONFIG.footer, ...parsed.footer },
      };
    } catch {
      return structuredClone(DEFAULT_SITE_CONFIG);
    }
  },

  saveSiteConfig(config: SiteConfig): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  },

  resetToDefault(): SiteConfig {
    const fresh = structuredClone(DEFAULT_SITE_CONFIG);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  },

  isAuthenticated(): boolean {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  },

  login(accessKey: string): boolean {
    if (accessKey.trim().length >= 4) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  },

  logout(): void {
    sessionStorage.removeItem(AUTH_KEY);
  },
};
