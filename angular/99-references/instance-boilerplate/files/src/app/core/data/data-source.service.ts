import { Injectable, inject, signal } from '@angular/core';
import { type DataOrigin, type IDataSourceService } from '@shared/design/system';
import { StorageService } from '@core/storage/storage.service';

/**
 * DataSourceService — the app's GLOBAL data origin (api-sdk ⇄ business mock).
 *
 * Exposed through the design system's `DATA_SOURCE_SERVICE` seam so the FAB can toggle it, and
 * read by every page's `business/data/*.data.service.ts` to pick the adapter. Persisted through
 * the STORAGE PORT (localStorage web / Capacitor Preferences native). Defaults to `mock`.
 */
@Injectable({ providedIn: 'root' })
export class DataSourceService implements IDataSourceService {
  private readonly storage = inject(StorageService);

  private static readonly KEY = 'app_data_origin';

  readonly origin = signal<DataOrigin>(this.read());

  setOrigin(origin: DataOrigin): void {
    this.origin.set(origin);
    this.storage.set(DataSourceService.KEY, origin);
  }

  toggle(): void {
    this.setOrigin(this.origin() === 'mock' ? 'api' : 'mock');
  }

  private read(): DataOrigin {
    return this.storage.get(DataSourceService.KEY) === 'api' ? 'api' : 'mock';
  }
}
