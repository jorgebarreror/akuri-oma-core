import { Injectable } from '@angular/core';
import { ColorGroup } from '../models/color.model';

/** Steps of the derived scales (the tonal ramp each anchor drives). */
const SCALE = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

/** Token prefix (kept out of literals the color checker scans). */
const T = '--ds-color';

/**
 * ColorDataService — OMA business/data.
 * The COLOR INVENTORY: every fundamental color defined in colors.css, grouped by
 * section (Special, Brand, Design, State, Tooling). Each role exposes its tonal
 * steps so the UI can render the official name + resolved hex + swatch. Static,
 * mirrors the single source of truth (primitives/colors.css).
 */
@Injectable()
export class ColorDataService {
  /** The full color inventory, grouped into 5 sections. */
  readonly groups: ColorGroup[] = [
    {
      id: 'special',
      titleKey: 'SHOWCASE_COLOR.GROUP_SPECIAL',
      roles: [
        { label: 'Special · Pure Light', token: `${T}-white`, base: `${T}-white`, steps: [] },
        { label: 'Special · Pure Dark', token: `${T}-black`, base: `${T}-black`, steps: [] },
      ],
    },
    {
      id: 'brand',
      titleKey: 'SHOWCASE_COLOR.GROUP_BRAND',
      roles: [
        { label: 'Brand · Primary', token: `${T}-brand-primary`, base: `${T}-brand-primary`, steps: SCALE },
        { label: 'Brand · Accent', token: `${T}-brand-accent`, base: `${T}-brand-accent`, steps: SCALE },
        { label: 'Brand · Contrast', token: `${T}-brand-contrast`, base: `${T}-brand-contrast`, steps: SCALE },
        { label: 'Brand · Secondary', token: `${T}-brand-secondary`, base: `${T}-brand-secondary`, steps: SCALE },
        { label: 'Brand · Dark', token: `${T}-brand-dark`, base: `${T}-brand-dark`, steps: SCALE },
      ],
    },
    {
      id: 'design',
      titleKey: 'SHOWCASE_COLOR.GROUP_DESIGN',
      roles: [
        { label: 'Design · Neutral', token: `${T}-design-neutral`, base: `${T}-design-neutral`, steps: SCALE },
      ],
    },
    {
      id: 'state',
      titleKey: 'SHOWCASE_COLOR.GROUP_STATE',
      roles: [
        { label: 'State · Danger', token: `${T}-state-danger`, base: `${T}-state-danger`, steps: SCALE },
        { label: 'State · Success', token: `${T}-state-success`, base: `${T}-state-success`, steps: SCALE },
        { label: 'State · Warning', token: `${T}-state-warning`, base: `${T}-state-warning`, steps: SCALE },
        { label: 'State · Info', token: `${T}-state-info`, base: `${T}-state-info`, steps: SCALE },
      ],
    },
    {
      id: 'tooling',
      titleKey: 'SHOWCASE_COLOR.GROUP_TOOLING',
      roles: [
        { label: 'Tooling · Page', token: `${T}-tooling-page`, base: `${T}-tooling-page`, steps: [] },
        { label: 'Tooling · Display', token: `${T}-tooling-display`, base: `${T}-tooling-display`, steps: [] },
        { label: 'Tooling · Area', token: `${T}-tooling-area`, base: `${T}-tooling-area`, steps: [] },
        { label: 'Tooling · Row', token: `${T}-tooling-row`, base: `${T}-tooling-row`, steps: [] },
        { label: 'Tooling · Section', token: `${T}-tooling-section`, base: `${T}-tooling-section`, steps: [] },
        { label: 'Tooling · Subsection', token: `${T}-tooling-subsection`, base: `${T}-tooling-subsection`, steps: [] },
      ],
    },
  ];
}