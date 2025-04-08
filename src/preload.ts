import {contextBridge, ipcRenderer} from "electron";
import {IUser} from "@src/types";

contextBridge.exposeInMainWorld("electron", {
   getServerStatus: () => ipcRenderer.invoke("get-server-status"),
   minimize: () => ipcRenderer.send("window-action", "minimize"),
   maximize: () => ipcRenderer.send("window-action", "maximize"),
   isMaximized: () => ipcRenderer.invoke("window-is-maximized"),
   close: () => ipcRenderer.send("window-action", "close"),
   fetch: async (url: string, options?: RequestInit) => {
      try {
         // Forward fetch requests to dashboard process
         const response = await ipcRenderer.invoke('fetch', url, options);

         // Convert the response to a structure similar to fetch Response
         return {
            ok: response.ok,
            status: response.status,
            statusText: response.statusText,
            headers: new Headers(response.headers),
            json: async () => response.data,
            text: async () => JSON.stringify(response.data),
         };
      } catch (error) {
         console.error('Fetch error in preload:', error);
         throw error;
      }
   },
   auth: async (channel: 'sign-in' | 'clear-token' | 'verify-token', credentials?: {
      email: string,
      password: string
   }): Promise<{ user: IUser } | { error: string }> => {
      return await ipcRenderer.invoke('auth', channel, credentials);
   },
});