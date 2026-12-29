const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

// sound may start without waiting for a click
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");

// "--screensaver" starts full screen; the page closes itself on the first mouse move or key
const saver = process.argv.includes("--screensaver");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 850,
    backgroundColor: "#000000",
    fullscreen: saver,
    title: "Destiny flight tour",
    icon: path.join(__dirname, process.platform === "win32" ? "icon.ico" : "icon.png"),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
  });

  // F11 full screen, Esc leaves it, F5 reload, F12 developer tools
  win.webContents.on("before-input-event", (event, input) => {
    if (input.type !== "keyDown") return;
    if (input.key === "F11") win.setFullScreen(!win.isFullScreen()), event.preventDefault();
    else if (input.key === "Escape" && win.isFullScreen()) win.setFullScreen(false);
    else if (input.key === "F5") win.reload();
    else if (input.key === "F12") win.webContents.toggleDevTools();
  });

  // the model credit links open in the normal web browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (url.startsWith("file:")) return;
    event.preventDefault();
    if (url.startsWith("https://")) shell.openExternal(url);
  });

  win.loadFile(path.join(__dirname, "app", "index.html"), saver ? { query: { screensaver: "1" } } : {});
}

// no menu bar, so Alt shortcuts reach the page
Menu.setApplicationMenu(null);
// lets Windows show the app's own icon on the taskbar
app.setAppUserModelId("destiny.flight.tour");
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
