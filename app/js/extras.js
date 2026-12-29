/* Volume slider, indoor sound, battle difficulty, battle summary and screensaver mode. */
(() => {
  const $ = (id) => document.getElementById(id);
  const button = (id, label, onclick) => {
    const b = document.createElement("button");
    b.id = id;
    b.textContent = label;
    b.onclick = onclick;
    $("bSound").after(b);
    return b;
  };
  const css = document.createElement("style");
  css.textContent = `
#vol{position:fixed;right:calc(12px + env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;align-items:center;gap:8px;padding:4px 12px 4px 4px;border-radius:22px;border:1px solid #3d7dff;background:rgba(3,8,18,.8);color:#dcebff;font:13px ui-monospace,monospace}
#vol #bMute{position:static!important;border:0!important;background:none!important;padding:5px 8px!important}
#vol input{width:110px;accent-color:#3d7dff;cursor:pointer}
#vol span{min-width:4ch;text-align:right}
body.deck-look #vol,body.saver #vol,body.saver #ui,body.saver #credit,body.saver .roomLabel{display:none!important}
body.saver,body.saver *{cursor:none!important}
#summary{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:70;min-width:270px;padding:14px 22px;border-radius:12px;border:1px solid #3d7dff;background:rgba(3,8,18,.9);color:#dcebff;font:13px/1.9 ui-monospace,monospace;cursor:pointer}
#summary h3{margin:0 0 6px;font-size:14px;letter-spacing:2px;text-transform:uppercase}
#summary div{display:flex;justify-content:space-between;gap:30px}`;
  document.head.appendChild(css);

  /* ---------- volume ---------- */
  const vol = document.createElement("div");
  vol.id = "vol";
  vol.innerHTML = '<input type="range" min="0" max="100" aria-label="Volume"><span></span>';
  document.body.appendChild(vol);
  vol.prepend($("bMute"));
  const slider = vol.querySelector("input"),
    readout = vol.querySelector("span");
  let level = nn.get("volume", 80);
  let chain = null;
  // sound goes: the page's mixer -> muffle -> indoor level -> your volume -> speakers
  function wire() {
    if (chain || !hs.a) return;
    const a = hs.a,
      muffle = a.createBiquadFilter(),
      room = a.createGain(),
      master = a.createGain();
    muffle.type = "lowpass";
    muffle.frequency.value = 20000;
    hs.out.disconnect();
    hs.out.connect(muffle).connect(room).connect(master).connect(a.destination);
    chain = { muffle, room, master };
    loud();
  }
  // squared, so the slider feels even to the ear
  function loud() {
    slider.value = level;
    readout.textContent = hs.on ? level + "%" : "off";
    chain && chain.master.gain.setTargetAtTime((level / 100) ** 2 * 1.4, hs.a.currentTime, 0.05);
  }
  slider.oninput = () => {
    level = +slider.value;
    nn.set("volume", level);
    hs.on || $("bSound").click(); // moving the slider unmutes
    loud();
  };
  slider.onchange = () => slider.blur(); // so the arrow keys go back to the ship
  $("bSound").addEventListener("click", () => {
    nn.set("muted", !hs.on);
    wire();
    loud();
  });
  wire();
  nn.get("muted", false) && hs.on && $("bSound").click();
  loud();

  /* stepping into a room eases the sound down and muffles it, and back again outside */
  let indoors = false;
  function fade() {
    const now = !!$("deckBack");
    if (now === indoors || !chain) return;
    indoors = now;
    const t = hs.a.currentTime;
    for (const [param, to] of [
      [chain.muffle.frequency, now ? 900 : 20000],
      [chain.room.gain, now ? 0.5 : 1],
    ]) {
      param.cancelScheduledValues(t);
      param.setValueAtTime(param.value, t);
      param.exponentialRampToValueAtTime(to, t + 1.6);
    }
  }

  /* ---------- battle difficulty ---------- */
  // attack / borg: chance that a stop has one. hits: how hard they are. again: seconds before another
  const LEVELS = {
    calm: { attack: 0.12, borg: 0.03, hits: 0.5 },
    normal: { attack: undefined, borg: undefined, hits: 1 },
    mayhem: { attack: 0.8, borg: 0.35, hits: 1.8, again: [60, 130] },
  };
  let mode = nn.get("difficulty", "normal");
  LEVELS[mode] || (mode = "normal");
  let again = 0;
  const hit = DM.hit;
  DM.hit = function (p, w = 1) {
    return hit.call(this, p, w * LEVELS[mode].hits);
  };
  const bMode = button("bBattles", "", () => {
    const names = Object.keys(LEVELS);
    mode = names[(names.indexOf(mode) + 1) % names.length];
    nn.set("difficulty", mode);
    apply();
  });
  function apply() {
    const L = LEVELS[mode];
    window.__attack = L.attack;
    window.__borg = L.borg;
    again = L.again ? L.again[0] : 0;
    bMode.textContent = "Battles: " + mode;
  }
  apply();
  // in mayhem, trouble comes back even if you stay where you are
  function pester(dt) {
    const L = LEVELS[mode];
    if (!L.again || war.on || BORG.state || DOOM.state || _t !== "cruise" || gt !== "cruise" || lr || AB())
      return;
    if ((again -= dt) > 0) return;
    again = L.again[0] + Math.random() * (L.again[1] - L.again[0]);
    if (Math.random() < 0.3) BORG.summon();
    else war.start();
  }

  /* ---------- battle summary ---------- */
  let fight = null,
    panel = null,
    panelTimer = 0;
  const begin = () =>
    (fight = fight || {
      fighters: 0,
      mothers: 0,
      cubes: 0,
      seenCubes: new Set(),
      hull: DM.hull,
      low: DM.hull,
      quiet: 0,
      time: 0,
      jumped: false,
      lost: false,
    });
  // every ship that is blown apart passes through here
  const blow = SHAT.blow;
  SHAT.blow = function (thing, ...rest) {
    const foe = war.foes.find((f) => f.m === thing);
    if (foe) begin()[foe.mother ? "mothers" : "fighters"]++;
    else if (BORG.cubes.some((c) => c.g === thing)) begin().cubes++;
    return blow.call(this, thing, ...rest);
  };
  function watch(dt) {
    const active = war.on || BORG.state === "hostile";
    if (active) begin();
    if (!fight) return;
    BORG.cubes.forEach((c) => fight.seenCubes.add(c));
    fight.low = Math.min(fight.low, DM.hull);
    fight.lost = fight.lost || !!DOOM.state;
    fight.jumped = fight.jumped || _t === "ftl";
    if (active && !fight.lost) {
      fight.quiet = 0;
      fight.time += dt;
    } else if ((fight.quiet += dt) > 3) {
      report(fight);
      fight = null;
    }
  }
  function report(f) {
    const damage = Math.max(0, Math.round(f.hull - f.low));
    if (!f.fighters && !f.mothers && !f.cubes && !damage) return;
    panel && panel.remove();
    panel = document.createElement("div");
    panel.id = "summary";
    const title = f.lost ? "Destiny was lost" : f.jumped ? "Escaped by FTL" : "Battle over";
    const rows = [["Fighters destroyed", f.fighters]];
    f.mothers && rows.push(["Mother ships destroyed", f.mothers]);
    f.seenCubes.size && rows.push(["Borg cubes destroyed", f.cubes + " of " + f.seenCubes.size]);
    const secs = Math.round(f.time);
    rows.push(
      ["Hull damage taken", damage + "%"],
      ["Hull now", Math.round(DM.hull) + "%"],
      ["Time", Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0")],
    );
    panel.innerHTML =
      "<h3>" + title + "</h3>" + rows.map(([k, v]) => "<div><span>" + k + "</span><b>" + v + "</b></div>").join("");
    panel.title = "Click to close";
    panel.onclick = () => panel.remove();
    document.body.appendChild(panel);
    clearTimeout(panelTimer);
    panelTimer = setTimeout(() => panel.remove(), 15000);
  }

  /* ---------- screensaver ---------- */
  // started from the Screensaver shortcut it closes the app; from the menu it goes back to normal
  const launched = new URLSearchParams(location.search).has("screensaver");
  let saver = null;
  function wake(e) {
    if (!saver || !e.isTrusted || performance.now() - saver.since < 2500) return;
    if (e.type === "pointermove") {
      const at = [e.screenX, e.screenY];
      saver.from = saver.from || at;
      if (Math.hypot(at[0] - saver.from[0], at[1] - saver.from[1]) < 12) return; // a bumped desk
    }
    if (launched) return window.close();
    saver = null;
    document.body.classList.remove("saver");
    document.querySelector("body > iframe")?.contentDocument.getElementById("saverCss")?.remove();
    document.fullscreenElement && document.exitFullscreen();
  }
  const WAKE = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart"];
  const listen = (w) => WAKE.forEach((t) => w.addEventListener(t, wake, { capture: true, passive: true }));
  listen(window);
  function sleep() {
    saver = { since: performance.now(), from: null };
    document.body.classList.add("saver");
    panel && panel.remove();
    dn && $("bFree").click(); // back to the touring camera
    lr && $("bPause").click();
    launched || document.documentElement.requestFullscreen?.().catch(() => {});
  }
  button("bSaver", "Screensaver", () => {
    document.activeElement?.blur();
    sleep();
  });
  launched && sleep();
  // rooms are frames of their own: listen in them too, and hide their buttons
  function tidyRoom() {
    const frame = document.querySelector("body > iframe"),
      w = frame && frame.contentWindow;
    if (!w || !w.step || !w.document.body) return;
    if (!w.__listening) (w.__listening = true), listen(w);
    if (saver && !w.document.getElementById("saverCss")) {
      const s = w.document.createElement("style");
      s.id = "saverCss";
      s.textContent = "button,.k,p{display:none!important}*{cursor:none!important}";
      w.document.body.appendChild(s);
    }
  }

  let last = performance.now();
  setInterval(() => {
    const t = performance.now(),
      dt = Math.min(1, (t - last) / 1000);
    last = t;
    wire();
    fade();
    pester(dt);
    watch(dt);
    tidyRoom();
  }, 200);
})();
