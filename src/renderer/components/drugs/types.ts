import {IDrug, IDrugStrength} from "@src/types";

export interface IFormData extends Partial<IDrug> {
   categoryIds: number[];
   manufacturerIds: number[];
   formIds: number[];
   strengths?: IDrugStrength[]
}
