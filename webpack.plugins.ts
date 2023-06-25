import type IForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';
import HotModuleReplacementPlugin from "@pmmmwh/react-refresh-webpack-plugin";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const ForkTsCheckerWebpackPlugin: typeof IForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');

export const plugins = [
    new ForkTsCheckerWebpackPlugin({
        logger: 'webpack-infrastructure',
    }),
    new HotModuleReplacementPlugin(),
];
