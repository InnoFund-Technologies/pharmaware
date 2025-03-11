import type IForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";
import * as  path from "path";
import webpackPaths from "./webpack.paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const ForkTsCheckerWebpackPlugin: typeof IForkTsCheckerWebpackPlugin = require("fork-ts-checker-webpack-plugin");

export const plugins = [
    new ForkTsCheckerWebpackPlugin({
        logger: "webpack-infrastructure",
    }),
    new CopyPlugin({
        patterns: [
            // {
            //     from: path.resolve(
            //       __dirname,
            //       `node_modules/.prisma/client/${queryEngine}`
            //     ),
            //     to: path.resolve(__dirname, `.webpack/dashboard/${queryEngine}`),
            // },
            {
                from: path.resolve(
                  __dirname,
                  'node_modules/.prisma/client/libquery_engine-debian-openssl-3.0.x.so.node'
                ),
                to: path.resolve(__dirname, '.webpack/dashboard/libquery_engine-debian-openssl-3.0.x.so.node'),
            },
            {
                from: path.resolve(webpackPaths.serverPath, "features/email/templates"),
                to: path.resolve(__dirname, ".webpack/dashboard/templates"),
                globOptions: {
                    dot: true,
                    ignore: ["**/.DS_Store"],
                },
                noErrorOnMissing: true,
            },
        ],
    }),
];
