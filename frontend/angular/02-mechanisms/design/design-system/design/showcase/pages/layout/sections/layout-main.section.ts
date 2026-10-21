import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * LayoutMainSection — dumb section (OMA sections/).
 * Demonstrates the outside-in primitives with REAL usage: ds-container
 * kind="page"/"container" (body) → kind="row" (horizontal strip) →
 * kind="section" (labelled block) → kind="subsection" (optional leaf group).
 * Every sample is inspectable by the design-mode tooling via the data-container attrs.
 */
@Component({
  selector: '[layout-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="rows" [title]="'SHOWCASE_LAYOUT.ROWS_TITLE' | transloco">
      <p class="layout-demo__hint">{{ 'SHOWCASE_LAYOUT.ROWS_HINT' | transloco }}</p>
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ds-container kind="row" name="demo-row">
          <ds-container kind="section" name="col-left" [title]="'SHOWCASE_LAYOUT.COL_LEFT' | transloco">
            <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.LEFT_BODY' | transloco }}</p>
          </ds-container>
          <ds-container kind="section" name="col-mid" [title]="'SHOWCASE_LAYOUT.COL_MID' | transloco">
            <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.MID_BODY' | transloco }}</p>
          </ds-container>
          <ds-container kind="section" name="col-right" [title]="'SHOWCASE_LAYOUT.COL_RIGHT' | transloco">
            <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.RIGHT_BODY' | transloco }}</p>
          </ds-container>
        </ds-container>
      </div>
    </ds-container>

    <ds-container kind="section" name="subsections" [title]="'SHOWCASE_LAYOUT.SUBS_TITLE' | transloco">
      <p class="layout-demo__hint">{{ 'SHOWCASE_LAYOUT.SUBS_HINT' | transloco }}</p>
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ds-container kind="row" name="subs-row">
          <ds-container kind="section" name="profile" [title]="'SHOWCASE_LAYOUT.SUBS_PROFILE' | transloco">
            <ds-container kind="subsection" name="identity" [title]="'SHOWCASE_LAYOUT.SUBS_IDENTITY' | transloco">
              <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.IDENTITY_BODY' | transloco }}</p>
            </ds-container>
            <ds-container kind="subsection" name="contact" [title]="'SHOWCASE_LAYOUT.SUBS_CONTACT' | transloco">
              <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.CONTACT_BODY' | transloco }}</p>
            </ds-container>
          </ds-container>
          <ds-container kind="section" name="activity" [title]="'SHOWCASE_LAYOUT.SUBS_ACTIVITY' | transloco">
            <ds-container kind="subsection" name="recent" [title]="'SHOWCASE_LAYOUT.SUBS_RECENT' | transloco">
              <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.RECENT_BODY' | transloco }}</p>
            </ds-container>
          </ds-container>
        </ds-container>
      </div>
    </ds-container>

    <ds-container kind="section" name="hierarchy" [title]="'SHOWCASE_LAYOUT.HIER_TITLE' | transloco">
      <p class="layout-demo__hint">{{ 'SHOWCASE_LAYOUT.HIER_HINT' | transloco }}</p>
      <ds-container kind="area" name="body" [padded]="false">
        <ds-container kind="row" name="canvas-row">
          <ds-container kind="section" name="canvas-section" [title]="'SHOWCASE_LAYOUT.CANVAS_SECTION' | transloco">
            <ds-container kind="subsection" name="canvas-sub" [title]="'SHOWCASE_LAYOUT.CANVAS_SUB' | transloco">
              <p class="layout-demo__text">{{ 'SHOWCASE_LAYOUT.CANVAS_BODY' | transloco }}</p>
            </ds-container>
          </ds-container>
        </ds-container>
      </ds-container>
    </ds-container>
  `,
  styles: `
    .layout-demo__hint {
      font-size: var(--ds-text-caption); color: var(--ds-text-muted);
      margin: 0 0 var(--ds-space-3);
    }
    .layout-demo__text {
      font-size: var(--ds-text-small); color: var(--ds-surface-body-on);
      margin: 0; padding: var(--ds-space-3);
      background: var(--ds-surface-muted); border-radius: var(--ds-radius-md);
    }
  `,
})
export class LayoutMainSection {}
