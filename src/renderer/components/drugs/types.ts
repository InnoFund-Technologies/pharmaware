import {IDrug, IDrugStrength} from "@src/types";

export interface IFormData extends Partial<IDrug> {
   manufacturerIds: number[];
   formIds: number[];
   strengths?: IDrugStrength[]
}
