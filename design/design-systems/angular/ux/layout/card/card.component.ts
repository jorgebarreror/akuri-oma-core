import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * ux-card — dashboard card container (base of all dashboard widgets).
 * Pure structure (patrón D-UX-3): slots [header], body (ng-content), [footer].
 * Any ux-* element / ds-* component can go in any region. No layout logic here.
 *
 *   <ux-card title="Recent Activity" [showFooter]="true">
 *     <ng-container header>
 *       <ux-dashboard-actions (refresh)="onRefresh()"/>
 *     </ng-container>
 *     … card body …
 *     <ng-container footer>
 *       <ds-pagination [page]="1" [total]="10" (pageChange)="onPage($event)"/>
 *     </ng-container>
 *   </ux-card>
 */
@Component({
  selector: 'ux-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-card' },
  template: `
    @if (hasHeader()) {
      <header class="ux-card__header">
        <div class="ux-card__heading">
          @if (icon()) {
            <span class="ux-card__icon" aria-hidden="true">{{ icon() }}</span>
          }
          <div class="ux-card__titles">
            <h3 class="ux-card__title">{{ title() }}</h3>
            @if (subtitle()) { <p class="ux-card__subtitle">{{ subtitle() }}</p> }
          </div>
        </div>
        <div class="ux-card__actions">
          <ng-content select="[header]"/>
        </div>
      </header>
    }
    <div class="ux-card__body">
      <ng-content/>
    </div>
    @if (showFooter()) {
      <footer class="ux-card__footer">
        <ng-content select="[footer]"/>
      </footer>
    }
  `,
  styles: `
    :host {
      display: flex; flex-direction: column;
      background: var(--ds-component-card-bg);
      color: var(--ds-component-card-on);
      border: 1px solid var(--ds-component-card-border);
      border-radius: var(--ds-component-card-radius);
      box-shadow: var(--ds-component-card-shadow);
      font-family: var(--ds-font-sans);
    }
    .ux-card__header {
      display: flex; align-items: center; justify-content: space-between;
      gap: var(--ds-space-3); padding: var(--ds-space-4) var(--ds-space-5);
      flex-shrink: 0;
    }
    .ux-card__heading { display: flex; align-items: center; gap: var(--ds-space-2); min-width: 0; }
    .ux-card__icon {
      display: inline-flex; align-items: center; justify-content: center;
      width: var(--ds-size-7); height: var(--ds-size-7);
      border-radius: var(--ds-radius-md);
      background: var(--ds-surface-muted); color: var(--ds-text-muted);
      flex-shrink: 0;
    }
    .ux-card__titles { min-width: 0; }
    .ux-card__title {
      font-size: var(--ds-text-heading-3); font-weight: var(--ds-font-weight-semibold);
      color: var(--ds-component-card-on); margin: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .ux-card__subtitle { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; margin-top: var(--ds-space-0-5); }
    .ux-card__actions { display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0; }
    .ux-card__body { flex: 1; padding: var(--ds-space-4) var(--ds-space-5); min-width: 0; }
    .ux-card__footer {
      display: flex; align-items: center; justify-content: flex-end;
      gap: var(--ds-space-2); padding: var(--ds-space-3) var(--ds-space-5);
      border-top: 1px solid var(--ds-border-divider); flex-shrink: 0;
    }
  `,
})
export class UxCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly icon = input('');
  readonly showFooter = input(false);

  protected hasHeader(): boolean {
    return this.title() !== '' || this.subtitle() !== '' || this.icon() !== '';
  }
}