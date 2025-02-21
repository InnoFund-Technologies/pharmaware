import {Router} from 'express';
import getDrugs from './controllers/getDrugs';
import {getDrugById} from "@server/features/drugs/controllers/getDrugById";
import {createDrug} from "@server/features/drugs/controllers/createDrug";
import {updateDrug} from "@server/features/drugs/controllers/updateDrug";
import {deleteDrug} from "@server/features/drugs/controllers/deleteDrug";
import {validateDrugInput, validateDrugsInput} from "@server/features/drugs/middleware";
// import {validateDrug} from './middleware';

const router = Router();

router.get('/', getDrugs);
router.get("/:id", getDrugById);
router.post("/", validateDrugInput, createDrug);
router.put("/:id", updateDrug);
router.delete("/:id", deleteDrug);

export const drugRoutes = router;
