const path = require("node:path");
const { app, BrowserWindow, ipcMain, Menu, clipboard } = require("electron");

const APP_TITLE = "相机视场与曝光计算工具";

function createWindow() {
  const window = new BrowserWindow({
    width: 1480,
    height: 853,
    minWidth: 980,
    minHeight: 720,
    backgroundColor: "#f6f7f9",
    title: APP_TITLE,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  Menu.setApplicationMenu(null);
  window.loadFile(path.join(__dirname, "camera-optics-exposure-calculator.html"));
}

ipcMain.handle("clipboard-write-text", (_event, text) => {
  clipboard.writeText(String(text ?? ""));
});

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
