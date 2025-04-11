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
import getCategories from "@features/drugs/controllers/getCategories";
import getManufacturers from "@features/drugs/controllers/getManufacturers";
import getUnits from "@features/drugs/controllers/getUnits";
import getForms from "@features/drugs/controllers/getForms";

const router = Router();

router.post("/dosages/", createDosage);
router.get("/dosages/", getDosages);
router.patch("/dosages/:id", validateDrugInput('drugDosageSchema'), updateDosage);
router.delete("/dosages/:id", deleteDosage);

router.get("/categories", getCategories);

router.get("/manufacturers", getManufacturers);

router.get("/units", getUnits);

router.get("/forms", getForms);

router.post("/", validateDrugInput('drugCreateSchema'), createDrug);
router.get('/', getDrugs);
router.get("/:id", getDrugById);
router.patch("/:id", validateDrugInput('drugUpdateSchema'), updateDrug);
router.delete("/:id", deleteDrug);

export const drugRoutes = router;
