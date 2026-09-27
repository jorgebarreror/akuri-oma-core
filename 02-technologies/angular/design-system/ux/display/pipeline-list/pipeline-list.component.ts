import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type UxPipelineTone = 'brand' | 'info' | 'success' | 'warning' | 'danger';

export interface UxPipelineStage {
  id: string;
  label: string;
  count: number;
  /** 0–100. When omitted, derived from count / total. */
  percent?: number;
  tone?: UxPipelineTone;
  status?: 'completed' | 'active' | 'inactive';
}

const STAGE_COLOR: Record<UxPipelineTone, string> = {
  brand: 'var(--ds-color-brand-primary)',
  info: 'var(--ds-color-state-info)',
  success: 'var(--ds-color-state-success)',
  warning: 'var(--ds-color-state-warning)',
  danger: 'var(--ds-color-state-danger)',
};

/**
 * ux-pipeline-list — dashboard pipeline/funnel with per-stage progress.
 * Card header + one row per stage: label, count, progress bar (stage.percent
 * or derived from count/total) and % value. Replaces the hand-rolled funnels
 * (invesbiz sources, invesagent pipeline, orderer inspection pipeline,
 * invesmarket transaction progress).
 */
@Component({
  selector: 'ux-pipeline-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-pl' },
  template: `
    <header class="ux-pl__header">
      <div class="ux-pl__titles">
        <h3 class="ux-pl__title">{{ title() }}</h3>
        @if (subtitle()) { <p class="ux-pl__subtitle">{{ subtitle() }}</p> }
      </div>
      <div class="ux-pl__actions">
        <ng-content select="[header]"/>
        @if (showTotal()) {
          <span class="ux-pl__total">{{ total() }} {{ unit() }}</span>
        }
      </div>
    </header>
    <div class="ux-pl__list">
      @for (stage of stages(); track stage.id) {
        <button type="button" class="ux-pl__row" [class.ux-pl__row--clickable]="clickable()"
                [disabled]="!clickable() || null" (click)="stageClick.emit(stage)">
          <span class="ux-pl__top">
            <span class="ux-pl__label">{{ stage.label }}</span>
            <span class="ux-pl__count">
              <b>{{ stage.count }}</b>
              <span class="ux-pl__pct">{{ percentOf(stage) }}%</span>
            </span>
          </span>
          <span class="ux-pl__track">
            <span class="ux-pl__fill" [style.width.%]="percentOf(stage)"
                  [style.background]="stageColor(stage)"></span>
          </span>
        </button>
      } @empty {
        <p class="ux-pl__empty">{{ emptyLabel() }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex; flex-direction: column;
      background: var(--ds-component-card-bg); color: var(--ds-component-card-on);
      border: 1px solid var(--ds-component-card-border);
      border-radius: var(--ds-component-card-radius);
      box-shadow: var(--ds-component-card-shadow);
      font-family: var(--ds-font-sans);
    }
    .ux-pl__header {
      display: flex; align-items: center; justify-content: space-between;
      gap: var(--ds-space-3); padding: var(--ds-space-4) var(--ds-space-5); flex-shrink: 0;
    }
    .ux-pl__titles { min-width: 0; }
    .ux-pl__title { font-size: var(--ds-text-heading-3); font-weight: var(--ds-font-weight-semibold); color: var(--ds-component-card-on); margin: 0; }
    .ux-pl__subtitle { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; margin-top: var(--ds-space-0-5); }
    .ux-pl__actions { display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0; }
    .ux-pl__total { font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-semibold); color: var(--ds-text-muted); }
    .ux-pl__list { flex: 1; display: flex; flex-direction: column; gap: var(--ds-space-2); padding: 0 var(--ds-space-5) var(--ds-space-4); }
    .ux-pl__row {
      display: flex; flex-direction: column; gap: var(--ds-space-1);
      width: 100%; padding: 0; border: none; background: transparent; cursor: default;
      font-family: inherit;
    }
    .ux-pl__row--clickable { cursor: pointer; }
    .ux-pl__row[disabled] { opacity: 1; }
    .ux-pl__top { display: flex; align-items: center; justify-content: space-between; gap: var(--ds-space-2); }
    .ux-pl__label { font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-medium); color: var(--ds-component-card-on); }
    .ux-pl__count { display: inline-flex; align-items: center; gap: var(--ds-space-2); font-size: var(--ds-text-small); color: var(--ds-component-card-on); }
    .ux-pl__pct { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-pl__track { height: var(--ds-size-1-5); border-radius: var(--ds-radius-full); background: var(--ds-surface-muted); overflow: hidden; }
    .ux-pl__fill { display: block; height: 100%; border-radius: var(--ds-radius-full); transition: width var(--ds-duration-normal) var(--ds-ease-standard); }
    .ux-pl__empty { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; padding: var(--ds-space-3) 0; }
  `,
})
export class UxPipelineListComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly stages = input.required<UxPipelineStage[]>();
  readonly unit = input('total');
  readonly showTotal = input(true);
  readonly clickable = input(false);
  readonly emptyLabel = input('—');

  readonly stageClick = output<UxPipelineStage>();

  protected readonly total = computed(() =>
    this.stages().reduce((sum, s) => sum + (Number.isFinite(s.count) ? s.count : 0), 0),
  );

  protected percentOf(stage: UxPipelineStage): number {
    if (stage.percent != null && Number.isFinite(stage.percent)) {
      return Math.min(100, Math.max(0, Math.round(stage.percent)));
    }
    const total = this.total();
    if (total <= 0) return 0;
    return Math.min(100, Math.max(0, Math.round((stage.count / total) * 100)));
  }

  protected stageColor(stage: UxPipelineStage): string {
    return STAGE_COLOR[(stage.tone ?? 'brand')];
  }
}