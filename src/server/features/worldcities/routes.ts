import {Router} from 'express';
import getCountries from "@features/worldcities/controllers/getCountries";
import getCities from "@features/worldcities/controllers/getCities";
import {createCountry} from "@features/worldcities/controllers/createCountry";
import {validateCity} from "@features/worldcities/middleware/cityMiddleware";
import {validateCountry} from "@features/worldcities/middleware/countryMiddleware";
import {createCity} from "@features/worldcities/controllers/createCity";
import {requireRole} from "@server/middleware/auth";

const router = Router();

const canEditPlaces = requireRole("Manager", "Admin");

router.get('/countries', getCountries);
router.get('/cities', getCities);

router.post('/country', canEditPlaces, validateCountry, createCountry);
router.post('/city', canEditPlaces, validateCity, createCity);

export const worldCitiesRoutes = router;
