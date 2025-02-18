import type { Configuration } from "webpack";
import path from "path";

import { rules } from "./webpack.rules";
import { plugins } from "./webpack.plugins";
import webpackPaths from "./webpack.paths";

rules.push({
  test: /\.css$/,
  use: [{ loader: "style-loader" }, { loader: "css-loader" }],
});

export const rendererConfig: Configuration = {
  module: {
    rules,
  },
  plugins,
  resolve: {
    alias: {
      "@redux/*": path.join(webpackPaths.rendererPath, "redux"),
      "@auth/*": path.join(webpackPaths.rendererPath, "auth"),
      "@lib/*": path.join(webpackPaths.rendererPath, "lib"),
      "@components/*": path.join(webpackPaths.rendererPath, "components"),
      "@renderer": webpackPaths.rendererPath,
      "@main": webpackPaths.mainPath,
      "@src": webpackPaths.srcPath,
    },
    extensions: [".js", ".ts", ".jsx", ".tsx", ".css"],
  },
};
