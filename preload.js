const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('cadence', {
  pickFiles: () => ipcRenderer.invoke('cadence:pick-files'),
  pickFolder: () => ipcRenderer.invoke('cadence:pick-folder')
});
