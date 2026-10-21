/** Form complex — data models (OMA business/models). */

export type FormComplexTab = 'general' | 'fiscal' | 'delivery';

export interface FormComplexModel {
  legalName: string;
  tradeName: string;
  email: string;
  phone: string;
  website: string;
  rfc: string;
  taxRegime: string;
  cfdiUse: string;
  zip: string;
  address: string;
  city: string;
  state: string;
  deliveryFrom: string;
  deliveryTo: string;
  notes: string;
}
