import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';
import {
  DsFormActionsComponent,
  DsFormCheckboxComponent,
  DsFormFieldComponent,
  DsFormInputComponent,
  DsFormSectionComponent,
  DsFormSwitchComponent,
  DsTabsComponent,
  type DsTabItem,
} from '../../../../components';
import { FormAuthModel, FormAuthTab } from '../business/models/form-auth.model';

/**
 * FormAuthMainSection — dumb section (OMA sections/).
 * ONE `section` (login / register) with a `subsection` per mode, toggled by a TAB BAR.
 */
@Component({
  selector: '[form-auth-main]',
  standalone: true,
  imports: [
    TranslocoPipe,
    DsContainerComponent,
    DsTabsComponent,
    DsFormSectionComponent,
    DsFormFieldComponent,
    DsFormInputComponent,
    DsFormCheckboxComponent,
    DsFormSwitchComponent,
    DsFormActionsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="form-auth" [title]="'SHOWCASE_FORM_AUTH.FORM_TITLE' | transloco">
      <div class="rounded-2xl border p-6" style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card)">
        <ds-tabs variant="boxed" [items]="tabs()" [activeId]="tab()" (tabChange)="onTab($event)" />

        <form class="mt-6 flex flex-col gap-6" (submit)="$event.preventDefault()">
          @switch (tab()) {
            @case ('login') {
              <ds-container kind="subsection" name="form-auth-login">
                <ds-form-section [title]="'SHOWCASE_FORM_AUTH.LOGIN_TITLE' | transloco"
                                 [description]="'SHOWCASE_FORM_AUTH.LOGIN_DESC' | transloco">
                  <ds-form-field [label]="'SHOWCASE_FORM_AUTH.EMAIL' | transloco" [required]="true">
                    <ds-form-input type="email" autocomplete="email" [value]="model().email"
                                   placeholder="you@company.com" (valueChange)="patch('email', $event)" />
                  </ds-form-field>
                  <ds-form-field [label]="'SHOWCASE_FORM_AUTH.PASSWORD' | transloco" [required]="true">
                    <ds-form-input type="password" autocomplete="current-password" [value]="model().password"
                                   (valueChange)="patch('password', $event)" />
                  </ds-form-field>
                  <div class="flex items-center justify-between">
                    <ds-form-switch [checked]="model().remember" (checkedChange)="patch('remember', $event)">
                      {{ 'SHOWCASE_FORM_AUTH.REMEMBER' | transloco }}
                    </ds-form-switch>
                    <a href="#" class="text-sm font-medium" style="color: var(--ds-color-brand-primary-500)">
                      {{ 'SHOWCASE_FORM_AUTH.FORGOT' | transloco }}
                    </a>
                  </div>
                  <ds-form-actions [valid]="loginValid()"
                                   [submitLabel]="'SHOWCASE_FORM_AUTH.SIGN_IN' | transloco"
                                   (submit)="submit()" />
                </ds-form-section>
              </ds-container>
            }

            @case ('register') {
              <ds-container kind="subsection" name="form-auth-register">
                <ds-form-section [title]="'SHOWCASE_FORM_AUTH.REGISTER_TITLE' | transloco"
                                 [description]="'SHOWCASE_FORM_AUTH.REGISTER_DESC' | transloco">
                  <ds-form-field [label]="'SHOWCASE_FORM_AUTH.FULL_NAME' | transloco" [required]="true">
                    <ds-form-input type="text" autocomplete="name" [value]="model().fullName"
                                   (valueChange)="patch('fullName', $event)" />
                  </ds-form-field>
                  <ds-form-field [label]="'SHOWCASE_FORM_AUTH.EMAIL' | transloco" [required]="true">
                    <ds-form-input type="email" autocomplete="email" [value]="model().email"
                                   (valueChange)="patch('email', $event)" />
                  </ds-form-field>
                  <ds-form-field [label]="'SHOWCASE_FORM_AUTH.PASSWORD' | transloco" [required]="true"
                                 hint="Min 8 chars, 1 number.">
                    <ds-form-input type="password" autocomplete="new-password" [value]="model().password"
                                   (valueChange)="patch('password', $event)" />
                  </ds-form-field>
                  <ds-form-field [label]="'SHOWCASE_FORM_AUTH.CONFIRM' | transloco" [required]="true"
                                 [state]="confirmState()"
                                 [message]="'SHOWCASE_FORM_AUTH.CONFIRM_MISMATCH' | transloco">
                    <ds-form-input type="password" autocomplete="new-password" [value]="model().confirm"
                                   (valueChange)="patch('confirm', $event)" />
                  </ds-form-field>
                  <ds-form-checkbox [checked]="model().terms" (checkedChange)="patch('terms', $event)">
                    {{ 'SHOWCASE_FORM_AUTH.TERMS' | transloco }}
                  </ds-form-checkbox>
                  <ds-form-actions [valid]="registerValid()"
                                   [submitLabel]="'SHOWCASE_FORM_AUTH.CREATE_ACCOUNT' | transloco"
                                   (submit)="submit()" />
                </ds-form-section>
              </ds-container>
            }
          }
        </form>
      </div>
    </ds-container>
  `,
})
export class FormAuthMainSection {
  private readonly i18n = inject(TranslocoService);

  protected readonly tab = signal<FormAuthTab>('login');
  protected readonly tabs = computed<DsTabItem[]>(() => [
    { id: 'login', label: this.i18n.translate('SHOWCASE_FORM_AUTH.TAB_LOGIN'), icon: 'key' },
    { id: 'register', label: this.i18n.translate('SHOWCASE_FORM_AUTH.TAB_REGISTER'), icon: 'user' },
  ]);

  protected readonly model = signal<FormAuthModel>({
    email: '', password: '', confirm: '', fullName: '', remember: false, terms: false,
  });

  protected onTab(id: string): void {
    this.tab.set(id as FormAuthTab);
  }

  protected patch<K extends keyof FormAuthModel>(key: K, value: FormAuthModel[K]): void {
    this.model.update((m) => ({ ...m, [key]: value }));
  }

  protected loginValid(): boolean {
    const m = this.model();
    return !!m.email && !!m.password;
  }

  protected registerValid(): boolean {
    const m = this.model();
    return !!m.fullName && !!m.email && m.password.length >= 8 && m.password === m.confirm && m.terms;
  }

  protected confirmState(): 'default' | 'error' {
    const m = this.model();
    return m.confirm && m.confirm !== m.password ? 'error' : 'default';
  }

  protected submit(): void {
    // Showcase only.
  }
}
