import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

/**
 * ux-toggle — switch (on/off) for settings/preferences.
 * Active: accent (gold). Inactive: muted surface. Thumb: white.
 * Token-driven standalone toggle (ds-* tokens).
 */
@Component({
  selector: 'ux-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative inline-flex items-center cursor-pointer',
    role: 'switch',
    '[attr.aria-checked]': 'checked()',
    '(click)': 'onClick()',
  },
  template: `
    <div class="ux-toggle__track" [style.background]="bgColor()">
      <span class="ux-toggle__thumb" [style.margin-left]="thumbLeft()"></span>
    </div>
  `,
  styles: `
    .ux-toggle__track {
      width: var(--ds-size-10); height: var(--ds-size-5);
      border-radius: var(--ds-radius-full);
      display: flex; align-items: center;
      transition: background-color var(--ds-duration-fast) var(--ds-ease-standard);
    }
    .ux-toggle__thumb {
      display: block;
      width: var(--ds-size-4); height: var(--ds-size-4);
      border-radius: var(--ds-radius-full);
      background: var(--ds-color-white);
      box-shadow: var(--ds-shadow-sm);
      transition: margin-left var(--ds-duration-fast) var(--ds-ease-standard);
    }
  `,
})
export class UxToggleComponent {
  readonly checked = input(false);
  readonly checkedChange = output<boolean>();

  protected readonly bgColor = computed(() =>
    this.checked() ? 'var(--ds-color-brand-accent)' : 'var(--ds-surface-muted)',
  );

  protected readonly thumbLeft = computed(() =>
    this.checked() ? 'var(--ds-size-6)' : 'var(--ds-space-0)',
  );

  onClick(): void {
    this.checkedChange.emit(!this.checked());
  }
}