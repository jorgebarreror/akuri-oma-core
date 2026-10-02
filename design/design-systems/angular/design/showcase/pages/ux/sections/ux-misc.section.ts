import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import {
  UxActivityTimelineComponent,
  UxTimelineEvent,
  UxSideBoxComponent,
  UxPropertyCardComponent,
  UxPropertyData,
  UxCrudActionsComponent,
} from '@shared/ux';
import { DsButtonComponent, DsIconComponent } from '@shared/design/components';
import { UxStateService } from '../business/state/ux.state.service';

/**
 * UxMiscSection — timeline, side box (mini page) and property card.
 * Every group lives in its own framed ds-section.
 */
@Component({
  selector: '[ux-misc-section]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, UxActivityTimelineComponent, UxSideBoxComponent, UxPropertyCardComponent, UxCrudActionsComponent, DsButtonComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="ux-timeline" [title]="'SHOWCASE_UX.TIMELINE_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="ux-showcase-grid-2">
          <div>
            <p class="ux-showcase-label">{{ 'SHOWCASE_UX.TIMELINE_COMPACT_TITLE' | transloco }}</p>
            <ux-activity-timeline [events]="compactEvents()" density="compact"/>
          </div>
          <div>
            <p class="ux-showcase-label">{{ 'SHOWCASE_UX.TIMELINE_FULL_TITLE' | transloco }}</p>
            <ux-activity-timeline [events]="state.timeline" density="full"/>
          </div>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-sidebox" [title]="'SHOWCASE_UX.SIDEBOX_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ds-button variant="secondary" (click)="sideboxOpen.set(true)">
          <ds-icon name="sidebar" size="sm"/>
          <span>{{ 'SHOWCASE_UX.SIDEBOX_OPEN' | transloco }}</span>
        </ds-button>

        <ux-side-box [open]="sideboxOpen()" [title]="'SHOWCASE_UX.SIDEBOX_DETAILS' | transloco"
                     [showFooter]="true" (close)="sideboxOpen.set(false)">
          <ng-container header>
            <p style="margin:0; font-size: var(--ds-text-caption); color: var(--ds-text-muted);">
              {{ 'SHOWCASE_UX.SIDEBOX_DESC' | transloco }}
            </p>
          </ng-container>
          <div style="display:flex; flex-direction:column; gap: var(--ds-space-3);">
            <ux-property-card [data]="state.property"/>
          </div>
          <ng-container footer>
            <ux-crud-actions mode="view" [modeLabel]="'SHOWCASE_UX.ACTION_VIEW' | transloco"
                             [editLabel]="'SHOWCASE_UX.ACTION_EDIT' | transloco"
                             [exportLabel]="'SHOWCASE_UX.ACTION_EXPORT' | transloco"/>
          </ng-container>
        </ux-side-box>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-property" [title]="'SHOWCASE_UX.PROPERTY_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="ux-showcase-grid-2">
          <ux-property-card [data]="state.property" viewMode="grid"/>
          <ux-property-card [data]="state.property" viewMode="list"/>
        </div>
      </div>
    </ds-container>
  `,
  styles: [
    `
    .ux-showcase-grid-2 { display: grid; gap: var(--ds-space-4); grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); }
    .ux-showcase-label { font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-semibold); text-transform: uppercase; letter-spacing: var(--ds-letter-spacing-caps); color: var(--ds-text-muted); margin: 0 0 var(--ds-space-2); }
    `,
  ],
})
export class UxMiscSection {
  protected readonly state = inject(UxStateService);
  protected readonly sideboxOpen = signal(false);

  protected compactEvents(): UxTimelineEvent[] {
    return this.state.timeline.map((e) => ({
      timestamp: e.timestamp,
      type: e.type,
      description: e.description,
    }));
  }
}