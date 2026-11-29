import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import {
  DsFormDateComponent,
  DsFormDateRangeComponent,
  DsFormFieldComponent,
  DsFormSelectComponent,
  DsFormTimeComponent,
  DsFormTimeRangeComponent,
  DsFormUploadComponent,
} from '../../../../components';
import type { DsFormDateRangeValue, DsFormTimeRangeValue } from '../../../../components';

/**
 * FormsMainSection — dumb section (OMA sections/).
 * Demonstrates ds-form-field with inputs in default/error/success states, plus
 * checkbox/radio/toggle/dropzone patterns (Tailwind markup, no behavior).
 */
@Component({
  selector: '[forms-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsFormFieldComponent, DsFormSelectComponent, DsFormDateComponent, DsFormDateRangeComponent, DsFormTimeComponent, DsFormTimeRangeComponent, DsFormUploadComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="forms" [title]="'SHOWCASE_FORMS.TITLE' | transloco">
      <div class="grid gap-6 rounded-2xl border border-brand-300 bg-white p-6 md:grid-cols-2 lg:grid-cols-3 dark:border-brand-800 dark:bg-gray-900">
        <ds-form-field label="Vendor RFC" hint="With homoclave, no spaces.">
          <input type="text" placeholder="NAZ990101AB1" class="h-11 w-full rounded-lg border border-brand-300 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-400 focus:shadow-focus-ring focus:outline-none dark:border-brand-800 dark:bg-gray-800 dark:text-gray-200">
        </ds-form-field>
        <ds-form-field label="Sociedad">
          <ds-form-select
            name="sociedad"
            [items]="sociedades"
            [value]="sociedad"
            [searchable]="true"
            (valueChange)="onSociedad($event)"
          />
        </ds-form-field>
        <ds-form-field label="Appointment date">
          <ds-form-date
            name="appointment"
            [value]="appointmentDate"
            (valueChange)="onAppointmentDate($event)"
          />
        </ds-form-field>
        <ds-form-field label="Appointment time" hint="Local time (CST).">
          <ds-form-time
            name="appointment-time"
            [value]="appointmentTime"
            [step]="30"
            (valueChange)="onAppointmentTime($event)"
          />
        </ds-form-field>
        <ds-form-field label="Fiscal folio (UUID)" [state]="'error'" message="The UUID must be 36 characters.">
          <input type="text" value="A1B2-C3D4" class="h-11 w-full rounded-lg border border-error-500 bg-white px-4 text-sm text-gray-800 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--ds-color-state-danger)_12%,transparent)] focus:outline-none dark:bg-gray-800 dark:text-gray-200">
        </ds-form-field>
        <ds-form-field label="Contact email" [state]="'success'" hint="Email verified.">
          <input type="email" value="pagos@proveedor.mx" class="h-11 w-full rounded-lg border border-success-500 bg-white px-4 text-sm text-gray-800 focus:outline-none dark:bg-gray-800 dark:text-gray-200">
        </ds-form-field>
        <ds-form-field label="Search">
          <div class="relative">
            <svg class="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
            <input type="text" placeholder="Folio, PO, vendor…" class="h-11 w-full rounded-lg border border-brand-300 bg-white pl-10 pr-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-400 focus:shadow-focus-ring focus:outline-none dark:border-brand-800 dark:bg-gray-800 dark:text-gray-200">
          </div>
        </ds-form-field>
        <div class="flex flex-col gap-3">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Checkbox and radio</label>
          <label class="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input type="checkbox" checked class="h-4 w-4 accent-brand-500"> Email me</label>
          <label class="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input type="radio" name="tp" checked class="h-4 w-4 accent-brand-500"> Merchandise vendor</label>
          <label class="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input type="radio" name="tp" class="h-4 w-4 accent-brand-500"> Service vendor</label>
        </div>
        <div class="flex flex-col gap-3">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Toggle</label>
          <div class="flex items-center gap-3">
            <div class="relative h-6 w-11 rounded-full bg-brand-500"><div class="absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-white shadow-theme-sm"></div></div>
            <span class="text-sm text-gray-700 dark:text-gray-300">Active</span>
          </div>
          <div class="flex items-center gap-3">
            <div class="relative h-6 w-11 rounded-full bg-gray-200 dark:bg-gray-700"><div class="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-theme-sm"></div></div>
            <span class="text-sm text-gray-500">Inactive</span>
          </div>
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Comments</label>
          <textarea rows="3" placeholder="Delivery notes…" class="rounded-lg border border-brand-300 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-400 focus:shadow-focus-ring focus:outline-none dark:border-brand-800 dark:bg-gray-800 dark:text-gray-200"></textarea>
        </div>
        <div class="md:col-span-2 lg:col-span-3">
          <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">CFDI upload (XML + PDF)</label>
          <div class="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center hover:border-brand-400 hover:bg-brand-25 dark:border-gray-700 dark:bg-gray-800/50">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13v8"></path><path d="m8 17 4-4 4 4"></path><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path></svg>
            </div>
            <p class="text-sm font-medium text-gray-700 dark:text-gray-300">Drag your XML and PDF here, or <span class="text-brand-600 underline dark:text-brand-300">browse</span></p>
            <p class="text-xs text-gray-400">CFDI 3.3 or 4.0 · max 5 MB per file</p>
          </div>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="ranges" [title]="'SHOWCASE_FORMS.RANGES_TITLE' | transloco">
      <div class="grid gap-6 rounded-2xl border border-brand-300 bg-white p-6 md:grid-cols-2 dark:border-brand-800 dark:bg-gray-900">
        <ds-form-field label="Delivery window (dates)">
          <ds-form-date-range
            name="delivery-dates"
            [value]="dateRange"
            [clearable]="true"
            (valueChange)="onDateRange($event)"
          />
        </ds-form-field>
        <ds-form-field label="Operating hours (time)" hint="From must be before To.">
          <ds-form-time-range
            name="operating-hours"
            [value]="timeRange"
            [step]="30"
            [clearable]="true"
            (valueChange)="onTimeRange($event)"
          />
        </ds-form-field>
      </div>
    </ds-container>

    <ds-container kind="section" name="upload" [title]="'SHOWCASE_FORMS.UPLOAD_TITLE' | transloco">
      <div class="grid gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ds-form-upload
          name="cfdi"
          label="CFDI documents (XML + PDF)"
          [accept]="'.xml,.pdf'"
          [multiple]="true"
          [maxSizeMb]="5"
          [state]="'success'"
          (upload)="onUploadC($event, uploadEl)"
          #uploadEl
        />
      </div>
    </ds-container>
  `,
})
export class FormsMainSection {
  protected readonly sociedades = ['Grupo Nazan MX01', 'Nazan Servicios MX02'];
  protected sociedad = '';
  protected appointmentDate = '';
  protected appointmentTime = '';
  protected dateRange: DsFormDateRangeValue = { from: '', to: '' };
  protected timeRange: DsFormTimeRangeValue = { from: '', to: '' };

  protected onSociedad(v: string): void {
    this.sociedad = v;
  }

  protected onAppointmentDate(v: string): void {
    this.appointmentDate = v;
  }

  protected onAppointmentTime(v: string): void {
    this.appointmentTime = v;
  }

  protected onDateRange(v: DsFormDateRangeValue): void {
    this.dateRange = v;
  }

  protected onTimeRange(v: DsFormTimeRangeValue): void {
    this.timeRange = v;
  }

  protected onUploadC(file: File, el: DsFormUploadComponent): void {
    const id = `${file.name}__${file.size}`;
    // Decoupled mode: simulate async progress, then mark done.
    let pct = 0;
    const tick = (): void => {
      pct += 25;
      el.updateProgress(id, pct);
      if (pct < 100) {
        setTimeout(tick, 200);
      } else {
        el.markDone(id, { name: file.name });
      }
    };
    setTimeout(tick, 100);
  }
}