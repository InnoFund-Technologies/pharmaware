import {join} from 'path';

const srcPath = join(__dirname, 'src');
const srcMainPath = join(srcPath, 'main');
const srcRendererPath = join(srcPath, 'renderer');

export default {
    srcPath,
    srcMainPath,
    srcRendererPath
};