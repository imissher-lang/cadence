const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 1050, minHeight: 700,
    backgroundColor: '#080d17',
    title: 'CADENCE',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}
app.whenReady().then(() => {
  ipcMain.handle('cadence:pick-files', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openFile', 'multiSelections'], filters: [{ name: 'Audio', extensions: ['mp3','wav','flac','m4a','aac','ogg','opus','wma','aiff'] }] });
    if (result.canceled) return [];
    return result.filePaths.map(file => ({ path: file, name: path.basename(file), url: require('url').pathToFileURL(file).href }));
  });
  ipcMain.handle('cadence:pick-folder', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openDirectory'] });
    if (result.canceled || !result.filePaths[0]) return [];
    const root = result.filePaths[0];
    const extensions = new Set(['.mp3','.wav','.flac','.m4a','.aac','.ogg','.opus','.wma','.aiff']);
    const found = [];
    function walk(dir) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (extensions.has(path.extname(entry.name).toLowerCase())) found.push({ path: full, name: entry.name, url: require('url').pathToFileURL(full).href });
      }
    }
    try { walk(root); } catch (e) { return []; }
    return found;
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
