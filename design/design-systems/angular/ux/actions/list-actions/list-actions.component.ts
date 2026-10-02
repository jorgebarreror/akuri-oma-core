import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DsIconComponent } from '../../../design/components/display/icon/icon.component';
import { DsButtonComponent } from '../../../design/components/actions/button/button.component';

/**
 * ux-list-actions — list/datatable action bar (primary New + export + custom slot).
 * Composible: place in any header section (ux-header > .ux-h__section).
 * Composes ds-button + ds-icon; extra actions (e.g. view toggles) in ng-content.
 */
@Component({
  selector: 'ux-list-actions',
  standalone: true,
  imports: [DsIconComponent, DsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0;' },
  template: `
    @if (showNew()) {
      <ds-button variant="primary" (click)="newItem.emit()">
        <ds-icon name="plus" size="sm"/>
        <span>{{ newLabel() }}</span>
      </ds-button>
    }
    @if (showRefresh()) {
      <ds-button variant="ghost" (click)="refresh.emit()">
        <ds-icon name="refresh-cw" size="sm"/>
        <span>{{ refreshLabel() }}</span>
      </ds-button>
    }
    @if (showExport()) {
      <ds-button variant="ghost" (click)="exportData.emit()">
        <ds-icon name="download" size="sm"/>
        <span>{{ exportLabel() }}</span>
      </ds-button>
    }
    <ng-content/>
  `,
})
export class UxListActionsComponent {
  readonly showNew = input(true);
  readonly showRefresh = input(true);
  readonly showExport = input(true);

  readonly newLabel = input('New');
  readonly refreshLabel = input('Refresh');
  readonly exportLabel = input('Export');

  readonly newItem = output();
  readonly refresh = output();
  readonly exportData = output();
}