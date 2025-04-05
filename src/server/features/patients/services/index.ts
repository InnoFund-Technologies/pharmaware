import {PhysicianService} from "@features/patients/services/physicianService";
import {PatientService} from "@features/patients/services/patientService";

// Singleton services factory
export class PatientFactory {
   private static instance: PatientFactory;

   private readonly physicianService: PhysicianService;
   private readonly patientService: PatientService;

   private constructor() {
      this.physicianService = new PhysicianService();
      this.patientService = new PatientService();
   }

   public static getInstance(): PatientFactory {
      if (!PatientFactory.instance) {
         PatientFactory.instance = new PatientFactory();
      }
      return PatientFactory.instance;
   }

   public getPhysicianService(): PhysicianService {
      return this.physicianService;
   }

   public getPatientService(): PatientService {
      return this.patientService;
   }

}
