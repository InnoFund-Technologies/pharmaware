import {join} from 'path';
import Dotenv from 'dotenv-webpack'
import type {Configuration} from 'webpack';
import webpackPaths from './webpackPaths';

import {rules} from './webpack.rules';

export const mainConfig: Configuration = {
    /**
     * This is the main entry point for your application, it's the first file
     * that runs in the main process.
     */
    entry: [join(webpackPaths.srcMainPath, 'main.ts')],
    // Put your normal webpack config below here
    module: {
        rules,
    },
    plugins: [
        new Dotenv(),
    ],
    resolve: {
        extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.json'],
    },
};
