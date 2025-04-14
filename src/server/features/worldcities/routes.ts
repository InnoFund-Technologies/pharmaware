import {Router} from 'express';
import getCountries from "@features/worldcities/controllers/getCountries";
import getCities from "@features/worldcities/controllers/getCities";
import {createCountry} from "@features/worldcities/controllers/createCountry";
import {validateCity} from "@features/worldcities/middleware/cityMiddleware";
import {validateCountry} from "@features/worldcities/middleware/countryMiddleware";
import {createCity} from "@features/worldcities/controllers/createCity";

const router = Router();

router.get('/countries', getCountries);
router.get('/cities', getCities);

router.post('/country', validateCountry, createCountry);
router.post('/city', validateCity, createCity);

export const worldCitiesRoutes = router;
