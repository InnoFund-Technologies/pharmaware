import { defineConfig } from 'vite';
import path from 'path';
import vitePaths from "./vite.paths";

// https://vitejs.dev/config
export default defineConfig({
    resolve: {
        alias: {
            "@features": path.join(vitePaths.mainPath, "features"),
            "@server": vitePaths.serverPath,
            "@database": vitePaths.dbPath,
            "@main": vitePaths.mainPath,
            "@src": vitePaths.srcPath,
            "@root": vitePaths.rootPath
        }
    }
});
