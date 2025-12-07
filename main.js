const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      nodeIntegration: true
    }
  });
win.loadFile('CalidadDeAire.html'); // más adelante lo cambiamos por CalidadDeAire.html
}

app.whenReady().then(createWindow);
