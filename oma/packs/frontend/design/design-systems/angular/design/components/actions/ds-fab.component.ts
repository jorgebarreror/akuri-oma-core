import { ChangeDetectionStrategy, Component, inject, signal, OnInit, Optional } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ThemeService, FabService, DsInspectorService, LEVEL_KEYS } from '../../system';
import { LANGUAGE_SERVICE, type ILanguageService } from '../../system';
import { DESIGN_SYSTEM_SERVICE } from '../../system';
import { DATA_SOURCE_SERVICE } from '../../system';
import { DsContainerKind, DS_CONTAINER_KINDS, PlaneId } from '../../system';
import { DsNotificationService, type DsNotificationTone } from '../../system';
import { DsNotificationComponent } from '../feedback/notification/notification.component';

/** Per-level button model: canonical kind + transloco label + design-mode dot. */
interface LevelButton {
  kind: DsContainerKind;
  labelKey: string;
  dot: string;
}

const LEVEL_LABELS: Readonly<Record<DsContainerKind, string>> = {
  display: 'DS.FAB.DISPLAY',
  page: 'DS.FAB.PAGE',
  area: 'DS.FAB.AREAS',
  row: 'DS.FAB.ROWS',
  block: 'DS.FAB.BLOCKS',
  section: 'DS.FAB.SECTIONS',
  subsection: 'DS.FAB.SUBSECTIONS',
  content: 'DS.FAB.CONTENT',
};

const LEVEL_DOTS: Readonly<Record<DsContainerKind, string>> = {
  display: 'var(--ds-designmode-level-display)',
  page: 'var(--ds-designmode-page-border)',
  area: 'var(--ds-designmode-level-area)',
  row: 'var(--ds-designmode-level-row)',
  block: 'var(--ds-designmode-level-block)',
  section: 'var(--ds-designmode-level-section)',
  subsection: 'var(--ds-designmode-level-subsection)',
  content: 'var(--ds-designmode-level-content)',
};

/** The canonical levels in order — the FAB renders exactly these, no more.
 *  `content` is EXCLUDED: it keeps its dedicated toggle below (innermost block
 *  level with hide-until-marked semantics, not a plain level button). */
const LEVEL_BUTTONS: readonly LevelButton[] = DS_CONTAINER_KINDS
  .filter((kind) => kind !== 'content')
  .map((kind) => ({
    kind, labelKey: LEVEL_LABELS[kind], dot: LEVEL_DOTS[kind],
  }));

