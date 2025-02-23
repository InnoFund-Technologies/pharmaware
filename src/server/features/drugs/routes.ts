import {Router} from 'express';
import getDrugs from './controllers/getDrugs';
import {getDrugById} from "@features/drugs/controllers/getDrugById";
import {createDrug} from "@features/drugs/controllers/createDrug";
import {updateDrug} from "@features/drugs/controllers/updateDrug";
import {deleteDrug} from "@features/drugs/controllers/deleteDrug";
import {validateDrugInput} from "@features/drugs/middleware";
import {createDosage} from "@features/drugs/controllers/createDosage";
import getDosages from "@features/drugs/controllers/getDosages";
import {deleteDosage} from "@features/drugs/controllers/deleteDosage";
import {updateDosage} from "@features/drugs/controllers/updateDosage";

const router = Router();

router.post("/dosages/", createDosage);
router.get("/dosages/", getDosages);
router.put("/dosages/:id", validateDrugInput('drugDosageSchema'), updateDosage);
router.delete("/dosages/:id", deleteDosage);

router.post("/", validateDrugInput('drugSchema'), createDrug);
router.get('/', getDrugs);
router.get("/:id", getDrugById);
router.put("/:id", validateDrugInput('drugSchema'), updateDrug);
router.delete("/:id", deleteDrug);

export const drugRoutes = router;
