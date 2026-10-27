/** Showcase layout model — navigation registry of the UI-Kit pages. */
export interface ShowcaseSection {
  key: string;
  path: string;
  label: string;
}

/** Top row: brand. Second row: the 17 UI-Kit pages. */
export const SHOWCASE_SECTIONS: ShowcaseSection[] = [
  { key: 'color', path: 'color', label: 'Color' },
  { key: 'typography', path: 'typography', label: 'Typography' },
  { key: 'buttons', path: 'buttons', label: 'Buttons' },
  { key: 'forms', path: 'forms', label: 'Forms' },
  { key: 'form_simple', path: 'form-simple', label: 'Form simple' },
  { key: 'form_complex', path: 'form-complex', label: 'Form complex' },
  { key: 'form_auth', path: 'form-auth', label: 'Login / Register' },
  { key: 'badges', path: 'badges', label: 'Badges' },
  { key: 'alerts', path: 'alerts', label: 'Alerts' },
  { key: 'externals', path: 'externals', label: 'External Systems' },
  { key: 'cards', path: 'cards', label: 'Cards' },
  { key: 'tables', path: 'tables', label: 'Tables' },
  { key: 'navigation', path: 'navigation', label: 'Navigation' },
  { key: 'modals', path: 'modals', label: 'Modals' },
  { key: 'empty', path: 'empty', label: 'Empty & Loaders' },
  { key: 'states', path: 'states', label: 'System states' },
  { key: 'icons', path: 'icons', label: 'Icons' },
  { key: 'layout', path: 'layout', label: 'Layout' },
  { key: 'ux', path: 'ux', label: 'UX' },
  { key: 'listing', path: 'listing', label: 'Listing' },
];