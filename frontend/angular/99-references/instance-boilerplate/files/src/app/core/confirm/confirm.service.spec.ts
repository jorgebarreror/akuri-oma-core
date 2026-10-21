import { describe, expect, it } from 'vitest';
import { ConfirmService } from './confirm.service';

describe('ConfirmService', () => {
  it('exposes the request and resolves true', async () => {
    const svc = new ConfirmService();
    const promise = svc.confirm({ titleKey: 'T', messageKey: 'M', tone: 'danger' });
    expect(svc.current()?.titleKey).toBe('T');
    expect(svc.current()?.tone).toBe('danger');
    svc.resolve(true);
    await expect(promise).resolves.toBe(true);
    expect(svc.current()).toBeNull();
  });

  it('resolves false when cancelled', async () => {
    const svc = new ConfirmService();
    const promise = svc.confirm({ titleKey: 'T', messageKey: 'M' });
    svc.resolve(false);
    await expect(promise).resolves.toBe(false);
  });
});
