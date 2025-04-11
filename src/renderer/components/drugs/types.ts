import {IDrug, IDrugStrength} from "@src/types";

export interface IFormData extends Partial<IDrug> {
   strengths?: IDrugStrength[]
}
