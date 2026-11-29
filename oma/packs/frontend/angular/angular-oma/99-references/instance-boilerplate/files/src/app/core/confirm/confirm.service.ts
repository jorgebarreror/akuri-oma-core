import { Injectable, signal } from '@angular/core';

/** A confirmation request; labels are i18n KEYS (the host translates them). */
export interface ConfirmRequest {
  titleKey: string;
  messageKey: string;
  confirmKey?: string;
  cancelKey?: string;
  tone?: 'danger' | 'primary';
}

interface ConfirmState extends ConfirmRequest {
  resolve: (value: boolean) => void;
}

/**
 * ConfirmService — the app's confirm DIALOG seam. `confirm()` returns a Promise<boolean>; the
 * single host (`app-confirm-host`, rendered at the app root) paints it. Pages never build their
 * own modal: `if (await confirm.confirm({...})) { ... }`.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly _current = signal<ConfirmState | null>(null);
  readonly current = this._current.asReadonly();

  confirm(request: ConfirmRequest): Promise<boolean> {
    return new Promise((resolve) => this._current.set({ ...request, resolve }));
  }

  resolve(value: boolean): void {
    const current = this._current();
    if (!current) return;
    current.resolve(value);
    this._current.set(null);
  }
}
