import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsButtonComponent, DsIconComponent } from '../../../../components';

/**
 * ButtonsMainSection — dumb section (OMA sections/).
 * Demonstrates ds-button use cases in multiple sections:
 *   1) ACTIONS — text action buttons (primary / secondary / outline / ghost / danger / disabled).
 *   2) STATUS — success / warning / error / info buttons in three versions:
 *        a) colour + text
 *        b) colour + icon (icon-only, tooltip on desktop)
 *        c) mobile · colour + icon + label below
 *   3) CRUD — new / edit / delete / reset / save with monochrome Lucide icons,
 *        in the same three versions (text, icon, mobile).
 */
@Component({
  selector: '[buttons-main]',
  standalone: true,
  imports: [TranslocoPipe, FormsModule, DsContainerComponent, DsButtonComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="buttons-actions" [title]="'SHOWCASE_BUTTONS.ACTIONS_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary">Primary action</ds-button>
          <ds-button variant="secondary">Secondary</ds-button>
          <ds-button variant="brand-outline">Brand outline</ds-button>
          <ds-button variant="ghost">Ghost</ds-button>
          <ds-button variant="danger">Delete</ds-button>
          <ds-button variant="primary" [disabled]="true">Disabled</ds-button>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary" size="sm">Small</ds-button>
          <ds-button variant="primary" size="md">Medium</ds-button>
          <ds-button variant="primary" size="lg">Large</ds-button>
          <ds-button variant="primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
            With icon
          </ds-button>
          <ds-button variant="primary">
            <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>
            Processing…
          </ds-button>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="buttons-hierarchy" [title]="'SHOWCASE_BUTTONS.HIERARCHY_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.HIERARCHY_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary">Primary</ds-button>
          <ds-button variant="secondary">Secondary</ds-button>
          <ds-button variant="premium">Premium</ds-button>
          <ds-button variant="ghost">Ghost</ds-button>
          <ds-button variant="destructive">Destructive</ds-button>
        </div>
        <p class="text-xs text-gray-500">Premium (accent) — solo justificado corporativamente (P0, inteligencia/CTA). Destructive — acción destructiva canónica; requiere confirmación a nivel de consumidor (modal/paso), no del botón.</p>
      </div>
    </ds-container>

    <ds-container kind="section" name="buttons-status" [title]="'SHOWCASE_BUTTONS.STATUS_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">Colour + text</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="success">Success</ds-button>
          <ds-button variant="warning">Warning</ds-button>
          <ds-button variant="danger">Error</ds-button>
          <ds-button variant="info">Info</ds-button>
        </div>

        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">Colour + icon</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="success" size="md" [iconOnly]="true" title="Mark as done" aria-label="Mark as done">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17 18 3"></path><path d="M7 17h9"></path></svg>
          </ds-button>
          <ds-button variant="warning" size="md" [iconOnly]="true" title="Low stock" aria-label="Low stock">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v5"></path><path d="M12 8v7"></path><path d="M12 15v6"></path><path d="M3 12h18"></path></svg>
          </ds-button>
          <ds-button variant="danger" size="md" [iconOnly]="true" title="Remove item" aria-label="Remove item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14"></path><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
          </ds-button>
          <ds-button variant="info" size="md" [iconOnly]="true" title="More details" aria-label="More details">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 1 1 8 8"></path><path d="M8 8a4 4 0 1 1-8-8"></path></svg>
          </ds-button>
        </div>

        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">Mobile · colour + icon + label below</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="success" size="md" class="ds-button-mobile" title="Mark as done">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17 18 3"></path><path d="M7 17h9"></path></svg>
            <span class="ds-button-mobile__label">Done</span>
          </ds-button>
          <ds-button variant="warning" size="md" class="ds-button-mobile" title="Low stock">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v5"></path><path d="M12 8v7"></path><path d="M12 15v6"></path><path d="M3 12h18"></path></svg>
            <span class="ds-button-mobile__label">Stock</span>
          </ds-button>
          <ds-button variant="danger" size="md" class="ds-button-mobile" title="Remove item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14"></path><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
            <span class="ds-button-mobile__label">Delete</span>
          </ds-button>
          <ds-button variant="info" size="md" class="ds-button-mobile" title="More details">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 1 1 8 8"></path><path d="M8 8a4 4 0 1 1-8-8"></path></svg>
            <span class="ds-button-mobile__label">Info</span>
          </ds-button>
        </div>
      </div>
    </ds-container>
  <ds-container kind="section" name="buttons-crud" [title]="'SHOWCASE_BUTTONS.CRUD_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.CRUD_TEXT_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary">New</ds-button>
          <ds-button variant="secondary">Browse</ds-button>
          <ds-button variant="secondary">Edit</ds-button>
          <ds-button variant="danger">Delete</ds-button>
          <ds-button variant="brand-outline">Reset</ds-button>
          <ds-button variant="success">Save</ds-button>
        </div>

        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.CRUD_ICON_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="New" aria-label="New">
            <ds-icon name="plus" size="sm"/>
          </ds-button>
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="Browse" aria-label="Browse">
            <ds-icon name="folder" size="sm"/>
          </ds-button>
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="Edit" aria-label="Edit">
            <ds-icon name="edit" size="sm"/>
          </ds-button>
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="Delete" aria-label="Delete">
            <ds-icon name="trash" size="sm"/>
          </ds-button>
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="Reset" aria-label="Reset">
            <ds-icon name="refresh-cw" size="sm"/>
          </ds-button>
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="Save" aria-label="Save">
            <ds-icon name="check" size="sm"/>
          </ds-button>
        </div>

        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.CRUD_MOBILE_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="New">
            <ds-icon name="plus" size="sm"/>
            <span class="ds-button-mobile__label">New</span>
          </ds-button>
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="Browse">
            <ds-icon name="folder" size="sm"/>
            <span class="ds-button-mobile__label">Browse</span>
          </ds-button>
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="Edit">
            <ds-icon name="edit" size="sm"/>
            <span class="ds-button-mobile__label">Edit</span>
          </ds-button>
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="Delete">
            <ds-icon name="trash" size="sm"/>
            <span class="ds-button-mobile__label">Delete</span>
          </ds-button>
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="Reset">
            <ds-icon name="refresh-cw" size="sm"/>
            <span class="ds-button-mobile__label">Reset</span>
          </ds-button>
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="Save">
            <ds-icon name="check" size="sm"/>
            <span class="ds-button-mobile__label">Save</span>
          </ds-button>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="buttons-filter" [title]="'SHOWCASE_BUTTONS.FILTER_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.FILTER_TEXT_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary">
            <ds-icon name="search" size="sm"/>
            {{ 'SHOWCASE_BUTTONS.FILTER_SEARCH' | transloco }}
          </ds-button>
          <ds-button variant="primary">
            <ds-icon name="filter" size="sm"/>
            {{ 'SHOWCASE_BUTTONS.FILTER_ON' | transloco }}
          </ds-button>
          <ds-button variant="secondary">
            <ds-icon name="eye-off" size="sm"/>
            {{ 'SHOWCASE_BUTTONS.FILTER_OFF' | transloco }}
          </ds-button>
          <ds-button variant="brand-outline">
            <ds-icon name="settings" size="sm"/>
            {{ 'SHOWCASE_BUTTONS.FILTER_ADVANCED' | transloco }}
          </ds-button>
        </div>

        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.FILTER_ICON_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary" size="md" [iconOnly]="true" title="Search" aria-label="Search">
            <ds-icon name="search" size="sm"/>
          </ds-button>
          <ds-button variant="primary" size="md" [iconOnly]="true" title="Filter on" aria-label="Filter on">
            <ds-icon name="filter" size="sm"/>
          </ds-button>
          <ds-button variant="secondary" size="md" [iconOnly]="true" title="Filter off" aria-label="Filter off">
            <ds-icon name="eye-off" size="sm"/>
          </ds-button>
          <ds-button variant="brand-outline" size="md" [iconOnly]="true" title="Advanced filter" aria-label="Advanced filter">
            <ds-icon name="settings" size="sm"/>
          </ds-button>
        </div>

        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.FILTER_MOBILE_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary" size="md" class="ds-button-mobile" title="Search">
            <ds-icon name="search" size="sm"/>
            <span class="ds-button-mobile__label">Search</span>
          </ds-button>
          <ds-button variant="primary" size="md" class="ds-button-mobile" title="Filter on">
            <ds-icon name="filter" size="sm"/>
            <span class="ds-button-mobile__label">On</span>
          </ds-button>
          <ds-button variant="secondary" size="md" class="ds-button-mobile" title="Filter off">
            <ds-icon name="eye-off" size="sm"/>
            <span class="ds-button-mobile__label">Off</span>
          </ds-button>
          <ds-button variant="brand-outline" size="md" class="ds-button-mobile" title="Advanced filter">
            <ds-icon name="settings" size="sm"/>
            <span class="ds-button-mobile__label">Advanced</span>
          </ds-button>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="buttons-behavior" [title]="'SHOWCASE_BUTTONS.BEHAVIOR_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">{{ 'SHOWCASE_BUTTONS.BEHAVIOR_LABEL' | transloco }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <ds-button variant="primary" icon="plus">Icon via input</ds-button>
          <ds-button variant="primary" [iconOnly]="true" aria-label="Icon only" tooltip="Add">Icon-only</ds-button>
          <ds-button variant="primary" href="/showcase/buttons" icon="external-link" tooltip="Link">Link button</ds-button>
          <ds-button variant="ghost" size="sm" [loading]="true">Loading…</ds-button>
          <form class="contents" (ngSubmit)="submit()">
            <ds-button variant="secondary" type="submit" icon="send">Submit in form</ds-button>
          </form>
          <ds-button variant="brand-outline" size="sm" (click)="nativeClick()">Native <code>&lt;button&gt;</code></ds-button>
        </div>
        <p class="text-xs text-gray-500">
          R2 — these are real native controls: Tab to focus, Enter/Space to activate,
          <code>type="submit"</code> inside a form, and visual focus ring. Loading blocks the
          action and exposes <code>aria-busy</code>. Submitted={{ submitted() }} · Clicks={{ natives() }}
        </p>
      </div>
    </ds-container>
  `,
  styles: `
    /* Mobile button: icon on top, label below — used on touch/compact layouts. */
    :host ::ng-deep .ds-button__control.ds-button-mobile,
    :host ::ng-deep .ds-button-mobile { flex-direction: column; gap: 2px; min-width: 56px; padding: var(--ds-space-2) var(--ds-space-3); font-size: 9px; }
    :host ::ng-deep .ds-button-mobile .ds-button-mobile__label { line-height: 1.2; }
  `,
})
export class ButtonsMainSection {
  protected readonly submitted = signal(false);
  protected readonly natives = signal(0);

  protected submit(): void {
    this.submitted.update((v) => !v);
  }

  protected nativeClick(): void {
    this.natives.update((v) => v + 1);
  }
}