/** Form auth — data models (OMA business/models). */

export type FormAuthTab = 'login' | 'register';

export interface FormAuthModel {
  email: string;
  password: string;
  confirm: string;
  fullName: string;
  remember: boolean;
  terms: boolean;
}
