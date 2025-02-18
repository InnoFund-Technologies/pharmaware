import {join} from 'path';

const srcPath = join(__dirname, 'src');
const mainPath = join(srcPath, 'main');
const serverPath = join(mainPath, 'server');
const rendererPath = join(srcPath, 'renderer');
const splashPath = join(srcPath, 'splash');

export default {
    srcPath,
    mainPath,
    serverPath,
    rendererPath,
    splashPath,
};