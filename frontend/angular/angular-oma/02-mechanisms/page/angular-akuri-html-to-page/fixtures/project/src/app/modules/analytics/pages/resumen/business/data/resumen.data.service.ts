/**
 * Data: resumen.data.service.ts
 * en: Data access. LOCAL mock data by default; set useMock=false to hit the api-sdk
 *     (single backend contact, no raw HttpClient).
 * es: Acceso a datos. Mock local por defecto; useMock=false usa el api-sdk.
 */
import { Injectable, inject } from '@angular/core';
import { ApiSdk } from '@shared/api-sdk';
import { ResumenModel } from '../models/resumen.model';

const MOCK_RESUMEN: ResumenModel = {
  title: "Analytics · Resumen",
  items: [
    {
      "id": "1",
      "label": "Sesiones: 1.204"
    },
    {
      "id": "2",
      "label": "Conversión: 3,8 %"
    },
    {
      "id": "3",
      "label": "Ingresos: 12.430 €"
    },
    {
      "cliente": "Acme",
      "mrr": "2.400 €",
      "estado": "Activo",
      "id": "1"
    },
    {
      "cliente": "Globex",
      "mrr": "1.150 €",
      "estado": "Riesgo",
      "id": "2"
    }
  ],
};

@Injectable()
export class ResumenDataService {
  private readonly sdk = inject(ApiSdk);
  /** Switch: true = local mock, false = real backend through the api-sdk. */
  readonly useMock = true;

  async getResumen(): Promise<ResumenModel> {
    if (this.useMock) {
      return Promise.resolve(MOCK_RESUMEN);
    }
    return this.sdk.get<ResumenModel>('/resumen', {});
  }
}
