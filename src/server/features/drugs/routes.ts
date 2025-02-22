import {Router} from 'express';
import getDrugs from './controllers/getDrugs';
import {getDrugById} from "@server/features/drugs/controllers/getDrugById";
import {createDrug} from "@server/features/drugs/controllers/createDrug";
import {updateDrug} from "@server/features/drugs/controllers/updateDrug";
import {deleteDrug} from "@server/features/drugs/controllers/deleteDrug";
import {validateDrugInput} from "@server/features/drugs/middleware";
import {authMiddleware} from "@server/middleware/auth";

const router = Router();

router.get('/', getDrugs);
router.get("/:id", authMiddleware, getDrugById);
router.post("/", authMiddleware, validateDrugInput, createDrug);
router.put("/:id", authMiddleware, updateDrug);
router.delete("/:id", authMiddleware, deleteDrug);

export const drugRoutes = router;
