import {contextBridge, ipcRenderer} from "electron";
import {IUser} from "@src/types";

contextBridge.exposeInMainWorld("electron", {
   getServerStatus: () => ipcRenderer.invoke("get-server-status"),
   minimize: () => ipcRenderer.send("window-action", "minimize"),
   maximize: () => ipcRenderer.send("window-action", "maximize"),
   isMaximized: () => ipcRenderer.invoke("window-is-maximized"),
   close: () => ipcRenderer.send("window-action", "close"),
   getAuthToken: () => ipcRenderer.send("auth-token", "get"),
   fetch: async (url: string, options?: RequestInit) => {
      return await ipcRenderer.invoke('fetch', url, options);
   },
   auth: async (channel: 'signIn' | 'clearToken' | 'verifyToken', credentials?: {
      email: string,
      password: string
   }): Promise<{ user: IUser } | { error: string }> => {
      return await ipcRenderer.invoke('auth', channel, credentials);
   },
});
