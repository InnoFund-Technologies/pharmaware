import { DrugService } from "./DrugService";
import { DosageService } from "./DosageService";
import { DrugFormService } from "./DrugFormService";
import { DrugCategoryService } from "./DrugCategoryService";
import { ManufacturerService } from "./ManufacturerService";
import {StrengthService} from "@features/drugs/services/StrengthService";

// Singleton services factory
export class ServiceFactory {
  private static instance: ServiceFactory;
  
  private readonly drugService: DrugService;
  private readonly dosageService: DosageService;
  private readonly formService: DrugFormService;
  private readonly categoryService: DrugCategoryService;
  private readonly manufacturerService: ManufacturerService;
  private readonly strengthService: StrengthService;

  private constructor() {
    this.drugService = new DrugService();
    this.dosageService = new DosageService();
    this.formService = new DrugFormService();
    this.categoryService = new DrugCategoryService();
    this.strengthService = new StrengthService();
    this.manufacturerService = new ManufacturerService();
  }

  public static getInstance(): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory();
    }
    return ServiceFactory.instance;
  }

  public getDrugService(): DrugService {
    return this.drugService;
  }

  public getDosageService(): DosageService {
    return this.dosageService;
  }

  public getFormService(): DrugFormService {
    return this.formService;
  }

  public getCategoryService(): DrugCategoryService {
    return this.categoryService;
  }

  public getStrengthService(): StrengthService {
    return this.strengthService;
  }

  public getManufacturerService(): ManufacturerService {
    return this.manufacturerService;
  }
}
