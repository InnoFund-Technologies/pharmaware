import {app, BrowserWindow, dialog, ipcMain, nativeTheme} from "electron";
import {ExpressServer} from "./server";
import {startServer} from "@server/automator";

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;
declare const SPLASH_SCREEN_WEBPACK_ENTRY: string;

let mainWindow: BrowserWindow;
let splashScreen: BrowserWindow | null = null;
let serverReady = false;

// Exit if running in Squirrel startup
if (require("electron-squirrel-startup")) {
    app.quit();
}

const expressServer = new ExpressServer();

startServer(expressServer).then(() => {
    serverReady = true;
});

// Creating the splash screen window
app.on("ready", () => {
    if (!serverReady) {
        splashScreen = new BrowserWindow({
            width: 900,
            height: 535,
            center: true,
            paintWhenInitiallyHidden: true,
            title: "Application is currently initializing...",
            frame: false,
            maximizable: false,
            resizable: false,
            webPreferences: {
                preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
            },
        });
    }
    return splashScreen?.loadFile(SPLASH_SCREEN_WEBPACK_ENTRY);
});

// minimize splash screen

ipcMain.on("minimize-splash", () => {
    if (splashScreen?.isMinimized()) {
        splashScreen.restore();
    } else {
        splashScreen?.minimize();
    }
});

/**
 * Main window for the application
 */
const createWindow = async () => {
    // Create the browser window.
    mainWindow = new BrowserWindow({
        width: 1024,
        height: 728,
        minWidth: 1024,
        minHeight: 728,
        show: false,
        frame: false,
        webPreferences: {
            preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
        },
    });

    // and load the index.html of the app.
    mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY).then(console.log);

    mainWindow.on("ready-to-show", () => {
        if (serverReady) {
            if (splashScreen) splashScreen.close();
            if (mainWindow) mainWindow.show();
        }
    });

    if (process.env.NODE_ENV === "development") {
        mainWindow.webContents.openDevTools();
    }
    // Open the DevTools.
    mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on("ready", createWindow);

/**
 * Event listeners...
 */

// event listeners from Renderer process
ipcMain.on("get-directory", async (event: Electron.IpcMainEvent) => {
    const result = await dialog.showOpenDialog(mainWindow, {
        properties: ["openDirectory"],
    });
    return event.reply("set-directory", result.filePaths);
});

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

ipcMain.handle("window-is-maximized", () => {
    return mainWindow?.isMaximized();
});

const cleanUrl = (baseUrl: string, url: string): string => {
    // Ensure baseUrl ends with a single slash and url starts without a slash
    const normalizedBaseUrl = baseUrl.replace(/\/+$/, ""); // Remove trailing slashes
    const normalizedUrl = url.replace(/^\/+/, ""); // Remove leading slashes

    // Combine baseUrl and url, then replace multiple slashes with a single slash
    return `${normalizedBaseUrl}/${normalizedUrl}`.replace(/\/+/g, "/");
};

// Create handler
ipcMain.handle("action", async (_, url, data) => {
    try {
        const baseUrl = `http://localhost:${expressServer.port}/api`;
        const fullUrl = cleanUrl(baseUrl, url);

        const response = await fetch(fullUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error in ipcMain action handler:", error);
        throw error;
    }
});

// Update handler
ipcMain.handle("read", async (_, url) => {
    try {
        // Add the protocol to the URL
        const baseUrl = `http://localhost:${expressServer.port}/api`;
        const fullUrl = cleanUrl(baseUrl, url);

        console.log("Attempting to fetch from:", fullUrl); // Helpful for debugging

        const response = await fetch(fullUrl, {
            method: "GET",
        });

        if (!response.ok) {
            const errorMessage = `HTTP error! status: ${response.status} ${response.statusText}`;
            console.error(errorMessage);
            throw new Error(errorMessage);
        }

        return await response.json();
    } catch (error) {
        // Provide more detailed error logging
        console.error("Error in ipcMain read handler:", error);
        throw error;
    }
});

// Delete handler
ipcMain.handle("delete", async (_, url) => {
    try {
        const baseUrl = `http://localhost:${expressServer.port}/api`;
        const fullUrl = cleanUrl(baseUrl, url);

        const response = await fetch(fullUrl, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error in ipcMain delete handler:", error);
        throw error;
    }
});

ipcMain.on("auth-token", async (_, action, token) => {
    console.log(action, token);
    if (action === "set") {
        // return keytar.setPassword(app.name, "auth-token", token);
    } else {
        // return await keytar.getPassword(app.name, "auth-token");
    }
});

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
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow().then(console.log);
    }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
