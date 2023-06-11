// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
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
    if (el) {
        el.addEventListener('click', () => {
            return ipcRenderer.send('minimize-splash')
        })
    }
})
