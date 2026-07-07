const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktopClipboard", {
  writeText(text) {
    return ipcRenderer.invoke("clipboard-write-text", text);
  }
});
