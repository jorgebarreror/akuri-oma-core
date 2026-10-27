import { WelcomeContent } from '../models/welcome.model';

/**
 * Fake data (same type as the real backend). Every text is an i18n KEY (so the page is
 * bilingual via transloco) and every visual value is a TOKEN expression (never a literal).
 * Images/logos come from `public/` — the logo has a light and a dark variant (the section
 * picks the one that matches the theme). The mock switch lives in `welcome.data.service.ts`.
 */
export const WELCOME_MOCK: WelcomeContent = {
  hero: {
    imagePath: '/assets/img/hero.svg',
    imageAltKey: 'WELCOME.HERO.IMAGE_ALT',
    logoLightPath: '/logos/akuri-logo-black.svg',
    logoDarkPath: '/logos/akuri-logo-white.svg',
    logoAltKey: 'WELCOME.HERO.LOGO_ALT',
    titleKey: 'WELCOME.HERO.TITLE',
    subtitleKey: 'WELCOME.HERO.SUBTITLE',
    ctaLabelKey: 'WELCOME.HERO.CTA',
    ctaRoute: '/main/welcome',
  },
  showcase: [
    { kind: 'color', labelKey: 'WELCOME.DS.COLOR_PRIMARY', sample: '', token: 'var(--ds-color-brand-primary-500)' },
    { kind: 'color', labelKey: 'WELCOME.DS.COLOR_SURFACE', sample: '', token: 'var(--ds-surface-card)' },
    { kind: 'color', labelKey: 'WELCOME.DS.COLOR_STATUS', sample: '', token: 'var(--ds-status-success)' },
    { kind: 'typography', labelKey: 'WELCOME.DS.TYPE_DISPLAY', sample: 'Aa', token: 'var(--ds-font-display)' },
    { kind: 'typography', labelKey: 'WELCOME.DS.TYPE_BODY', sample: 'Aa', token: 'var(--ds-font-sans)' },
    { kind: 'radius', labelKey: 'WELCOME.DS.RADIUS', sample: '', token: 'var(--ds-radius-standard)' },
    { kind: 'shadow', labelKey: 'WELCOME.DS.SHADOW', sample: '', token: 'var(--ds-shadow-sm)' },
    { kind: 'spacing', labelKey: 'WELCOME.DS.SPACING', sample: '', token: 'var(--ds-space-6)' },
  ],
};
