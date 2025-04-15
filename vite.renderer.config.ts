import { defineConfig } from 'vite';
import path from 'path';
import vitePaths from "./vite.paths";
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@redux": path.join(vitePaths.rendererPath, "redux"),
            "@lib": path.join(vitePaths.rendererPath, "lib"),
            "@auth": path.join(vitePaths.rendererPath, "auth"),
            "@components": path.join(vitePaths.rendererPath, "components"),
            "@renderer": vitePaths.rendererPath,
            "@src": vitePaths.srcPath,
            '@': path.resolve(__dirname, './src'),
        }
    }
});
