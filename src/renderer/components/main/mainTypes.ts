import { IDrug } from '../../redux/drugsReducer';
import { Patient } from '../../redux/patientsReducer';

export interface Page {
  pageName: string;
  url?: string;
  action?: string;
  command?: boolean;
  group?: string;
  page?: string;
}

export type Data = Partial<Page> & Partial<Drug> & Partial<Patient>;

export type SearchBy = 'page' | 'all' | 'drug' | 'patient';
