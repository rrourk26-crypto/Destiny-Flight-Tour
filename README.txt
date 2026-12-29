Destiny flight tour - desktop app

1. Install Node.js 22.12 or newer (https://nodejs.org) if you don't have it.
2. Unzip this folder somewhere you can write to.
3. Run setup.bat once (needs the internet).
4. Open "Destiny Flight Tour" on your Desktop (made by setup), or run start.bat.
   If you move this folder, run make_shortcut.bat again.

The camera tour visits the inside rooms in turn (Camera menu: Tour rooms on/off).
Keys: F11 full screen, Esc leave full screen, F5 reload, F12 developer tools.
The page itself is in the app folder: app\js\borg.js is the Borg, app\js\swarm.js the swarm and mother ship.

Setup also builds these into the dist folder (run make_dist.bat to rebuild after changing anything in app):
  Destiny-Flight-Tour-Setup-1.0.0.exe     installer
  Destiny-Flight-Tour-Portable-1.0.0.exe  portable, runs without installing
They are not code-signed, so Windows may show "Windows protected your PC": choose More info, then Run anyway.

Sound: volume slider and mute at the bottom right (M also mutes).
Display menu: Battles (calm / normal / mayhem) and Screensaver.
Screensaver: the "Destiny Screensaver" shortcut or start_screensaver.bat; move the mouse or press a key to close it.
