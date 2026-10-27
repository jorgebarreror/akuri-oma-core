import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { ConfirmService } from '@core/confirm/confirm.service';

/** A component that can report whether it holds unsaved changes. */
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

/**
 * unsavedChangesGuard — protects against leaving a route with UNSAVED changes. The component
 * (e.g. a form page) implements `HasUnsavedChanges`; the guard asks for confirmation through the
 * app's confirm dialog. Attach it to the edit/create routes: `canDeactivate: [unsavedChangesGuard]`.
 */
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (!component?.hasUnsavedChanges || !component.hasUnsavedChanges()) return true;
  return inject(ConfirmService).confirm({
    titleKey: 'COMMON.LEAVE_TITLE',
    messageKey: 'COMMON.LEAVE_MESSAGE',
    confirmKey: 'COMMON.LEAVE',
    tone: 'danger',
  });
};
