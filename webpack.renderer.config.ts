import type {Configuration} from 'webpack';
import {rules} from './webpack.rules';
import {plugins} from './webpack.plugins';
import webpackPaths from "./webpackPaths";

rules.push({
    test: /\.css$/,
    use: [{loader: 'style-loader'}, {loader: 'css-loader'}],
});

export const rendererConfig: Configuration = {
    devtool: 'inline-source-map',
    module: {
        rules,
    },
    plugins,
    resolve: {
        alias: {
            '@renderer': webpackPaths.srcRendererPath,
        },
        extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
    },
};