@Component({
  selector: 'ds-fab',
  standalone: true,
  imports: [TranslocoPipe, DsNotificationComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (notif(); as n) {
      <div class="ds-fab__banner">
        <ds-notification [tone]="alertTone(n.tone)" (dismissed)="dismiss()">
          {{ n.message }}
        </ds-notification>
      </div>
    }

    @if (fabSvc.fabVisible()) {
      <button class="ds-fab__trigger" (click)="togglePanel()" [title]="'DS.FAB.TITLE' | transloco" [attr.aria-expanded]="panelOpen()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
        </svg>
      </button>

      @if (panelOpen()) {
        <div class="ds-fab__backdrop" (click)="togglePanel()"></div>
        <div class="ds-fab__panel ds-fab__panel--animate-in">
          <div class="ds-fab__header">
            <span class="ds-fab__title">{{ 'DS.FAB.TITLE' | transloco }}</span>
            <span class="ds-fab__hotkey">{{ 'DS.FAB.HOTKEY' | transloco }}</span>
            <button class="ds-fab__close" (click)="togglePanel()" [attr.aria-label]="'DS.FAB.CLOSE' | transloco">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="ds-fab__grid">
            <div class="ds-fab__col">
              <div class="ds-fab__col-title">{{ 'DS.FAB.THEME' | transloco }}</div>
              <div class="ds-fab__toggle">
                <button [class.active]="themeSvc.themeMode() === 'light'" (click)="setMode('light')">{{ 'DS.FAB.LIGHT' | transloco }}</button>
                <button [class.active]="themeSvc.themeMode() === 'dark'" (click)="setMode('dark')">{{ 'DS.FAB.DARK' | transloco }}</button>
              </div>

              @if (langSvc) {
              <div class="ds-fab__col-title">{{ 'DS.FAB.LANGUAGE' | transloco }}</div>
              <div class="ds-fab__toggle">
                <button (click)="langSvc.toggle()" class="ds-fab__toggle--lang">
                  @if (langSvc.activeLang() === 'en') { <span>🇺🇸 EN</span> } @else { <span>🇪🇸 ES</span> }
                </button>
              </div>
              }

              @if (dataSvc) {
              <div class="ds-fab__col-title">{{ 'DS.FAB.DATA' | transloco }}</div>
              <div class="ds-fab__toggle">
                <button [class.active]="dataSvc.origin() === 'api'" (click)="dataSvc.setOrigin('api')">{{ 'DS.FAB.DATA_API' | transloco }}</button>
                <button [class.active]="dataSvc.origin() === 'mock'" (click)="dataSvc.setOrigin('mock')">{{ 'DS.FAB.DATA_MOCK' | transloco }}</button>
              </div>
              }

              <div class="ds-fab__col-title">{{ 'DS.FAB.DESIGN_MODE' | transloco }}</div>
              <div class="ds-fab__toggle">
                <button [class.active]="fabSvc.designMode()" (click)="fabSvc.toggleDesignMode()">
                  {{ fabSvc.designMode() ? ('DS.FAB.ON' | transloco) : ('DS.FAB.OFF' | transloco) }}
                </button>
              </div>

              <div class="ds-fab__col-title">{{ 'DS.FAB.PLANE' | transloco }}</div>
              <div class="ds-fab__toggle">
                <button [class.active]="fabSvc.activePlane() === 'layout'" (click)="fabSvc.setActivePlane('layout')">{{ 'DS.FAB.LAYOUT' | transloco }}</button>
                <button [class.active]="fabSvc.activePlane() === 'page'" (click)="fabSvc.setActivePlane('page')">{{ 'DS.FAB.PAGE' | transloco }}</button>
                <button [class.active]="fabSvc.activePlane() === 'both'" (click)="fabSvc.setActivePlane('both')">{{ 'DS.FAB.BOTH' | transloco }}</button>
              </div>

              <div class="ds-fab__col-title">{{ 'DS.FAB.GLOBALS' | transloco }}</div>
              <div class="ds-fab__toggle ds-fab__toggle--stack">
                <button [class.active]="insp().showColors" (click)="fabSvc.toggleColors()" style="width:100%; font-size:10px;">
                  {{ insp().showColors ? '✓' : '○' }} {{ 'DS.FAB.WITH_COLORS' | transloco }}
                </button>
                <button [class.active]="insp().showErrors" (click)="fabSvc.toggleErrors()" style="width:100%; font-size:10px;">
                  {{ insp().showErrors ? '✓' : '○' }} {{ 'DS.FAB.ERRORS' | transloco }}
                </button>
              </div>

              <div class="ds-fab__col-title">{{ 'DS.FAB.NOTIFICATIONS' | transloco }}</div>
              <div class="ds-fab__toggle ds-fab__toggle--stack">
                <button (click)="notifyInfo()" style="width:100%; font-size:10px;"
                        [class.ds-fab__notif--info]="true">
                  <span class="ds-fab__dot" style="background: var(--ds-color-state-info)"></span>
                  {{ 'DS.FAB.INFO' | transloco }}
                </button>
                <button (click)="notifyWarning()" style="width:100%; font-size:10px;"
                        [class.ds-fab__notif--warning]="true">
                  <span class="ds-fab__dot" style="background: var(--ds-color-state-warning)"></span>
                  {{ 'DS.FAB.WARNING' | transloco }}
                </button>
                <button (click)="notifyError()" style="width:100%; font-size:10px;"
                        [class.ds-fab__notif--error]="true">
                  <span class="ds-fab__dot" style="background: var(--ds-color-state-danger)"></span>
                  {{ 'DS.FAB.ERROR' | transloco }}
                </button>
                <button (click)="notifySuccess()" style="width:100%; font-size:10px;"
                        [class.ds-fab__notif--success]="true">
                  <span class="ds-fab__dot" style="background: var(--ds-color-state-success)"></span>
                  {{ 'DS.FAB.SUCCESS' | transloco }}
                </button>
              </div>
            </div>

            <div class="ds-fab__col ds-fab__col--inspector">
              @if (dsSvc) {
              <div class="ds-fab__col-title">{{ 'DS.FAB.DESIGN_SYSTEM' | transloco }}</div>
              <div class="ds-fab__ds">
                <select class="ds-fab__select" [value]="dsSvc.activeId()" (change)="onDesignSystem($event)"
                        [attr.aria-label]="'DS.FAB.DESIGN_SYSTEM' | transloco">
                  @for (sys of dsSvc.options(); track sys.id) {
                    <option [value]="sys.id">{{ sys.name }}</option>
                  }
                </select>
                <div class="ds-fab__ds-preview" aria-hidden="true">
                  <span class="ds-fab__ds-dot" style="background: var(--ds-color-brand-primary)"></span>
                  <span class="ds-fab__ds-dot" style="background: var(--ds-color-brand-accent)"></span>
                  <span class="ds-fab__ds-dot" style="background: var(--ds-color-brand-contrast)"></span>
                  <span class="ds-fab__ds-dot" style="background: var(--ds-color-brand-dark)"></span>
                  <span class="ds-fab__ds-dot" style="background: var(--ds-color-state-success)"></span>
                  <span class="ds-fab__ds-dot" style="background: var(--ds-color-state-danger)"></span>
                </div>
              </div>
              }

              <div class="ds-fab__col-title">{{ 'DS.FAB.INSPECTOR' | transloco }}</div>

              @if (fabSvc.activePlane() === 'both') {
                <ng-container *ngTemplateOutlet="planeBlock; context: { $implicit: 'layout' }" />
                <ng-container *ngTemplateOutlet="planeBlock; context: { $implicit: 'page' }" />
              } @else {
                <ng-container *ngTemplateOutlet="planeBlock; context: { $implicit: fabSvc.activePlane() }" />
              }
            </div>
          </div>

          <ng-template #planeBlock let-plane>
            <div class="ds-fab__plane">
              <button class="ds-fab__plane-name" [class.ds-fab__plane-name--layout]="plane === 'layout'"
                      [class.ds-fab__plane-name--page]="plane === 'page'"
                      (click)="togglePlaneSection(plane)"
                      [attr.aria-expanded]="planeSectionOpen(plane)">
                <span class="ds-fab__plane-caret">{{ planeSectionOpen(plane) ? '▾' : '▸' }}</span>
                {{ (plane === 'layout' ? 'DS.FAB.LAYOUT' : 'DS.FAB.PAGE') | transloco }}
              </button>
              @if (planeSectionOpen(plane)) {
              <div class="ds-fab__toggle ds-fab__toggle--stack">
                @for (btn of levelButtonsFor(plane); track btn.kind) {
                <button [class.active]="planeLevel(plane, btn.kind)" (click)="fabSvc.toggleLevel(plane, btn.kind)" style="width:100%; font-size:10px;">
                  <span class="ds-fab__dot" [style.background]="btn.dot"></span>
                  {{ planeLevel(plane, btn.kind) ? '✓' : '○' }} {{ btn.labelKey | transloco }}
                </button>
                }
                <button [class.active]="planeContent(plane)" (click)="fabSvc.toggleContent(plane)" style="width:100%; font-size:10px;">
                  <span class="ds-fab__dot" style="background: var(--ds-designmode-muted)"></span>
                  {{ planeContent(plane) ? '✓' : '○' }} {{ 'DS.FAB.CONTENT' | transloco }}
                </button>
              </div>
              }
            </div>
          </ng-template>

          <div class="ds-fab__footer">{{ themeSvc.themeMode() === 'dark' ? ('DS.FAB.THEME_MODE_DARK' | transloco) : ('DS.FAB.THEME_MODE_LIGHT' | transloco) }}</div>
        </div>
      }
    }
  `,
  host: { '(document:keydown.control.shift.f)': 'onHotkeyToggle($event)' },
  styles: [`
    .ds-fab__trigger {
      position: fixed; bottom: 6rem; right: 1.5rem; z-index: var(--ds-z-fab);
      display: flex; align-items: center; justify-content: center;
      width: 48px; height: 48px; border-radius: var(--ds-radius-full);
      border: 1px solid var(--ds-designmode-fab-border);
      background: var(--ds-designmode-fab-bg); color: var(--ds-designmode-fab-on);
      box-shadow: var(--ds-designmode-fab-shadow); cursor: pointer;
      transition: transform 0.2s ease;
    }
    .ds-fab__trigger:hover { transform: scale(1.1); background: var(--ds-designmode-fab-hover); color: var(--ds-designmode-fab-hover-on); }
    .ds-fab__backdrop { position: fixed; inset: 0; z-index: var(--ds-z-fab); background: transparent; }
    .ds-fab__panel {
      position: fixed; bottom: 5.5rem; right: 1.5rem; z-index: var(--ds-z-fab);
      width: 384px; background: var(--ds-designmode-inspector-bg);
      border: 1px solid var(--ds-designmode-inspector-border); border-radius: var(--ds-designmode-inspector-radius);
      box-shadow: var(--ds-shadow-lg); overflow-y: auto; max-height: 80vh;
      color: var(--ds-designmode-inspector-on);
    }
    @keyframes dsFabPanelIn {
      from { opacity: 0; transform: translateY(12px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .ds-fab__panel--animate-in { animation: dsFabPanelIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
    .ds-fab__header { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px 10px; }
    .ds-fab__title { font-size: 14px; font-weight: 700; color: var(--ds-designmode-inspector-on); flex: 1; }
    .ds-fab__hotkey { font-size: 9px; color: var(--ds-designmode-inspector-on); background: var(--ds-designmode-control-bg); padding: 2px 6px; border-radius: 4px; margin-right: 8px; }
    .ds-fab__grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 0; }
    .ds-fab__col { padding: 4px 10px 10px; }
    .ds-fab__col:first-child { border-right: 1px solid var(--ds-designmode-inspector-border); }
    .ds-fab__col-title { font-size: 10px; font-weight: 700; color: var(--ds-designmode-inspector-on); text-transform: uppercase; letter-spacing: 0.05em; padding: 8px 4px 4px; }
    .ds-fab__plane { margin-bottom: 4px; }
    .ds-fab__plane-name {
      width: 100%; text-align: left;
      font-size: 9px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
      padding: 3px 6px; margin-bottom: 3px; border-radius: 5px;
      border: none; cursor: pointer; font-family: inherit;
      color: var(--ds-designmode-inspector-on); background: var(--ds-designmode-control-border);
      display: flex; align-items: center; gap: 4px;
    }
    .ds-fab__plane-name:hover { filter: brightness(1.15); }
    .ds-fab__plane-caret { font-size: 8px; line-height: 1; opacity: 0.8; }
    .ds-fab__plane-name--layout { color: var(--ds-designmode-level-area); }
    .ds-fab__plane-name--page { color: var(--ds-designmode-level-section); }
    .ds-fab__plane-name--globals { color: var(--ds-designmode-inspector-on); }
    .ds-fab__close { background: none; border: none; cursor: pointer; color: var(--ds-designmode-inspector-on); padding: 4px; border-radius: 6px; display: flex; }
    .ds-fab__close:hover { background: var(--ds-designmode-control-bg); }
    .ds-fab__toggle { display: flex; gap: 3px; margin: 0 0 6px; padding: 2px; background: var(--ds-designmode-control-bg); border: 1px solid var(--ds-designmode-control-border); border-radius: 8px; }
    .ds-fab__toggle--stack { flex-direction: column; gap: 2px; background: var(--ds-designmode-control-bg); padding: 3px; border-radius: 8px; }
    .ds-fab__toggle button {
      flex: 1; padding: 4px 8px; border: none; border-radius: 6px;
      background: transparent; color: var(--ds-designmode-inspector-on); font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .ds-fab__toggle button:hover { background: var(--ds-designmode-control-border); color: var(--ds-designmode-inspector-on); }
    .ds-fab__toggle button.active { background: var(--ds-designmode-fab-active); color: var(--ds-designmode-fab-active-on); }
    .ds-fab__toggle--lang {
      flex: 1; padding: 5px 8px; border: none; border-radius: 6px;
      background: var(--ds-designmode-control-bg); color: var(--ds-designmode-inspector-on); cursor: pointer;
      font-size: 11px; font-weight: 600; box-shadow: 0 1px 2px color-mix(in oklab, var(--ds-color-black) 8%, transparent);
    }
    .ds-fab__ds { display: flex; flex-direction: column; gap: 6px; margin: 0 0 8px; }
    .ds-fab__select {
      width: 100%; padding: 5px 8px; border-radius: 6px; font-family: inherit;
      border: 1px solid var(--ds-designmode-control-border);
      background: var(--ds-designmode-control-bg); color: var(--ds-designmode-inspector-on);
      font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .ds-fab__select:hover { filter: brightness(1.12); }
    .ds-fab__ds-preview { display: flex; gap: 4px; }
    .ds-fab__ds-dot {
      display: inline-block; width: 14px; height: 14px; border-radius: 4px;
      border: 1px solid var(--ds-designmode-control-border);
    }
    .ds-fab__toast {
      position: fixed; bottom: 6.5rem; right: 1.5rem; z-index: calc(var(--ds-z-fab) + 1);
      display: flex; align-items: center; gap: 8px;
      max-width: 340px; padding: 8px 12px; border-radius: 8px;
      background: var(--ds-color-design-neutral-900); color: var(--ds-color-design-neutral-50);
      border: 1px solid var(--ds-designmode-control-border); box-shadow: var(--ds-shadow-lg);
      font-size: 11px; cursor: pointer;
      animation: dsFabPanelIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .ds-fab__toast-tag { font-size: 10px; font-weight: 700; }
    .ds-fab__toast--info .ds-fab__toast-tag { color: var(--ds-color-state-info, var(--ds-color-brand-accent)); }
    .ds-fab__toast--warning .ds-fab__toast-tag { color: var(--ds-color-state-warning-400); }
    .ds-fab__toast--error .ds-fab__toast-tag { color: var(--ds-color-state-danger-400); }
    .ds-fab__toast--warning { border-color: var(--ds-color-state-warning-400); }
    .ds-fab__toast--error { border-color: var(--ds-color-state-danger-400); }
    .ds-fab__notif--info { color: var(--ds-color-state-info); }
    .ds-fab__notif--warning { color: var(--ds-color-state-warning); }
    .ds-fab__notif--error { color: var(--ds-color-state-danger); }
    .ds-fab__notif--success { color: var(--ds-color-state-success); }
    .ds-fab__dot {
      display: inline-block; width: 10px; height: 10px; border-radius: 50%;
      margin-right: 4px; flex-shrink: 0; border: 1px solid var(--ds-designmode-control-border);
    }
    .ds-fab__footer {
      padding: 8px 16px; font-size: 10px; color: var(--ds-designmode-inspector-on);
      text-align: center; border-top: 1px solid var(--ds-designmode-inspector-border);
    }
    .ds-fab__banner {
      position: fixed; top: 1rem; left: 50%; transform: translateX(-50%);
      z-index: calc(var(--ds-z-fab) + 1); width: min(560px, calc(100vw - 2rem));
    }
  `],
})
export class DsFabComponent implements OnInit {
  /** Design-tool state (designMode, inspector overlays, FAB visibility). */
  protected readonly fabSvc = inject(FabService);
  /** External theme service — the FAB only consumes light/dark from it. */
  protected readonly themeSvc = inject(ThemeService);
  /** Overlay engine — instantiating it HERE boots the inspector lifecycle. */
  protected readonly inspectorSvc = inject(DsInspectorService);
  protected readonly notifSvc = inject(DsNotificationService);
  protected readonly transloco = inject(TranslocoService);
  @Optional() protected readonly langSvc = inject(LANGUAGE_SERVICE, { optional: true });
  @Optional() protected readonly dsSvc = inject(DESIGN_SYSTEM_SERVICE, { optional: true });
  @Optional() protected readonly dataSvc = inject(DATA_SOURCE_SERVICE, { optional: true });
  protected readonly panelOpen = signal(false);

  protected readonly notif = this.notifSvc.active;

  protected alertTone(tone: DsNotificationTone): 'info' | 'success' | 'warning' | 'danger' {
    return tone === 'error' ? 'danger' : tone === 'success' ? 'success' : tone === 'warning' ? 'warning' : 'info';
  }

  protected dismiss(): void {
    this.notifSvc.clear();
  }

  ngOnInit(): void {
    if (!this.themeSvc.themeMode()) {
      this.themeSvc.toggleTheme();
    }
  }

  protected notify(tone: 'info' | 'warning' | 'error' | 'success', message: string): void {
    this.notifSvc.notify(tone, message);
  }

  protected notifyInfo(): void { this.notify('info', this.transloco.translate('DS.FAB.NOTIF_INFO')); }
  protected notifyWarning(): void { this.notify('warning', this.transloco.translate('DS.FAB.NOTIF_WARNING')); }
  protected notifyError(): void { this.notify('error', this.transloco.translate('DS.FAB.NOTIF_ERROR')); }
  protected notifySuccess(): void { this.notify('success', this.transloco.translate('DS.FAB.NOTIF_SUCCESS')); }

  protected onHotkeyToggle(event: Event): void {
    event.preventDefault();
    this.fabSvc.toggleFabVisibility?.();
  }

  /** Open/close the design panel. The panel IS the design-mode entry point:
   *  opening it turns design mode ON (fresh inspector), closing it turns it OFF. */
  togglePanel(): void {
    const opening = !this.panelOpen();
    this.panelOpen.set(opening);
    if (this.fabSvc.designMode() !== opening) this.fabSvc.toggleDesignMode();
  }

  setMode(mode: 'light' | 'dark'): void {
    this.themeSvc.themeMode.set(mode);
  }

  /** Select a design-system configuration (the token source is re-applied). */
  protected onDesignSystem(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    this.dsSvc?.setActive(id);
  }

  protected insp() { return this.fabSvc.inspector(); }

  /** Collapsible FAB inspector sections (LAYOUT, PAGE, globals). Start expanded. */
  protected readonly planeSections = signal<Record<'layout' | 'page' | 'globals', boolean>>({
    layout: true, page: true, globals: true,
  });

  protected planeSectionOpen(section: 'layout' | 'page' | 'globals'): boolean { return this.planeSections()[section]; }
  protected togglePlaneSection(section: 'layout' | 'page' | 'globals'): void {
    this.planeSections.update(s => ({ ...s, [section]: !s[section] }));
  }

  /** Per-plane per-level active state (independent for layout and page). Every
   *  level is a canonical ds-container kind (page 1 … subsection 5) — no special cases. */
  protected planeLevel(plane: PlaneId, level: DsContainerKind): boolean {
    const p = this.insp();
    const planePrefs = plane === 'layout' ? p.layout : p.page;
    return !!planePrefs[LEVEL_KEYS[level]];
  }

  /** Per-plane CONTENT toggle (everything that is NOT a container). */
  protected planeContent(plane: PlaneId): boolean {
    const p = this.insp();
    const planePrefs = plane === 'layout' ? p.layout : p.page;
    return !!planePrefs.showContent;
  }

  /** The five canonical levels as FAB buttons (page 1 … subsection 5). */
  protected readonly levelButtons = LEVEL_BUTTONS;

  /** Level buttons per plane: `display` (10) is LAYOUT-ONLY (the layout root
   *  wrapping the router-outlet) and `page` (20) is PAGE-ONLY (the routed page
   *  canvas). So the layout section offers display → content and the page
   *  section offers page → content. */
  protected levelButtonsFor(plane: PlaneId): readonly LevelButton[] {
    if (plane === 'page') {
      return LEVEL_BUTTONS.filter((btn) => btn.kind !== 'display');
    }
    return LEVEL_BUTTONS.filter((btn) => btn.kind !== 'page');
  }
}