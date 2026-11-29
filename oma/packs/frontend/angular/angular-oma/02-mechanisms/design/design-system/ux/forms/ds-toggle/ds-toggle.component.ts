import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';

/**
 * OMA Toggle Switch — reusable switch with design system colors.
 *
 * Active state:  var(--ds-color-accent) (gold)
 * Inactive:      var(--ds-bg-button-dimmed) (gray)
 * Thumb:         white with shadow
 *
 * Usage:
 *   <ds-toggle [checked]="settings().iconStripOpen"
 *               (checkedChange)="update('iconStripOpen', $event)"></ds-toggle>
 */
@Component({
  selector: 'ds-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative inline-flex items-center cursor-pointer',
    role: 'switch',
    '[attr.aria-checked]': 'checked()',
    '(click)': 'onClick()',
  },
  template: `
    <div class="w-10 h-5 rounded-full transition-all duration-200"
         [style.background]="bgColor()">
      <span class="block w-4 h-4 bg-white rounded-full transition-all duration-200 shadow-sm"
            [style.margin-left]="thumbLeft()"
            [style.margin-top]="'2px'"></span>
    </div>
  `,
})
export class DsToggleComponent {
  readonly checked = input(false);
  readonly checkedChange = output<boolean>();

  protected readonly bgColor = computed(() =>
    this.checked() ? 'var(--ds-color-accent)' : 'var(--ds-bg-button-dimmed)',
  );

  protected readonly thumbLeft = computed(() =>
    this.checked() ? '20px' : '2px',
  );

  /** Called from host click */
  onClick(): void {
    this.checkedChange.emit(!this.checked());
  }
}