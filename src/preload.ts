import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electron", {
  getServerStatus: () => ipcRenderer.invoke("get-server-status"),
  minimize: () => ipcRenderer.send("window-action", "minimize"),
  maximize: () => ipcRenderer.send("window-action", "maximize"),
  isMaximized: () => ipcRenderer.invoke("window-is-maximized"),
  close: () => ipcRenderer.send("window-action", "close"),
  getAuthToken: () => ipcRenderer.send("auth-token", "get"),
  setAuthToken: (token: string) =>
    ipcRenderer.invoke("auth-token", "set", token),
  fetch: async (endpoint: string, data?: Record<string, unknown>) => {
    const [channel, url] = endpoint.split("-");
    return await ipcRenderer.invoke(channel, url, data);
  },
});
