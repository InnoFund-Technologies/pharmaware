import * as express from 'express';
import * as path from "path";
import webpackPaths from "@root/webpack.paths";

const router = express.Router();

router.get('/docs', express.static(path.join(webpackPaths.docsPath, 'build')));


export const docsRoutes = router;
