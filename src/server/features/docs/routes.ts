import * as express from 'express';
import * as path from "path";
import vitePaths from "@root/vite.paths";

const router = express.Router();

// Serve all static files first
router.use('/', express.static(path.join(vitePaths.docsPath, '.vitepress/dist')));

export const docsRoutes = router;