import type {Configuration} from "webpack";
import * as path from "path";
import {rules} from "./webpack.rules";
import {plugins} from "./webpack.plugins";
import webpackPaths from "./webpack.paths";

export const mainConfig: Configuration = {
  entry: path.join(webpackPaths.mainPath, "index.ts"),
  module: {
    rules: [
      ...rules,
      {
        test: /\.node$/,
        use: "node-loader",
      },
    ],
  },
  plugins,
  resolve: {
    alias: {
      "@features": path.join(webpackPaths.serverPath, 'features'),
      "@server": webpackPaths.serverPath,
      "@database": webpackPaths.dbPath,
      "@main": webpackPaths.mainPath,
      "@src": webpackPaths.srcPath,
      "@root": webpackPaths.rootPath,
      "@prisma/client": path.resolve(__dirname, "node_modules/@prisma/client"),
    },
    extensions: [".js", ".ts", ".jsx", ".tsx", ".css", ".json"],
  },
  // Settings to handle native modules
  externals: {
    helmet: "commonjs helmet",
    express: "commonjs express",
  },
  target: "electron-main",
  node: {
    __dirname: false,
    __filename: false,
  },
};
