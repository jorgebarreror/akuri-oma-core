/**
 * Data: landing.data.service.ts
 * en: Data access. LOCAL mock data by default; set useMock=false to hit the api-sdk
 *     (single backend contact, no raw HttpClient).
 * es: Acceso a datos. Mock local por defecto; useMock=false usa el api-sdk.
 */
import { Injectable, inject } from '@angular/core';
import { ApiSdk } from '@shared/api-sdk';
import { LandingModel } from '../models/landing.model';

const MOCK_LANDING: LandingModel = {
  title: "CRM · Panel de clientes",
  items: [
    {
      "id": "1",
      "label": "Seguimiento de clientes en tiempo real"
    },
    {
      "id": "2",
      "label": "Alertas de oportunidades estancadas"
    },
    {
      "id": "3",
      "label": "Informes exportables por comercial"
    },
    {
      "plan": "Starter",
      "precio": "0 €",
      "usuarios": "3",
      "id": "1"
    },
    {
      "plan": "Pro",
      "precio": "49 €",
      "usuarios": "25",
      "id": "2"
    },
    {
      "plan": "Enterprise",
      "precio": "A medida",
      "usuarios": "Ilimitados",
      "id": "3"
    }
  ],
};

@Injectable()
export class LandingDataService {
  private readonly sdk = inject(ApiSdk);
  /** Switch: true = local mock, false = real backend through the api-sdk. */
  readonly useMock = true;

  async getLanding(): Promise<LandingModel> {
    if (this.useMock) {
      return Promise.resolve(MOCK_LANDING);
    }
    return this.sdk.get<LandingModel>('/landing', {});
  }
}
