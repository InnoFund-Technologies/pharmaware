import {contextBridge, ipcRenderer} from 'electron';

contextBridge.exposeInMainWorld('electron', {
    minimize: () => ipcRenderer.send('maximize'),
    close: () => ipcRenderer.send('close'),
    maximize: () => ipcRenderer.send('maximize'),
});

// window.addEventListener('DOMContentLoaded', () => {
//     const el = document.querySelector('#minimize-splash');
//     const versionEl = document.querySelector('.versionEl');
//     ipcRenderer.send('get-app-version')
//     if (el) {
//         el.addEventListener('click', () => {
//             ipcRenderer.send('minimize-splash')
//         })
//     }
//     if (versionEl) {
//         ipcRenderer.on('set-app-version', (_event, appVersion) => {
//             versionEl.innerHTML = appVersion;
//         })
//     }
// })
