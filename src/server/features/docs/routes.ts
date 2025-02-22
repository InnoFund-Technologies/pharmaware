import * as express from 'express';
import * as path from "path";
import webpackPaths from "@root/webpack.paths";

const router = express.Router();

// Serve all static files first
router.use('/', express.static(path.join(webpackPaths.docsPath, '.vitepress/dist')));

export const docsRoutes = router;