import { Injectable, inject } from '@angular/core';
import { UxDataService } from '../data/ux.data.service';

/**
 * UxStateService — OMA business/state. Thin read-only façade over the demo data.
 * Showcase has no live state; sections read these values directly.
 */
@Injectable()
export class UxStateService {
  private readonly data = inject(UxDataService);

  get kpis() { return this.data.kpis; }
  get chartCategories() { return this.data.chartCategories; }
  get chartSeries() { return this.data.chartSeries; }
  get recent() { return this.data.recent; }
  get agenda() { return this.data.agenda; }
  get timeline() { return this.data.timeline; }
  get columns() { return this.data.columns; }
  get rows() { return this.data.rows; }
  get progress() { return this.data.progress; }
  get property() { return this.data.property; }
  get quickActions() { return this.data.quickActions; }
  get alerts() { return this.data.alerts; }
  get pipelineStages() { return this.data.pipelineStages; }
  get donutTotal() { return this.data.donutTotal; }
  get donutSegments() { return this.data.donutSegments; }
  get barData() { return this.data.barData; }
}