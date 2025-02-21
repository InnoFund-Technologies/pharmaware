import {join} from 'path';

const rootPath = __dirname;
const docsPath = join(rootPath, 'docs')
const srcPath = join(rootPath, 'src');
const mainPath = join(srcPath, 'main');
const serverPath = join(mainPath, 'server');
const rendererPath = join(srcPath, 'renderer');
const splashPath = join(srcPath, 'splash');

export default {
  docsPath,
  rootPath,
  srcPath,
  mainPath,
  serverPath,
  rendererPath,
  splashPath,
};