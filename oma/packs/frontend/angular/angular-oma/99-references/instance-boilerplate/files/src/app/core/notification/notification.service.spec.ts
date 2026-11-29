import { describe, expect, it } from 'vitest';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  it('pushes a notification (deferred) and dismisses it', async () => {
    const svc = new NotificationService();
    svc.danger('NOTIFY.SERVER');
    await new Promise((r) => setTimeout(r, 0));
    expect(svc.items().length).toBe(1);
    expect(svc.items()[0].tone).toBe('danger');
    svc.dismiss(svc.items()[0].id);
    expect(svc.items().length).toBe(0);
  });

  it('caps the visible list at 4', async () => {
    const svc = new NotificationService();
    for (let i = 0; i < 8; i++) svc.info('x');
    await new Promise((r) => setTimeout(r, 0));
    expect(svc.items().length).toBe(4);
  });
});
