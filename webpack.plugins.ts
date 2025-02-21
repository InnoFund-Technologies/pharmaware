import type IForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import Dotenv from "dotenv-webpack";
import CopyPlugin from "copy-webpack-plugin";
import * as  path from "path";
import webpackPaths from "./webpack.paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const ForkTsCheckerWebpackPlugin: typeof IForkTsCheckerWebpackPlugin = require("fork-ts-checker-webpack-plugin");

const platform = process.platform; // 'win32', 'darwin', 'linux', etc.
const queryEngine =
  platform === "win32"
    ? "query-engine-windows.exe"
    : platform === "darwin"
      ? "query-engine-darwin"
      : "query-engine-linux";

export const plugins = [
    new ForkTsCheckerWebpackPlugin({
        logger: "webpack-infrastructure",
    }),
    new Dotenv({
        path: path.resolve(__dirname, ".env"),
    }),
    new CopyPlugin({
        patterns: [
            // {
            //     from: path.resolve(
            //       __dirname,
            //       `node_modules/.prisma/client/${queryEngine}`
            //     ),
            //     to: path.resolve(__dirname, `.webpack/main/${queryEngine}`),
            // },
            {
                from: path.resolve(
                  __dirname,
                  'node_modules/.prisma/client/query_engine-windows.dll.node'
                ),
                to: path.resolve(__dirname, '.webpack/main/query_engine-windows.dll.node'),
            },
            {
                from: path.resolve(webpackPaths.serverPath, "features/email/templates"),
                to: path.resolve(__dirname, ".webpack/main/templates"),
                globOptions: {
                    dot: true,
                    ignore: ["**/.DS_Store"],
                },
                noErrorOnMissing: true,
            },
        ],
    }),
];
