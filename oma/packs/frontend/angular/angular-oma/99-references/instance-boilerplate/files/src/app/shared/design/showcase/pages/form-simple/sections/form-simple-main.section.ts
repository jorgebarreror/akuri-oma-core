import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';
import {
  DsFormActionsComponent,
  DsFormCheckboxComponent,
  DsFormFieldComponent,
  DsFormGridComponent,
  DsFormInputComponent,
  DsFormSectionComponent,
  DsFormSelectComponent,
  DsFormSwitchComponent,
  DsFormTextareaComponent,
} from '../../../../components';
import { FormSimpleModel } from '../business/models/form-simple.model';

/**
 * FormSimpleMainSection — dumb section (OMA sections/).
 * ONE `section` holding the form; each field group is a `subsection`
 * (identity · company · preferences), laid out with ds-form-grid.
 */
@Component({
  selector: '[form-simple-main]',
  standalone: true,
  imports: [
    TranslocoPipe,
    DsContainerComponent,
    DsFormSectionComponent,
    DsFormGridComponent,
    DsFormFieldComponent,
    DsFormInputComponent,
    DsFormSelectComponent,
    DsFormTextareaComponent,
    DsFormCheckboxComponent,
    DsFormSwitchComponent,
    DsFormActionsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="form-simple" [title]="'SHOWCASE_FORM_SIMPLE.FORM_TITLE' | transloco">
      <form
        class="flex flex-col gap-8 rounded-2xl border p-6"
        style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card)"
        (submit)="$event.preventDefault()">

        <!-- subsection 1 — identity -->
        <ds-container kind="subsection" name="form-simple-identity">
          <ds-form-section
            [title]="'SHOWCASE_FORM_SIMPLE.IDENTITY_TITLE' | transloco"
            [description]="'SHOWCASE_FORM_SIMPLE.IDENTITY_DESC' | transloco">
            <ds-form-grid [cols]="2">
              <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.NAME' | transloco" [required]="true">
                <ds-form-input type="text" [value]="model().name" placeholder="Ana Torres"
                               (valueChange)="patch('name', $event)" />
              </ds-form-field>
              <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.EMAIL' | transloco" [required]="true"
                             hint="name@company.com">
                <ds-form-input type="email" [value]="model().email" placeholder="ana@acme.io"
                               (valueChange)="patch('email', $event)" />
              </ds-form-field>
              <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.PHONE' | transloco">
                <ds-form-input type="tel" [value]="model().phone" placeholder="+52 55 0000 0000"
                               (valueChange)="patch('phone', $event)" />
              </ds-form-field>
            </ds-form-grid>
          </ds-form-section>
        </ds-container>

        <!-- subsection 2 — company -->
        <ds-container kind="subsection" name="form-simple-company">
          <ds-form-section [title]="'SHOWCASE_FORM_SIMPLE.COMPANY_TITLE' | transloco">
            <ds-form-grid [cols]="2">
              <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.COMPANY' | transloco">
                <ds-form-input type="text" [value]="model().company" placeholder="Acme S.A."
                               (valueChange)="patch('company', $event)" />
              </ds-form-field>
              <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.ROLE' | transloco">
                <ds-form-select name="role" [items]="roles" [value]="model().role"
                                (valueChange)="patch('role', $event)" />
              </ds-form-field>
              <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.COUNTRY' | transloco">
                <ds-form-select name="country" [items]="countries" [value]="model().country"
                                [searchable]="true" (valueChange)="patch('country', $event)" />
              </ds-form-field>
            </ds-form-grid>
          </ds-form-section>
        </ds-container>

        <!-- subsection 3 — preferences -->
        <ds-container kind="subsection" name="form-simple-preferences">
          <ds-form-section [title]="'SHOWCASE_FORM_SIMPLE.PREFS_TITLE' | transloco">
            <ds-form-grid [cols]="2">
              <ds-form-switch [checked]="model().subscribe" (checkedChange)="patch('subscribe', $event)">
                {{ 'SHOWCASE_FORM_SIMPLE.SUBSCRIBE' | transloco }}
              </ds-form-switch>
              <ds-form-checkbox [checked]="model().terms" (checkedChange)="patch('terms', $event)">
                {{ 'SHOWCASE_FORM_SIMPLE.TERMS' | transloco }}
              </ds-form-checkbox>
              <div class="sm:col-span-2">
                <ds-form-field [label]="'SHOWCASE_FORM_SIMPLE.NOTES' | transloco">
                  <ds-form-textarea [value]="model().notes" [rows]="3"
                                    placeholder="Additional details…"
                                    (valueChange)="patch('notes', $event)" />
                </ds-form-field>
              </div>
            </ds-form-grid>
          </ds-form-section>
        </ds-container>

        <ds-container kind="subsection" name="form-simple-actions">
          <ds-form-actions
            [valid]="valid()"
            [submitLabel]="'SHOWCASE_FORM_SIMPLE.SUBMIT' | transloco"
            [showCancel]="true"
            [cancelLabel]="'SHOWCASE_FORM_SIMPLE.CANCEL' | transloco"
            (submit)="submit()"
            (cancel)="reset()" />
        </ds-container>
      </form>
    </ds-container>
  `,
})
export class FormSimpleMainSection {
  protected readonly roles = ['Buyer', 'Finance', 'Operations', 'Admin'];
  protected readonly countries = ['Mexico', 'United States', 'Spain', 'Colombia', 'Chile'];

  protected readonly model = signal<FormSimpleModel>({
    name: '', email: '', phone: '', company: '', role: '', country: '',
    subscribe: true, terms: false, notes: '',
  });

  protected patch<K extends keyof FormSimpleModel>(key: K, value: FormSimpleModel[K]): void {
    this.model.update((m) => ({ ...m, [key]: value }));
  }

  protected valid(): boolean {
    const m = this.model();
    return !!m.name && !!m.email && m.terms;
  }

  protected submit(): void {
    // Showcase only — a real page would dispatch through the state service.
  }

  protected reset(): void {
    this.model.set({ name: '', email: '', phone: '', company: '', role: '', country: '', subscribe: true, terms: false, notes: '' });
  }
}
