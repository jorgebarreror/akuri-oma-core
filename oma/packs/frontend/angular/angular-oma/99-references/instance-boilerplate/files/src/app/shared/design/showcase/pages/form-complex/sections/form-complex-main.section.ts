import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';
import {
  DsFormActionsComponent,
  DsFormDateRangeComponent,
  DsFormFieldComponent,
  DsFormGridComponent,
  DsFormInputComponent,
  DsFormSelectComponent,
  DsFormSectionComponent,
  DsFormTextareaComponent,
  DsTabsComponent,
  type DsTabItem,
  type DsFormDateRangeValue,
} from '../../../../components';
import { FormComplexModel, FormComplexTab } from '../business/models/form-complex.model';

/**
 * FormComplexMainSection — dumb section (OMA sections/).
 * ONE `section` whose field groups are `subsection`s, shown through a TAB BAR
 * (ds-tabs): general · fiscal · delivery. Owns no business rules.
 */
@Component({
  selector: '[form-complex-main]',
  standalone: true,
  imports: [
    TranslocoPipe,
    DsContainerComponent,
    DsTabsComponent,
    DsFormSectionComponent,
    DsFormGridComponent,
    DsFormFieldComponent,
    DsFormInputComponent,
    DsFormSelectComponent,
    DsFormTextareaComponent,
    DsFormDateRangeComponent,
    DsFormActionsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="form-complex" [title]="'SHOWCASE_FORM_COMPLEX.FORM_TITLE' | transloco">
      <div class="rounded-2xl border" style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card)">
        <div class="border-b px-6 pt-4 pb-2" style="border-color: var(--ds-border-subtle)">
          <ds-tabs variant="boxed" [items]="tabs()" [activeId]="tab()" (tabChange)="onTab($event)" />
        </div>

        <form class="flex flex-col gap-8 p-6" (submit)="$event.preventDefault()">
          @switch (tab()) {
            @case ('general') {
              <ds-container kind="subsection" name="form-complex-general">
                <ds-form-section [title]="'SHOWCASE_FORM_COMPLEX.GENERAL_TITLE' | transloco"
                                 [description]="'SHOWCASE_FORM_COMPLEX.GENERAL_DESC' | transloco">
                  <ds-form-grid [cols]="2">
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.LEGAL_NAME' | transloco" [required]="true">
                      <ds-form-input type="text" [value]="model().legalName" (valueChange)="patch('legalName', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.TRADE_NAME' | transloco">
                      <ds-form-input type="text" [value]="model().tradeName" (valueChange)="patch('tradeName', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.EMAIL' | transloco" [required]="true">
                      <ds-form-input type="email" [value]="model().email" (valueChange)="patch('email', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.PHONE' | transloco">
                      <ds-form-input type="tel" [value]="model().phone" (valueChange)="patch('phone', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.WEBSITE' | transloco">
                      <ds-form-input type="url" [value]="model().website" placeholder="https://"
                                     (valueChange)="patch('website', $event)" />
                    </ds-form-field>
                  </ds-form-grid>
                </ds-form-section>
              </ds-container>
            }

            @case ('fiscal') {
              <ds-container kind="subsection" name="form-complex-fiscal">
                <ds-form-section [title]="'SHOWCASE_FORM_COMPLEX.FISCAL_TITLE' | transloco"
                                 [description]="'SHOWCASE_FORM_COMPLEX.FISCAL_DESC' | transloco">
                  <ds-form-grid [cols]="2">
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.RFC' | transloco" [required]="true" hint="12–13 chars, with homoclave.">
                      <ds-form-input type="text" [value]="model().rfc" placeholder="NAZ990101AB1"
                                     (valueChange)="patch('rfc', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.TAX_REGIME' | transloco">
                      <ds-form-select name="regime" [items]="regimes" [value]="model().taxRegime"
                                      [searchable]="true" (valueChange)="patch('taxRegime', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.CFDI_USE' | transloco">
                      <ds-form-select name="cfdi" [items]="cfdiUses" [value]="model().cfdiUse"
                                      (valueChange)="patch('cfdiUse', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.ZIP' | transloco">
                      <ds-form-input type="text" [value]="model().zip" placeholder="01000"
                                     (valueChange)="patch('zip', $event)" />
                    </ds-form-field>
                  </ds-form-grid>
                </ds-form-section>
              </ds-container>
            }

            @case ('delivery') {
              <ds-container kind="subsection" name="form-complex-delivery">
                <ds-form-section [title]="'SHOWCASE_FORM_COMPLEX.DELIVERY_TITLE' | transloco"
                                 [description]="'SHOWCASE_FORM_COMPLEX.DELIVERY_DESC' | transloco">
                  <ds-form-grid [cols]="2">
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.ADDRESS' | transloco">
                      <ds-form-input type="text" [value]="model().address" (valueChange)="patch('address', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.CITY' | transloco">
                      <ds-form-input type="text" [value]="model().city" (valueChange)="patch('city', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.STATE' | transloco">
                      <ds-form-select name="state" [items]="states" [value]="model().state"
                                      (valueChange)="patch('state', $event)" />
                    </ds-form-field>
                    <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.WINDOW' | transloco">
                      <ds-form-date-range name="window" [value]="window()" [clearable]="true"
                                          (valueChange)="onWindow($event)" />
                    </ds-form-field>
                    <div class="sm:col-span-2">
                      <ds-form-field [label]="'SHOWCASE_FORM_COMPLEX.NOTES' | transloco">
                        <ds-form-textarea [value]="model().notes" [rows]="3"
                                          (valueChange)="patch('notes', $event)" />
                      </ds-form-field>
                    </div>
                  </ds-form-grid>
                </ds-form-section>
              </ds-container>
            }
          }

          <ds-container kind="subsection" name="form-complex-actions">
            <ds-form-actions
              [valid]="valid()"
              [submitLabel]="'SHOWCASE_FORM_COMPLEX.SUBMIT' | transloco"
              [showCancel]="true"
              [showReset]="true"
              [cancelLabel]="'SHOWCASE_FORM_COMPLEX.CANCEL' | transloco"
              [resetLabel]="'SHOWCASE_FORM_COMPLEX.RESET' | transloco"
              (submit)="submit()"
              (cancel)="submit()"
              (reset)="reset()" />
          </ds-container>
        </form>
      </div>
    </ds-container>
  `,
})
export class FormComplexMainSection {
  private readonly i18n = inject(TranslocoService);

  protected readonly regimes = ['601 General de Ley Personas Morales', '612 Personas Físicas con Actividades Empresariales', '626 Régimen Simplificado de Confianza'];
  protected readonly cfdiUses = ['G01 Adquisición de mercancías', 'G03 Gastos en general', 'P01 Por definir'];
  protected readonly states = ['Ciudad de México', 'Jalisco', 'Nuevo León', 'Yucatán'];

  protected readonly tab = signal<FormComplexTab>('general');
  protected readonly tabs = computed<DsTabItem[]>(() => [
    { id: 'general', label: this.i18n.translate('SHOWCASE_FORM_COMPLEX.TAB_GENERAL'), icon: 'home' },
    { id: 'fiscal', label: this.i18n.translate('SHOWCASE_FORM_COMPLEX.TAB_FISCAL'), icon: 'file-text' },
    { id: 'delivery', label: this.i18n.translate('SHOWCASE_FORM_COMPLEX.TAB_DELIVERY'), icon: 'truck' },
  ]);

  protected readonly model = signal<FormComplexModel>({
    legalName: '', tradeName: '', email: '', phone: '', website: '',
    rfc: '', taxRegime: '', cfdiUse: '', zip: '',
    address: '', city: '', state: '', deliveryFrom: '', deliveryTo: '', notes: '',
  });
  protected readonly window = signal<DsFormDateRangeValue | null>(null);

  protected onTab(id: string): void {
    this.tab.set(id as FormComplexTab);
  }

  protected onWindow(v: DsFormDateRangeValue): void {
    this.window.set(v);
  }

  protected patch<K extends keyof FormComplexModel>(key: K, value: FormComplexModel[K]): void {
    this.model.update((m) => ({ ...m, [key]: value }));
  }

  protected valid(): boolean {
    const m = this.model();
    return !!m.legalName && !!m.email && !!m.rfc;
  }

  protected submit(): void {
    // Showcase only.
  }

  protected reset(): void {
    this.model.set({ legalName: '', tradeName: '', email: '', phone: '', website: '', rfc: '', taxRegime: '', cfdiUse: '', zip: '', address: '', city: '', state: '', deliveryFrom: '', deliveryTo: '', notes: '' });
    this.window.set(null);
    this.tab.set('general');
  }
}
