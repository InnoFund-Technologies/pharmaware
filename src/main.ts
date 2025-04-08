import {app, BrowserWindow, ipcMain, nativeTheme} from 'electron';
import path from 'node:path';
import 'dotenv';
import started from 'electron-squirrel-startup';
import fetchApi from "@main/fetchApi";
import {clearToken, refreshToken, signIn, verifyToken} from "@main/auth";
import {installExtension, REDUX_DEVTOOLS} from 'electron-devtools-installer';

declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
declare const MAIN_WINDOW_VITE_NAME: string;

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
   app.quit();
}

const createWindow = async () => {
   // Create the browser window.
   const mainWindow = new BrowserWindow({
      width: 1024,
      height: 728,
      minWidth: 1024,
      minHeight: 728,
      frame: false,
      webPreferences: {
         preload: path.join(__dirname, 'preload.js'),
      },
   });

   // and load the index.html of the app.
   if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
      await mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
   } else {
      await mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
   }

   if (process.env.NODE_ENV === 'development') {
      try {
         installExtension(REDUX_DEVTOOLS).then((s) => {
            console.log('Redux DevTools installed successfully', s);
         });

      } catch (err) {
         console.log('Error installing Redux DevTools: ', err);
      }
   }

   // Open the DevTools.
   mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', createWindow);

/**
 * Event listeners...
 */

// screen resize and restoration
ipcMain.on("window-action", (event, action) => {
   const window = BrowserWindow.fromWebContents(event.sender);
   if (!window) return;

   switch (action) {
      case "minimize":
         window.minimize();
         break;
      case "maximize":
         if (window.isMaximized()) window.unmaximize();
         else window.maximize();
         break;
      case "close":
         window.close();
         break;
   }
});

ipcMain.handle("window-is-maximized", (event) => {
   const window = BrowserWindow.fromWebContents(event.sender);
   if (!window) return;
   return window.isMaximized()
});


// API handler
ipcMain.handle("fetch", fetchApi);

// auth handler
ipcMain.handle("auth", (_: unknown, action: 'sign-in' | 'clear-token' | 'verify-token' | 'refresh-token', data: {
   email: string,
   password: string
}) => {
   switch (action) {
      case "sign-in":
         return signIn(data);
      case "verify-token":
         return verifyToken();
      case "refresh-token":
         return refreshToken();
      case "clear-token":
      default:
         return clearToken();
   }
})


// * get/set theme mode

ipcMain.on("set-themeMode", (_, mode: "system" | "light" | "dark") => {
   nativeTheme.themeSource = mode;
});

ipcMain.on("get-app-version", (event) => {
   event.reply("set-app-version", process.env.npm_package_version);
});

ipcMain.on("get-themeMode", async (event, channel: "set-themeMode") => {
   event.reply(channel, nativeTheme.themeSource);
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
   if (process.platform !== 'darwin') {
      app.quit();
   }
});

app.on('activate', async () => {
   // On OS X it's common to re-create a window in the app when the
   // dock icon is clicked and there are no other windows open.
   if (BrowserWindow.getAllWindows().length === 0) {
      await createWindow();
   }
});