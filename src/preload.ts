/* eslint-disable @typescript-eslint/no-explicit-any */
import {contextBridge, ipcRenderer, IpcRendererEvent} from 'electron';

contextBridge.exposeInMainWorld('electron', {
    sendMessage(channel: string, args?: any) {
        ipcRenderer.send(channel, args);
    },
    on(channel: string, func: (...args: unknown[]) => void) {
        const subscription = (_event: IpcRendererEvent, ...args: unknown[]) =>
            func(...args);
        ipcRenderer.on(channel, subscription);

        return () => ipcRenderer.removeListener(channel, subscription);
    },
    once(channel: string, func: (...args: any[]) => void) {
        ipcRenderer.once(channel, (_event, ...args) => func(...args));
    },
});

window.addEventListener('DOMContentLoaded', () => {
    const el = document.querySelector('#minimize-splash');
    const versionEl = document.querySelector('.versionEl');
    ipcRenderer.send('get-app-version')
    if (el) {
        el.addEventListener('click', () => {
            ipcRenderer.send('minimize-splash')
        })
    }
    if (versionEl) {
        ipcRenderer.on('set-app-version', (_event, appVersion) => {
            versionEl.innerHTML = appVersion;
        })
    }
})
