function AB() {
  return !!((RD && RD.aboard) || (TD && TD.aboard));
}
for (const [type, down] of [
  ["keydown", !0],
  ["keyup", !1],
])
  addEventListener(
    type,
    (e) => {
      if (down && e.altKey && e.code === "KeyT")
        return (e.preventDefault(), e.stopImmediatePropagation(), void TD.toggle());
      if (!TD.aboard || e.ctrlKey || e.metaKey || e.altKey || /^(F\d+|Tab)$/.test(e.key)) return;
      e.stopImmediatePropagation();
      const k = e.key.toLowerCase();
      /^(arrow(up|down|left|right)|[wsqex ])$/.test(k) && (e.preventDefault(), (TD.keys[k] = down));
      down && k === "n" && TD.act("next");
      down && k === "v" && TD.act("vortex");
      down && k === "m" && Ae("bSound").click();
      down && k === "escape" && TD.leave();
    },
    !0,
  );
addEventListener("blur", () => (TD.keys = {}));
{
  const P = new Map();
  let gap = 0;
  const on = (e) => TD.aboard && e.target === bn.domElement,
    zoom = (f) => (TD.free.dist = Math.max(12, Math.min(260, TD.free.dist * f)));
  addEventListener(
    "pointerdown",
    (e) => {
      on(e) &&
        (P.set(e.pointerId, [e.clientX, e.clientY]),
        (gap = 0),
        TD.mode !== "free" && !TD.pilot && ((TD.mode = "free"), TD.labels()));
    },
    !0,
  );
  addEventListener(
    "pointermove",
    (e) => {
      const a = P.get(e.pointerId);
      if (!a || !TD.aboard) return;
      const dx = e.clientX - a[0],
        dy = e.clientY - a[1];
      ((a[0] = e.clientX), (a[1] = e.clientY));
      if (P.size > 1) {
        const [u, v] = [...P.values()],
          d = Math.hypot(u[0] - v[0], u[1] - v[1]);
        (gap && d && zoom(gap / d), (gap = d));
      } else
        ((TD.free.yaw -= dx * 0.006),
          (TD.free.pitch = Math.max(-1.45, Math.min(1.45, TD.free.pitch + dy * 0.005))));
    },
    !0,
  );
  for (const n of ["pointerup", "pointercancel"])
    addEventListener(
      n,
      (e) => {
        (P.delete(e.pointerId), (gap = 0));
      },
      !0,
    );
  addEventListener(
    "wheel",
    (e) => {
      on(e) && zoom(Math.exp(e.deltaY * 0.001));
    },
    { capture: !0, passive: !0 },
  );
}
Ae("bTD").onclick = () => TD.toggle();

(() => {
  /* Stargate: 82 crew, food and water, teams of four; anyone off world when Destiny jumps is gone */
  const DAY = 30,
    F = [
      "Ana",
      "Ben",
      "Cara",
      "Dev",
      "Eli",
      "Fay",
      "Gus",
      "Hana",
      "Ivo",
      "Jo",
      "Kit",
      "Lena",
      "Max",
      "Nia",
      "Omar",
      "Pia",
      "Raj",
      "Sol",
      "Tess",
      "Uma",
      "Vik",
    ],
    L = [
      "Abbott",
      "Baker",
      "Cruz",
      "Diaz",
      "Evans",
      "Ford",
      "Grant",
      "Hale",
      "Ito",
      "Jones",
      "Khan",
      "Lowe",
      "Moss",
    ],
    TYPES = [
      ["Jungle world", 1, 0.5],
      ["Ocean world", 0.3, 1],
      ["Forest world", 0.8, 0.7],
      ["Ice world", 0.05, 0.9],
      ["Desert world", 0.3, 0.1],
      ["Barren moon", 0, 0.25],
    ],
    rnd = (a, b) => Math.round(a + Math.random() * (b - a)),
    fresh = () => ({
      crew: Array.from({ length: 82 }, (_, i) => F[i % 21] + " " + L[i % 13]),
      food: 1640,
      water: 3690,
      meds: 40,
      parts: 25,
      ore: 0,
      lost: 0,
      worlds: null,
      log: "",
    });
  let wasOpen = false,
    play = nn.get("play", false),
    free = nn.get("freePlay", false),
    cool = 5,
    S = { ...fresh(), ...nn.get("gate", null) },
    out = [],
    prev = _t,
    clock = 0;
  const save = () => nn.set("gate", S),
    address = () => {
      const p = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"];
      return Array.from({ length: 7 }, () => p.splice(rnd(0, p.length - 1), 1)[0]).join("");
    },
    glyphs = (a, id) =>
      '<div class="adr" id="sga' +
      id +
      '">' +
      [...a].map((c) => "<span>" + c + "</span>").join("") +
      "</div>",
    scan = () => {
      S.worlds = Array.from({ length: EMPTY ? 0 : 3 }, (_, i) => {
        const [n, f, w] = TYPES[rnd(0, 5)];
        return {
          id: i,
          addr: address(),
          name: n + " P" + rnd(2, 9) + "X-" + rnd(100, 999),
          food: Math.round(f * rnd(250, 600)),
          water: Math.round(w * rnd(600, 1400)),
          secs: rnd(35, 100),
          done: false,
        };
      });
    },
    away = () => out.flatMap((m) => m.who),
    gone_ = () => out.filter((m) => !m.dial && !m.auto).flatMap((m) => m.who),
    haul = (k) => {
      const m = Math.round(rnd(0, 5) * k),
        p = Math.round(rnd(2, 8) * k),
        o = Math.round(rnd(20, 90) * k);
      S.meds += m;
      S.parts += p;
      S.ore += o;
      return m + " med kits, " + p + " spare parts, " + o + " kg ore";
    },
    playing = () => play && !free,
    auto = () => {
      const n = S.crew.length,
        jump = tu - Qn;
      S.food = Math.max(S.food, n * 10);
      S.water = Math.max(S.water, n * 30);
      if (cool > 0) cool--;
      if (out.length || war.ms || _t !== "cruise" || (S.food >= n * 25 && S.water >= n * 75)) return;
      const need = (w) => w.food / (S.food + 1) + w.water / (S.water * 0.33 + 1),
        w = S.worlds.filter((w) => !w.done && w.secs + 20 < jump).sort((a, b) => need(b) - need(a))[0],
        t = teams()[0][0];
      if (w && t) {
        out.push({ id: w.id, who: t, left: w.secs, back: false, dial: 7, auto: true });
        hs.play("dhd", 0.6);
        S.log = "The crew is sending a team for supplies.";
        return true;
      }
      if (!cool && jump > 30 && gt === "cruise" && !war.on && !PILOT.mode && !AB()) {
        cool = 120;
        war.send();
      }
    },
    teams = () => {
      const busy = new Set(away()),
        free = S.crew.filter((c) => !busy.has(c)),
        t = [];
      while (free.length >= 4) t.push(free.splice(0, 4));
      return [t, free];
    };
  window.SUPPLY = () => {
    const n = S.crew.length,
      o = out.filter((m) => !m.dial).length * 4;
    return (
      (free
        ? "FREE PLAY · no needs, nobody gets left behind"
        : play
          ? "AUTO PLAY OFF · you are in command"
          : "AUTO PLAY ON · crew looking after itself") +
      "\nCrew " +
      n +
      (o ? " (" + o + " off world)" : "") +
      (free
        ? " · Food unlimited · Water unlimited"
        : " · Food " +
          Math.round(S.food) +
          " (" +
          Math.floor(S.food / (n || 1)) +
          " days) · Water " +
          Math.round(S.water) +
          " L (" +
          Math.floor(S.water / (n * 3 || 1)) +
          " days)") +
      "\nMed kits " +
      S.meds +
      " · Spare parts " +
      S.parts +
      " · Ore " +
      S.ore +
      " kg"
    );
  };
  window.PLAYING = playing;
  window.LOOT = () => {
    const f = rnd(40, 120),
      w = rnd(80, 250);
    S.food += f;
    S.water += w;
    const x = haul(1);
    S.log = "Shuttle back with " + f + " rations, " + w + " L water, " + x + ".";
    save();
    return S.log;
  };
  /* tour always has the full crew; losses from play are kept aside for the next time you play */
  const full = () => {
    const f = fresh();
    S.crew = f.crew;
    S.lost = 0;
    S.dead = [];
    S.food = Math.max(S.food, f.food);
    S.water = Math.max(S.water, f.water);
  };
  if (!play || free) {
    full();
    save();
  }
  const mb = document.createElement("button");
  mb.id = "bMode";
  const fb = document.createElement("button");
  fb.id = "bFreePlay";
  fb.title = "No food, water or losses, and nothing is sent through the gate unless you send it";
  const label = () => {
    mb.textContent = play || free ? "Auto play: Off" : "Auto play: On";
    fb.textContent = free ? "Free play: On" : "Free play: Off";
  };
  label();
  /* free play: full crew, needs ignored; your own game is set aside and comes back when you leave */
  const setFree = (on) => {
    if (on === free) return;
    free = on;
    nn.set("freePlay", free);
    if (free) {
      S.pre = { crew: [...S.crew], dead: S.dead, lost: S.lost, food: S.food, water: S.water };
      for (const m of out) m.auto = true;
      full();
    } else {
      if (play && S.pre) Object.assign(S, S.pre);
      delete S.pre;
    }
    S.log = "";
    save();
    label();
    box.hidden || draw();
  };
  fb.onclick = () => setFree(!free);
  mb.onclick = () => {
    if (free) return setFree(false);
    play = !play;
    nn.set("play", play);
    if (!play) {
      for (const m of out) m.auto = true;
      S.kept = { crew: S.crew, lost: S.lost, dead: S.dead };
      full();
    } else if (S.kept) {
      S.crew = S.kept.crew;
      S.lost = S.kept.lost;
      S.dead = S.kept.dead || [];
    }
    S.log = "";
    save();
    label();
    box.hidden || draw();
  };
  Ae("ui").appendChild(mb);
  Ae("ui").appendChild(fb);
  addEventListener(
    "pointerdown",
    (e) => {
      const t = e.target;
      if (!t.closest) return;
      if (!box.hidden && !t.closest("#sg,#bGate")) box.hidden = true;
      const d = document.getElementById("db");
      d && !d.hidden && !t.closest("#db,#bDB") && (d.hidden = true);
    },
    true,
  );
  if (!S.worlds) scan();
  S.worlds.forEach((w) => w.addr || (w.addr = address()));
  const css = document.createElement("style");
  css.textContent = ASSET[26];
  document.head.appendChild(css);
  const box = document.createElement("div");
  box.id = "sg";
  box.hidden = true;
  document.body.appendChild(box);
  function draw() {
    const [t, spare] = teams();
    box.innerHTML =
      '<b>Stargate</b> <button data-a="x" style="float:right;margin:0">Close</button><div class="ring' +
      (out.some((m) => !m.dial) ? " on" : "") +
      '"></div><div id="sgs"></div><div>Teams ready: ' +
      t.length +
      (spare.length ? ", spare crew: " + spare.length : "") +
      "</div>" +
      (S.log ? "<div><i>" + S.log + "</i></div>" : "") +
      (S.worlds.length ? "" : "<div><i>Empty space: no gate in range.</i></div>") +
      S.worlds
        .map((w) => {
          const m = out.find((m) => m.id === w.id);
          return (
            '<div class="w"><b>' +
            w.name +
            "</b>" +
            glyphs(w.addr, w.id) +
            "Food " +
            w.food +
            " rations, water " +
            w.water +
            " L, " +
            w.secs +
            " s<br>" +
            (m
              ? m.who.join(", ") +
                '<br><span id="sgt' +
                w.id +
                '"></span> <button data-a="r' +
                w.id +
                '"' +
                (m.back || m.dial ? " disabled" : "") +
                ">Recall now</button>"
              : w.done
                ? "Stripped. Nothing left to gather."
                : '<button data-a="g' +
                  w.id +
                  '"' +
                  (t.length && _t === "cruise" ? "" : " disabled") +
                  ">Send a team of four</button>") +
            "</div>"
          );
        })
        .join("");
    window.GATE3D && box.querySelector(".ring").replaceWith(GATE3D.cv);
    text();
  }
  window.GATE3D &&
    (GATE3D.get = () => {
      const open = out.some((m) => !m.dial),
        d = out.find((m) => m.dial);
      return { open, lit: open ? 7 : d ? 7 - d.dial : 0 };
    });
  function text() {
    const el = box.querySelector("#sgs");
    if (!el) return;
    const n = S.crew.length,
      jump = _t === "cruise" ? Math.max(0, Math.round(tu - Qn)) : 0;
    el.innerHTML =
      "Crew " +
      n +
      (free
        ? "<br>Free play: food and water unlimited, no one gets left behind"
        : " (lost " +
          S.lost +
          ")<br>Food " +
          Math.round(S.food) +
          " rations (" +
          Math.floor(S.food / (n || 1)) +
          " days)<br>Water " +
          Math.round(S.water) +
          " L (" +
          Math.floor(S.water / (n * 3 || 1)) +
          " days)") +
      "<br><b>" +
      (_t === "cruise" ? "FTL jump in about " + jump + " s" : "In FTL: gate out of range") +
      "</b>";
    for (const m of out) {
      const s = box.querySelector("#sgt" + m.id);
      s &&
        (s.textContent = m.dial
          ? "Dialling: chevron " + (7 - m.dial) + " of 7 locked"
          : (m.back ? "Returning: " : "Gathering: ") + Math.ceil(m.left) + " s");
    }
    for (const w of S.worlds) {
      const m = out.find((m) => m.id === w.id);
      box
        .querySelectorAll("#sga" + w.id + " span")
        .forEach((s, i) => s.classList.toggle("lit", !!m && i < 7 - (m.dial || 0)));
    }
  }
  box.onclick = (e) => {
    const a = e.target.dataset.a;
    if (!a) return;
    if (a === "x") {
      box.hidden = true;
      return;
    }
    const w = S.worlds[+a.slice(1)];
    if (a[0] === "g") {
      const t = teams()[0][0];
      if (!t || _t !== "cruise" || w.done) return;
      out.push({ id: w.id, who: t, left: w.secs, back: false, dial: 7, auto: free || !play });
      hs.play("dhd", 0.6);
      S.log = "";
    } else {
      const m = out.find((m) => m.id === w.id);
      if (!m || m.back || m.dial) return;
      m.share = 1 - m.left / w.secs;
      m.left = 8;
      m.back = true;
    }
    draw();
  };
  /* gate log: every gate found is remembered after Destiny moves on */
  let stopSeen = "";
  const logGates = () => {
    if (!Kn || _t !== "cruise" || !S.worlds.length) return;
    const h = S.history || (S.history = []),
      key = S.worlds.map((w) => w.addr).join();
    let fresh_ = false;
    const stop =
      key !== stopSeen && !h.some((g) => g.addr === S.worlds[0].addr)
        ? h.length
          ? h[h.length - 1].stop + 1
          : 1
        : null;
    stopSeen = key;
    for (const w of S.worlds) {
      let g = h.find((g) => g.addr === w.addr);
      if (!g) {
        g = {
          addr: w.addr,
          name: w.name,
          galaxy: Kn.galaxy,
          stop: stop ?? (h.length ? h[h.length - 1].stop : 1),
          food: w.food,
          water: w.water,
          at: Date.now(),
        };
        h.push(g);
        fresh_ = true;
      }
      out.some((m) => m.id === w.id) && !g.sent && (g.sent = fresh_ = true);
      w.done && !g.done && (g.done = fresh_ = true);
    }
    h.length > 600 && h.splice(0, h.length - 600);
    fresh_ && save();
  };
  window.GATEINFO = () => ({
    crew: S.crew,
    dead: S.dead || [],
    lost: S.lost,
    out,
    worlds: S.worlds,
    history: S.history || [],
  });
  setInterval(() => {
    if (lr || document.hidden) return;
    logGates();
    for (const m of out)
      if (!m.dial && !m.logged) {
        m.logged = true;
        shipLog("Team of " + m.who.length + " went through the gate to " + S.worlds[m.id].name);
      }
    S.log && S.log !== S.logged && shipLog((S.logged = S.log));
    let dirty = false;
    if (_t === "ftl" && out.length) {
      if (free)
        for (const m of out) {
          m.auto = true;
          m.dial = 0;
        }
      for (const m of out)
        if (m.auto && !m.dial) {
          const w = S.worlds[m.id],
            k = Math.min(1, m.share ?? 1 - m.left / w.secs);
          S.food += Math.round(w.food * k);
          S.water += Math.round(w.water * k);
          haul(k);
        }
      const gone = gone_();
      S.crew = S.crew.filter((c) => !gone.includes(c));
      S.lost += gone.length;
      S.dead = [...(S.dead || []), ...gone];
      out = [];
      S.log = gone.length
        ? "Destiny jumped. Left behind for good: " + gone.join(", ")
        : "Destiny jumped. No one was left behind.";
      if (gone.length) {
        Ae("status").textContent = gone.length + " crew left behind";
        box.hidden = false;
      }
      dirty = true;
    }
    if (prev === "ftl" && _t === "cruise") {
      scan();
      dirty = true;
    }
    if (prev !== _t) dirty = true;
    prev = _t;
    if (!play && !free && auto()) dirty = true;
    for (const m of [...out])
      if (m.dial) {
        hs.play("chev", 0.6);
        if (!--m.dial) dirty = true;
      } else if ((m.left -= 1) <= 0) {
        const w = S.worlds[m.id],
          k = m.share ?? 1;
        S.food += Math.round(w.food * k);
        S.water += Math.round(w.water * k);
        const x = haul(k);
        w.done = true;
        out.splice(out.indexOf(m), 1);
        S.log =
          "Team back with " +
          Math.round(w.food * k) +
          " rations, " +
          Math.round(w.water * k) +
          " L water, " +
          x +
          ".";
        dirty = true;
      }
    if (++clock >= DAY && !free) {
      clock = 0;
      const n = S.crew.length;
      S.food = Math.max(0, S.food - n);
      S.water = Math.max(0, S.water - n * 3);
      if (playing() && (!S.food || !S.water) && n) {
        const busy = away(),
          i = S.crew.findIndex((c) => !busy.includes(c));
        if (i >= 0) {
          S.log = S.crew[i] + " died: no " + (S.water ? "food" : "water") + ".";
          S.dead = [...(S.dead || []), S.crew[i]];
          S.crew.splice(i, 1);
          S.lost++;
          dirty = true;
        }
      }
      save();
    }
    const isOpen = out.some((m) => !m.dial);
    if (isOpen !== wasOpen) {
      wasOpen = isOpen;
      isOpen ? setTimeout(() => hs.play("gateOpen", 0.8), 900) : hs.play("gateClose", 0.8);
    }
    if (dirty) {
      save();
      box.hidden || draw();
    } else box.hidden || text();
  }, 1e3);
  const b = document.createElement("button");
  b.id = "bGate";
  b.textContent = "Stargate and crew";
  b.onclick = () => {
    box.hidden = !box.hidden;
    box.hidden || draw();
  };
  (
    [...document.querySelectorAll("#ui .grp")]
      .find((g) => g.firstChild.textContent.startsWith("Ship"))
      ?.querySelector(".pan") || Ae("ui")
  ).appendChild(b);
  setFree(true);
  Ae("bRestart").addEventListener("click", () => {
    if (!Ae("bRestart").dataset.sure) {
      S = fresh();
      free = false;
      nn.set("freePlay", false);
      label();
      out = [];
      scan();
      save();
      box.hidden = true;
      setFree(true);
    }
  });
})();
(() => {
  const H = ASSET[27];
  const css = document.createElement("style");
  css.textContent = `@font-face{font-family:dbAnc;src:url(data:font/ttf;base64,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BdMAAwAfQBAAAxADAgMDAAQAAAEBAqEDL/0yLzMvAD8zL10xMBMhEyMBAVukwAXT/tYAAAABAGQAAAPtBkAACQAAIREhESERIREhEQPt/HcCi/11AocGQP5w/nD+cP5wAAEAZAAAA+gGQAAJAAAhESERIREhESERA+j8fAEsASz9qAZA/nD+cP5w/nAAAQBkAAAD6AZAAAcAADMRBRMhESERZAOBA/7U/tQGQAT5xASw+1AAAAEAZAAAA+gGQAALAAAzESERIREhESERIRFkASz+1AOE/tQBLAMgAZABkP5w/nD84AAAAAACAGQAAAPoBkAACQANAAAzESERIQMFESERASERIWQBLAJYA/7X/tQCWP7UASwGQP1E/IAEAfT+DAZA/nAAAAAAAQBkAAAD6AZAAAUAACERIREhEQPo/HwCWAZA/nD7UAACAGQAAAPoBkAABQAJAAAzESERIRkCIRFkASwCWP7UBkD7UP5wBkD9RAK8AAEAZAAAA+gGQAALAAAzESERIREhESERIRFkAlj9qAOE/tT+1AK8AfQBkPnAAZD+cAAAAAACAGQAAAPoBkAAAwALAAATESERAREhESERIRFkA4T8fAEsASwBLASwAZD+cPtQAZABkP5w/nAAAAIAZAAAA+gGQAAHAAsAAAERIREhESEZAiERA+j+1P7U/tQDhAZA/OABkP5wAyD5wAGQ/nAAAAAAAQBkAAACvAZAAAcAADMRIRElESERZAEs/tQCWAGQASydAuf5wAAAAAEAZAAAA+gGQAAPAAAzESERIREhESERIREhEQURZAEs/tQBLAJY/tQBLP6pAZABkAGQAZD+cP5w/nAE/nQAAAABAGQAAAPoBkAADwAAMxEhESURIREhESERBREhEWQBLP7UASwBLAEs/tQBLAGQASzIArz9RAK8/UTI/tT+cAAAAQBkAAAD6AZAAAsAADMRJREhEQURIREhEWQBLAEsASz+1P7UAyBkArz+cGT7tAGQ/nAAAAMAZAAAA+gGQAALAA8AEwAAIREhESERIREhESERIREhEQERIRECvP7U/tQBLAEsASz8fAEsASwBLAGQAZADIP5w/nD84AGQ/nAGQP5wAZAAAwBkAAAD6AZAAAMABwALAAAzESERAREhEQERIRFkASwBLAEs/tQBLAZA+cAGQP5wAZD5wAGQ/nAAAAAAAgBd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YWxDTEQgLSBBbmNpZW50QW5jaWVudCBWaXJ0dWFsVmVyc2lvbiAwLjUyQW5jaWVudC1CbGFja0FyaWFsqCBpcyBhIHRyYWRlbWFyayBvZiBUaGUgTW9ub3R5cGUgQ29ycG9yYXRpb24gd2hpY2ggbWF5IGJlIHJlZ2lzdGVyZWQgaW4gY2VydGFpbiBqdXJpc2RpY3Rpb25zLgBvAGIAeQENAGUAagBuAOkAbgBvAHIAbQBhAGwAUwB0AGEAbgBkAGEAcgBkA5oDsQO9A78DvQO5A7oDrABTAHQAYQByAGcAYQB0AGUAIABBAG4AYwBpAGUAbgB0AHMAIABmAG8AbgB0ACAAYgB5ACAAVgBpAHIAdAB1AGEAbABDAEwARAAgADIAMAAwADQALgAgACAAVgBpAHIAdAB1AGEAbABDAEwARABAAGkAZQBlAGUALgBvAHIAZwBBAG4AYwBpAGUAbgB0ACAAVgBpAHIAdAB1AGEAbABSAGUAZwB1AGwAYQByAFYAaQByAHQAdQBhAGwAQwBMAEQAIAAtACAAQQBuAGMAaQBlAG4AdABWAGUAcgBzAGkAbwBuACAAMAAuADUAMgBBAG4AYwBpAGUAbgB0AC0AQgBsAGEAYwBrAE0AbwBuAG8AdAB5AHAAZQAgAFQAeQBwAG8AZwByAGEAcABoAHkALAAgAEkAbgBjAC4AUgBvAGIAaQBuACAATgBpAGMAaABvAGwAYQBzACwAIABQAGEAdAByAGkAYwBpAGEAIABTAGEAdQBuAGQAZQByAHMATQBvAG4AbwB0AHkAcABlACAARAByAGEAdwBpAG4AZwAgAE8AZgBmAGkAYwBlACAAMQA5ADgAMgAuACAAQQAgAGMAbwBuAHQAZQBtAHAAbwByAGEAcgB5ACAAcwBhAG4AcwAgAHMAZQByAGkAZgAgAGQAZQBzAGkAZwBuACwAIABBAHIAaQBhAGwAIABjAG8AbgB0AGEAaQBuAHMAIABtAG8AcgBlACAAaAB1AG0AYQBuAGkAcwB0ACAAYwBoAGEAcgBhAGMAdABlAHIAaQBzAHQAaQBjAHMAIAB0AGgAYQBuACAAbQBhAG4AeQAgAG8AZgAgAGkAdABzACAAcAByAGUAZABlAGMAZQBzAHMAbwByAHMAIABhAG4AZAAgAGEAcwAgAHMAdQBjAGgAIABpAHMAIABtAG8AcgBlACAAaQBuACAAdAB1AG4AZQAgAHcAaQB0AGgAIAB0AGgAZQAgAG0AbwBvAGQAIABvAGYAIAB0AGgAZQAgAGwAYQBzAHQAIABkAGUAYwBhAGQAZQBzACAAbwBmACAAdABoAGUAIAB0AHcAZQBuAHQAaQBlAHQAaAAgAGMAZQBuAHQAdQByAHkALgAgAFQAaABlACAAbwB2AGUAcgBhAGwAbAAgAHQAcgBlAGEAdABtAGUAbgB0ACAAbwBmACAAYwB1AHIAdgBlAHMAIABpAHMAIABzAG8AZgB0AGUAcgAgAGEAbgBkACAAZgB1AGwAbABlAHIAIAB0AGgAYQBuACAAaQBuACAAbQBvAHMAdAAgAGkAbgBkAHUAcwB0AHIAaQBhAGwALQBzAHQAeQBsAGUAIABzAGEAbgBzACAAcwBlAHIAaQBmACAAZgBhAGMAZQBzAC4AIABUAGUAcgBtAGkAbgBhAGwAIABzAHQAcgBvAGsAZQBzACAAYQByAGUAIABjAHUAdAAgAG8AbgAgAHQAaABlACAAZABpAGEAZwBvAG4AYQBsACAAdwBoAGkAYwBoACAAaABlAGwAcABzACAAdABvACAAZwBpAHYAZQAgAHQAaABlACAAZgBhAGMAZQAgAGEAIABsAGUAcwBzACAAbQBlAGMAaABhAG4AaQBjAGEAbAAgAGEAcABwAGUAYQByAGEAbgBjAGUALgAgAEEAcgBpAGEAbAAgAGkAcwAgAGEAbgAgAGUAeAB0AHIAZQBtAGUAbAB5ACAAdgBlAHIAcwBhAHQAaQBsAGUAIABmAGEAbQBpAGwAeQAgAG8AZgAgAHQAeQBwAGUAZgBhAGMAZQBzACAAdwBoAGkAYwBoACAAYwBhAG4AIABiAGUAIAB1AHMAZQBkACAAdwBpAHQAaAAgAGUAcQB1AGEAbAAgAHMAdQBjAGMAZQBzAHMAIABmAG8AcgAgAHQAZQB4AHQAIABzAGUAdAB0AGkAbgBnACAAaQBuACAAcgBlAHAAbwByAHQAcwAsACAAcAByAGUAcwBlAG4AdABhAHQAaQBvAG4AcwAsACAAbQBhAGcAYQB6AGkAbgBlAHMAIABlAHQAYwAsACAAYQBuAGQAIABmAG8AcgAgAGQAaQBzAHAAbABhAHkAIAB1AHMAZQAgAGkAbgAgAG4AZQB3AHMAcABhAHAAZQByAHMALAAgAGEAZAB2AGUAcgB0AGkAcwBpAG4AZwAgAGEAbgBkACAAcAByAG8AbQBvAHQAaQBvAG4AcwAuAGgAdAB0AHAAOgAvAC8AdwB3AHcALgBtAG8AbgBvAHQAeQBwAGUALgBjAG8AbQAvAGgAdABtAGwALwBtAHQAbgBhAG0AZQAvAG0AcwBfAHcAZQBsAGMAbwBtAGUALgBoAHQAbQBsAGgAdAB0AHAAOgAvAC8AdwB3AHcALgBtAG8AbgBvAHQAeQBwAGUALgBjAG8AbQAvAGgAdABtAGwALwBkAGUAcwBpAGcAbgBlAHIALwBkAGUAcwBfAGkAbgBkAGUAeAAuAGgAdABtAGwATgBPAFQASQBGAEkAQwBBAFQASQBPAE4AIABPAEYAIABMAEkAQwBFAE4AUwBFACAAQQBHAFIARQBFAE0ARQBOAFQADQAKAA0ACgBUAGgAaQBzACAAdAB5AHAAZQBmAGEAYwBlACAAaQBzACAAdABoAGUAIABwAHIAbwBwAGUAcgB0AHkAIABvAGYAIABNAG8AbgBvAHQAeQBwAGUAIABUAHkAcABvAGcAcgBhAHAAaAB5ACAAYQBuAGQAIABpAHQAcwAgAHUAcwBlACAAYgB5ACAAeQBvAHUAIABpAHMAIABjAG8AdgBlAHIAZQBkACAAdQBuAGQAZQByACAAdABoAGUAIAB0AGUAcgBtAHMAIABvAGYAIABhACAAbABpAGMAZQBuAHMAZQAgAGEAZwByAGUAZQBtAGUAbgB0AC4AIABZAG8AdQAgAGgAYQB2AGUAIABvAGIAdABhAGkAbgBlAGQAIAB0AGgAaQBzACAAdAB5AHAAZQBmAGEAYwBlACAAcwBvAGYAdAB3AGEAcgBlACAAZQBpAHQAaABlAHIAIABkAGkAcgBlAGMAdABsAHkAIABmAHIAbwBtACAATQBvAG4AbwB0AHkAcABlACAAbwByACAAdABvAGcAZQB0AGgAZQByACAAdwBpAHQAaAAgAHMAbwBmAHQAdwBhAHIAZQAgAGQAaQBzAHQAcgBpAGIAdQB0AGUAZAAgAGIAeQAgAG8AbgBlACAAbwBmACAATQBvAG4AbwB0AHkAcABlIBkAcwAgAGwAaQBjAGUAbgBzAGUAZQBzAC4ADQAKAA0ACgBUAGgAaQBzACAAcwBvAGYAdAB3AGEAcgBlACAAaQBzACAAYQAgAHYAYQBsAHUAYQBiAGwAZQAgAGEAcwBzAGUAdAAgAG8AZgAgAE0AbwBuAG8AdAB5AHAAZQAuACAAVQBuAGwAZQBzAHMAIAB5AG8AdQAgAGgAYQB2AGUAIABlAG4AdABlAHIAZQBkACAAaQBuAHQAbwAgAGEAIABzAHAAZQBjAGkAZgBpAGMAIABsAGkAYwBlAG4AcwBlACAAYQBnAHIAZQBlAG0AZQBuAHQAIABnAHIAYQBuAHQAaQBuAGcAIAB5AG8AdQAgAGEAZABkAGkAdABpAG8AbgBhAGwAIAByAGkAZwBoAHQAcwAsACAAeQBvAHUAcgAgAHUAcwBlACAAbwBmACAAdABoAGkAcwAgAHMAbwBmAHQAdwBhAHIAZQAgAGkAcwAgAGwAaQBtAGkAdABlAGQAIAB0AG8AIAB5AG8AdQByACAAdwBvAHIAawBzAHQAYQB0AGkAbwBuACAAZgBvAHIAIAB5AG8AdQByACAAbwB3AG4AIABwAHUAYgBsAGkAcwBoAGkAbgBnACAAdQBzAGUALgAgAFkAbwB1ACAAbQBhAHkAIABuAG8AdAAgAGMAbwBwAHkAIABvAHIAIABkAGkAcwB0AHIAaQBiAHUAdABlACAAdABoAGkAcwAgAHMAbwBmAHQAdwBhAHIAZQAuAA0ACgANAAoASQBmACAAeQBvAHUAIABoAGEAdgBlACAAYQBuAHkAIABxAHUAZQBzAHQAaQBvAG4AIABjAG8AbgBjAGUAcgBuAGkAbgBnACAAeQBvAHUAcgAgAHIAaQBnAGgAdABzACAAeQBvAHUAIABzAGgAbwB1AGwAZAAgAHIAZQB2AGkAZQB3ACAAdABoAGUAIABsAGkAYwBlAG4AcwBlACAAYQBnAHIAZQBlAG0AZQBuAHQAIAB5AG8AdQAgAHIAZQBjAGUAaQB2AGUAZAAgAHcAaQB0AGgAIAB0AGgAZQAgAHMAbwBmAHQAdwBhAHIAZQAgAG8AcgAgAGMAbwBuAHQAYQBjAHQAIABNAG8AbgBvAHQAeQBwAGUAIABmAG8AcgAgAGEAIABjAG8AcAB5ACAAbwBmACAAdABoAGUAIABsAGkAYwBlAG4AcwBlACAAYQBnAHIAZQBlAG0AZQBuAHQALgANAAoADQAKAE0AbwBuAG8AdAB5AHAAZQAgAGMAYQBuACAAYgBlACAAYwBvAG4AdABhAGMAdABlAGQAIABhAHQAOgANAAoADQAKAFUAUwBBACAAOAA0ADcALQA3ADEAOAAtADAANAAwADAAIAAgAFUASwAgADQANAAoADAAKQAxADcAMwA3ACAANwA2ADUAOQA1ADkADQAKAA0ACgBGAG8AcgAgAGwAaQBjAGUAbgBzAGUAIAB0AGUAcgBtAHMAIABhAG4AZAAgAHUAcwBhAGcAZQAgAHIAaQBnAGgAdABzACwAIABwAGwAZQBhAHMAZQAgAHYAaQBzAGkAdAAgAG8AdQByACAAdwBlAGIAIABzAGkAdABlACAAYQB0ACAAdwB3AHcALgBtAG8AbgBvAHQAeQBwAGUALgBjAG8AbQAvAGgAdABtAGwALwB0AHkAcABlAC8AbABpAGMAZQBuAHMAZQAuAGgAdABtAGwADQAKACAADQAKAEwAaQB6AGUAbgB6AGIAZQBkAGkAbgBnAHUAbgBnAGUAbgAgAHUAbgBkACAATgB1AHQAegB1AG4AZwBzAHIAZQBjAGgAdABlACAAZgBpAG4AZABlAG4AIABTAGkAZQAgAGEAdQBmACAAdQBuAHMAZQByAGUAcgAgAFcAZQBiAHMAZQBpAHQAZQAgAHcAdwB3AC4AbQBvAG4AbwB0AHkAcABlAC4AYwBvAG0ALwBoAHQAbQBsAC8AdAB5AHAAZQAvAGwAaQBjAGUAbgBzAGUALgBoAHQAbQBsAA0ACgANAAoAUABvAHUAcgAgAHAAbAB1AHMAIABkACcAaQBuAGYAbwByAG0AYQB0AGkAbwBuAHMAIABjAG8AbgBjAGUAcgBuAGEAbgB0ACAAbABlAHMAIABkAHIAbwBpAHQAcwAgAGQAJwB1AHQAaQBsAGkAcwBhAHQAaQBvAG4AIABlAHQAIABsAGUAcwAgAHEAdQBlAHMAdABpAG8AbgBzACAAYwBvAG4AdAByAGEAYwB0AHUAZQBsAGwAZQBzACwAIAB2AGUAdQBpAGwAbABlAHoAIABjAG8AbgBzAHUAbAB0AGUAegAgAG4AbwB0AHIAZQAgAHMAaQB0AGUAIAB3AHcAdwAuAG0AbwBuAG8AdAB5AHAAZQAuAGMAbwBtAC8AaAB0AG0AbAAvAHQAeQBwAGUALwBsAGkAYwBlAG4AcwBlAC4AaAB0AG0AbAANAAoADQAKAFAAYQByAGEAIABvAGIAdABlAG4AZQByACAAaQBuAGYAbwByAG0AYQBjAGkA8wBuACAAYQBjAGUAcgBjAGEAIABkAGUAIABsAG8AcwAgAHQA6QByAG0AaQBuAG8AcwAgAGQAZQAgAGwAaQBjAGUAbgBjAGkAYQAgAHkAIABsAG8AcwAgAGQAZQByAGUAYwBoAG8AcwAgAGQAZQAgAHUAcwBvACwAIAB2AGkAcwBpAHQAZQAgAG4AdQBlAHMAdAByAG8AIABzAGkAdABpAG8AIABlAG4AIABlAGwAIABXAGUAYgAgAGUAbgAgAHcAdwB3AC4AbQBvAG4AbwB0AHkAcABlAC4AYwBvAG0ALwBoAHQAbQBsAC8AdAB5AHAAZQAvAGwAaQBjAGUAbgBzAGUALgBoAHQAbQBsAA0ACgANAAoAUABlAHIAIABsAGUAIABjAG8AbgBkAGkAegBpAG8AbgBpACAAYwBvAG4AdAByAGEAdAB0AHUAYQBsAGkAIABlAGQAIABpACAAZABpAHIAaQB0AHQAaQAgAGQAJwB1AHMAbwAsACAAdgBpAHMAaQB0AGEAdABlACAAaQBsACAAbgBvAHMAdAByAG8AIABzAGkAdABvACAAdwBlAGIAIABhAGwAbAAnAGkAbgBkAGkAcgBpAHoAegBvACAAdwB3AHcALgBtAG8AbgBvAHQAeQBwAGUALgBjAG8AbQAvAGgAdABtAGwALwB0AHkAcABlAC8AbABpAGMAZQBuAHMAZQAuAGgAdABtAGwADQAKAGgAdAB0AHAAOgAvAC8AdwB3AHcALgBtAG8AbgBvAHQAeQBwAGUALgBjAG8AbQAvAGgAdABtAGwALwB0AHkAcABlAC8AbABpAGMAZQBuAHMAZQAuAGgAdABtAGwATgBvAHIAbQBhAGEAbABpAE4AbwByAG0AYQBsAGUAUwB0AGEAbgBkAGEAYQByAGQATgBvAHIAbQBhAGwAbgB5BB4EMQRLBEcEPQRLBDkATgBvAHIAbQDhAGwAbgBlAE4AYQB2AGEAZABuAG8AQQByAHIAdQBuAHQAYQACAAAAAAAA/wAAewAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAAAAAAAAwAEAAoACwAMAA0ADgAPABEAEgATABQAFQAWABcAGAAZABoAGwAcAB0AHgAfACAAIQAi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Y2lhbCBTb2Z0d2FyZSBQdWJsaXNoZXJzIENBggUCtAAAATAhBgNVHQQBAf8EFzAUMA4wDAYKKwYBBAGCNwIBFgMCB4AAMA0GA1UdCgQGMAQDAgZAMIIENgYKKwYBBAGCNwIBCgEB/wSCBCMwggQfoCmAJ2h0dHBzOi8vd3d3LnZlcmlzaWduLmNvbS9yZXBvc2l0b3J5L0NQU6GCA7iBggO0VGhpcyBjZXJ0aWZpY2F0ZSBpbmNvcnBvcmF0ZXMgYnkgcmVmZXJlbmNlLCBhbmQgaXRzIHVzZSBpcyBzdHJpY3RseQpzdWJqZWN0IHRvLCB0aGUgVmVyaVNpZ24gQ2VydGlmaWNhdGlvbiBQcmFjdGljZSBTdGF0ZW1lbnQgKENQUykKdmVyc2lvbiAxLjAsIGF2YWlsYWJsZSBpbiB0aGUgVmVyaVNpZ24gcmVwb3NpdG9yeSBhdDoKaHR0cHM6Ly93d3cudmVyaXNpZ24uY29tOyBieSBFLW1haWwgYXQgQ1BTLXJlcXVlc3RzQHZlcmlzaWduLmNvbTsgb3IKYnkgbWFpbCBhdCBWZXJpU2lnbiwgSW5jLiwgMjU5MyBDb2FzdCBBdmUuLCBNb3VudGFpbiBWaWV3LCBDQSA5NDA0MwpVU0EgQ29weXJpZ2h0IChjKTE5OTYgVmVyaVNpZ24sIEluYy4gIEFsbCBSaWdodHMgUmVzZXJ2ZWQuIENFUlRBSU4KV0FSUkFOVElFUyBESVNDTEFJTUVEIEFORCBMSUFCSUxJVFkgTElNSVRFRC4KCldBUk5JTkc6IFRIRSBVU0UgT0YgVEhJUyBDRVJUSUZJQ0FURSBJUyBTVFJJQ1RMWSBTVUJKRUNUIFRPIFRIRQpWRVJJU0lHTiBDRVJUSUZJQ0FUSU9OIFBSQUNUSUNFIFNUQVRFTUVOVC4gIFRIRSBJU1NVSU5HIEFVVEhPUklUWQpESVNDTEFJTVMgQ0VSVEFJTiBJTVBMSUVEIEFORCBFWFBSRVNTIFdBUlJBTlRJRVMsIElOQ0xVRElORyBXQVJSQU5USUVTCk9GIE1FUkNIQU5UQUJJTElUWSBPUiBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSwgQU5EIFdJTEwgTk9UCkJFIExJQUJMRSBGT1IgQ09OU0VRVUVOVElBTCwgUFVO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)}@font-face{font-family:dbDot;src:url(data:font/otf;base64,T1RUTwAKAIAAAwAgQ0ZGICGCMF0AAAnIAACIVk9TLzJt7mlHAAABEAAAAGBjbWFwLNcw0gAABKAAAAP8aGVhZAwpBJoAAACsAAAANmhoZWEHZgEfAAAA5AAAACRobXR4Y7gUyAAACLwAAAEMbWF4cABDUAAAAAEIAAAABm1ldGGm4C3wAACSIAAAALpuYW1ld/VrPAAAAXAAAAMwcG9zdAADAAAAAAicAAAAIAABAAAAAQAA1B6VvF8PPPUAAwPoAAAAANXSX5gAAAAA1dJfmAAA/0gBbQVBAAAAAwACAAEAAAAAAAEAAAWi/xkAAAHCAAAAAAHCAAEAAAAAAAAAAAAAAAAAAABDAABQAABDAAAABAF2AZAABQAAAooCuwAAAIwCigK7AAAB3wAxAQIAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAWFhYWABAAAoA/wWi/xkAAAVBALgAAAABAAAAAAR2BJYAIAAgAAAAAAAUAPYAAQAAAAAAAQARAAAAAQAAAAAAAgAHADMAAQAAAAAAAwAdASYAAQAAAAAABAARAEgAAQAAAAAABQAiAMAAAQAAAAAABgAXAHsAAQAAAAAACQAOAcUAAQAAAAAADAAZAe8AAQAAAAAAEAARAX0AAQAAAAAAEQAHAbAAAwABBAkAAQAiABEAAwABBAkAAgAOADoAAwABBAkAAwA6AUMAAwABBAkABAAiAFkAAwABBAkABQBEAOIAAwABBAkABgAuAJIAAwABBAkACQAcAdMAAwABBAkADAAyAggAAwABBAkAEAAiAY4AAwABBAkAEQAOAbdTdGFyZ2F0ZSBVbml2ZXJzZQBTAHQAYQByAGcAYQB0AGUAIABVAG4AaQB2AGUAcgBzAGVSZWd1bGFyAFIAZQBnAHUAbABhAHJTdGFyZ2F0ZSBVbml2ZXJzZQBTAHQAYQByAGcAYQB0AGUAIABVAG4AaQB2AGUAcgBzAGVTdGFyZ2F0ZVVuaXZlcnNlUmVndWxhcgBTAHQAYQByAGcAYQB0AGUAVQBuAGkAdgBlAHIAcwBlAFIAZQBnAHUAbABhAHJWZXJzaW9uIDEuMDA0O0ZvbnRzZWxmIE1ha2VyIDIuMC40AFYAZQByAHMAaQBvAG4AIAAxAC4AMAAwADQAOwBGAG8AbgB0AHMAZQBsAGYAIABNAGEAawBlAHIAIAAyAC4AMAAuADQxLjAwNDtTdGFyZ2F0ZVVuaXZlcnNlUmVndWxhcgAxAC4AMAAwADQAOwBTAHQAYQByAGcAYQB0AGUAVQBuAGkAdgBlAHIAcwBlAFIAZQBnAHUAbABhAHJTdGFyZ2F0ZSBVbml2ZXJzZQBTAHQAYQByAGcAYQB0AGUAIABVAG4AaQB2AGUAcgBzAGVSZWd1bGFyAFIAZQBnAHUAbABhAHJDaHJpcyBCLiBQYXluZQBDAGgAcgBpAHMAIABCAC4AIABQAGEAeQBuAGVodHRwOi8vd3d3LmNocmlzcGF5bmUubmV0AGgAdAB0AHAAOgAvAC8AdwB3AHcALgBjAGgAcgBpAHMAcABhAHkAbgBlAC4AbgBlAHQAAAABAAMAAQAAAAwABAPwAAAA+ACAAAYAeAAAAAoADQAgADAAMQAyADMANAA1ADYANwA4ADkAQQBCAEMARABFAEYARwBIAEkASgBLAEwATQBOAE8AUABRAFIAUwBUAFUAVgBXAFgAWQBaAGEAYgBjAGQAZQBmAGcAaABpAGoAawBsAG0AbgBvAHAAcQByAHMAdAB1AHYAdwB4AHkAegCgAMAAwQDCAMMAxADFAMcAyADJAMoAywDMAM0AzgDPANEA0gDTANQA1QDWANgA2QDaANsA3ADdAN8A4ADhAOIA4wDkAOUA5wDoAOkA6gDrAOwA7QDuAO8A8QDyAPMA9AD1APYA+AD5APoA+wD8AP0A////AAAAAAAKAA0AIAAwADEAMgAzADQANQA2ADcAOAA5AEEAQgBDAEQARQBGAEcASABJAEoASwBMAE0ATgBPAFAAUQBSAFMAVABVAFYAVwBYAFkAWgBhAGIAYwBkAGUAZgBnAGgAaQBqAGsAbABtAG4AbwBwAHEAcgBzAHQAdQB2AHcAeAB5AHoAoADAAMEAwgDDAMQAxQDHAMgAyQDKAMsAzADNAM4AzwDRANIA0wDUANUA1gDYANkA2gDbANwA3QDfAOAA4QDiAOMA5ADlAOcA6ADpAOoA6wDsAO0A7gDvAPEA8gDzAPQA9QD2APgA+QD6APsA/AD9AP///wAA//f/9f/j/9T/1P/U/9T/1P/U/9T/1P/U/9T/zf/N/83/zf/N/83/zf/N/83/zf/N/83/zf/N/83/zf/N/83/zf/N/83/zf/N/83/zf/N/8f/x//H/8f/x//H/8f/x//H/8f/x//H/8f/x//H/8f/x//H/8f/x//H/8f/x//H/8f/x/+i/07/Tf9M/0v/Sv9J/0n/Sv9J/0j/R/9K/0n/SP9H/0r/Sv9J/0j/R/9G/0T/Sf9I/0f/Rv9J/1v/SP9H/0b/Rf9E/0P/Q/9E/0P/Qv9B/0T/Q/9C/0H/RP9E/0P/Qv9B/0D/Pv9D/0L/Qf9A/0P/QQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANYADIAAAAAAAAAAADEAAABZABVAWQAVQHCAFUBZABVAcIAVQFkAFUBZABVAWQAVQHCAFUBZABVAWQAVQHCAFUBZABVAR0AVQFkAFUBwgBVAWQAVQHCAFUBZABVAcIAVQFkAFUBZABVAcIAVQHCAFUBZABVAcIAVQFkAFUBwgBVAcIAVQFkAFUBZABVAWQAVQHCAFUBZABVAcIAVQFkAFUBZABVAcIAVQFkAFUBHQBVAWQAVQHCAFUBZABVAcIAVQFkAFUBwgBVAWQAVQFkAFUBwgBVAcIAVQFkAFUBwgBVAWQAVQHCAFUBwgBVAWQAVQFkAFUBZABVAcIAVQFkAFUBwgBVAWQAVQDEAAABAAQBAAEBARhTdGFyZ2F0ZVVuaXZlcnNlUmVndWxhcgABAQEp+BsA+BwC+BwD+B0Ei/tMHAWi+FYFHQAAAU4PHQAAAdMRix0AAIhWEgBFAQEjNDs9RktPUlVaXmJlam9zdHV2d3h5ent8fX5/gIGCg4SFhoeIiYqLjI2Oj5CRkpOUlZaXmJmam5ydnp+goaKjpKWmp7dWZXJzaW9uIDEuMDA0O0ZvbnRzZWxmIE1ha2VyIDIuMC40U3RhcmdhdGUgVW5pdmVyc2VSZWd1bGFyTEZjb250cm9sQ1JzcGFjZXplcm9vbmV0d290aHJlZWZvdXJmaXZlc2l4c2V2ZW5laWdodG5pbmVBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6bm9uYnJlYWtpbmdzcGFjZQAAAAGKAYsBjAGNAY4BjwGQAZEBkgGTAZQBlQGWAZcBmAGZAZoBmwGcAZ0BngGfAaABoQGiAaMBpAGlAaYBpwGoAakBqgGrAawBrQGuAa8BsAGxAbIBswG0AbUBtgG3AbgBuQG6AbsBvAG9Ab4BvwHAAcEBwgHDAcQBxQHGAccByAHJAcoBywBDAgABAAQABgAIAAsCogT0B3kJLArjDQEOTRDWEt4VABi3GwUeACADIiEjyiYqKEQqWCv9LfYwvTLFNLs2ZDiQOkc9Cj/GQKFCWERNRs5IiUtXTXlRKFN2VnVYeFqWXDtem2C1YslkbmZnaS5rNm0sbtVxAXK4dXd4M3kOesV8un9DgP6D1IX2hfn57A6LDosO91gO9/j/ANxCOP8AxcI9FYv/AEScMwWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///u2PNBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwj//9VD/P8DflM5Ff8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARJl3BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+7ZokFi///6GZg/wATImX//+zdnP8AF5mfiwj//9VD+//+mtCZFYv//7tmiQWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARJl3BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/ACq8Bf/+l22aFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AdSE4hX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//xW838V/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO9/j/AN3naf8ChbOCFf//7X75/wAOoDj//+Ueuv///Nvp///xWk///+18PQj//6ck+P//j5ZI/wAnMrv//7tbmf8AHJxX///N31wI/wAYQzL//9WFn/8ADCsr///qrO7//9FFGP//xarhCP//8T71///tkh7/AAL4Vf//5R67/wASayX///E8OQj/AAfib///+a+d/wAJbwL///zvDv8ACWFViwj/AAyFbYv/AAxqE/8ABXsO/wAIc2P/AAqItwj/AFMN7f8AZ684///aSXD/AEILzP//5Hfk/wAwNxMI///njk//ACrR5v//8T71/wAZ1T7/ADUTgf8AQyWACP8ADqA4/wASiTz///zb6f8AGt6J///tfD3/AA6i9Aj//9Oey/8BgenVFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/+7pyaxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wMtKWUV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO+Fb/AOD1n/8ETJEPFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARJl3BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+7ZokFi///6GZg/wATImX//+zdnP8AF5mfiwj/AAAAAP/76LT8Ff//6GZgi///7N2c///s3ZuL///oZmEIi///u2PNBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBEnDMFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/AAAAAP8C/AyUFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi//9ZytoFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8CM9wRFf//sxwsi///wXKN///Bco2L//+zHCwIi///sx7o/wA+jXP//8Fv0f8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCP////1E/wBM49T//8FyjP8APo1z//+zHumLCIv//z6YNxX//+I8R4v//+fKe/8AGDhCi/8AHcD8CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsI/wAdw7mL/wAYNYX//+fKe4v//+I8Rwj////9RP//4jxH///nynr//+fKe///4j8EiwgO9/j/ALGGNP8Aaxu6Ff//6GZgi///7N2c///s3ZuL///oZmEIi///u2PNBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBEnDMFi/8AF5mg///s3Zv/ABMiZP//6GZhiwiL/wKoeKQV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wE4/LEFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//scGCwWL///oY6T/ABMiZf//7N2b/wAXmZ+LCIv//cREPRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wEZK9kV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO+Fb/AOAP4v8BMyiwFf//6GZgi///7N2c///s3ZuL///oZmEIi///cxrDBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCM5T0Fi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/AAAAAP8CHP8oFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8AjOU9BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//9zGsMFi///6GZg/wATImX//+zdnP8AF5mfiwj/AADlvf//dZVJFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wW/Q/wA+jXP//7Me6YsIi///PpV6Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58p7i///4jxHCIv//+I8R///58e+///nynv//+I/BIsIDvf4/wCGyi//A5F27RWL//9zGsMFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AIzlPQWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAX//KvoQBX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7tjzQWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARJwzBYv/ABeZoP//7N2b/wATImT//+hmYYsIi/8AX8zKFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/A34fQRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//2dHHIV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO9/j/ALGGNP8CuRbhFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8BLc/gBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//7SMCAFi///6GZg/wATImX//+zdnP8AF5mfiwiL//7VGAwV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBEnDMFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//7tjzQWL///oZmD/ABMiZf//7N2c/wAXmZ+LCIv//q+NPhX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA73+P8A3EI4/wCe5EwVi/8ARJl3BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+7ZokFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCP//1UP8//7OsccV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP8B7zIxFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI///VQ/v/AoDQTRWL//+7ZokFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AESZdwWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAX//ooYURX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wHvMjEV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO+Fb/ALY5m/8C1+EqFYv//tIwIAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8BLc/gBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/ACq8BP/+SMZ/Ff//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wW/Q/wA+jXP//7Me6YsIi///Ppg3Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58e+///nx7///+I/BIsIi/8DAgrqFf8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwj//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsIi/8AwWfKFf8AHcO5i/8AGDWF///nynuL///iPEcIi///4jxH///nynv//+fKe///4jxHiwj//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsIDvf4/wCFnVb/A6tD9hWL//8IficFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/APeB2QWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAT//KMoSBX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7tjzQWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARJwzBYv/ABeZoP//7N2b/wATImT//+hmYYsI/wABLNr/AEt9ihX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wOCz+0V/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/9d6z9Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIDvf4/wCxhjT/A0jekhX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//zvYooV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP//rwojFf//6GZgi///7N2c///s3ZuL///oZmEIi///thHFBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBJ7jsFi/8AF5mg///s3Zv/ABMiZP//6GZhiwiL/wIkaUAV///NMFKL///WzdL//9bN04v//80wUQiL///+r5j/AAAjjv///rfM/wAADa3///6yVAj////yU////rJU////3HL///63zYv///6s3AiL///NLZX/ACkyLf//1tCP/wAyz6+LCP8AMtJri/8AKTIt/wApMi2L/wAyz68Ii/8AAVBo////3HL/AAFINP////JT/wABTawI/wAADa3/AAFNrP8AACOO/wABSDOL/wABUGgIi/8AMtJr///WzdP/ACkyLf//zS2Viwj//9VD+/8Aw3/ZFYv//7nUfgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARiuCBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/AA/obP8BkXKHFf8ACHNk///1vmX/AAw42P//+rC0/wAMVDGLCP8ACY/Ui/8ACaA+/wADMcT/AAf1lP8ABo9LCP8AEjcv/wAPAq7/AAKYm/8AGu7z///w/VL/ABI0cgj///h1Fv8ACSfm///+4NP/AARhW////98uiwj/AAB1m/8AAis1/wADiUn/AAYBE/8AAlQ7/wAD/CgI/wANr4v/ABdKT/8AGXWE/wArWqb//81Lq/8APlw4CP//8Rto/wAST8z//+UWhv8AAsca///tsDT///EbZwj//+2y8P//8R4k///9OOf//+UWhv8ADuHc///tsDQI/wANR5z//++s6ouL///26IP///CE+wj///OmVv//6vmD///mS5T//9RAKf8AMEIE///FdC0IDvhW/wDhhpT/A7W2yxX/ADLR84v/ACkypf8AKTKmi/8AMtHyCIv/ADLR8///1s1a/wApMqX//80uDosI///NLg2L///WzVv//9bNWov//80uDgiL///NLg3/ACkypv//1s1b/wAy0fKLCP8ANJht//3QVssV/wAPrEH/ABGgwv///ms4/wAbBNP//+5cgv8AD6xBCP//7lyC/wAPsbj//+T96f///mh9///wUQT//+5Zxgj//5ZA7f//iQm6/wAwv9P//7Qah/8AIEO3///NxAII/wAcbdn//9O6Jf8ADkX3///pxzD//8jUcP//wsWxCP//8DLu///udR//AAFpBf//5Pst/wARiCT///A1qgj/AAgsR///+KOV/wAKOWb///xg1v8ACjExiwj/AAuwGIv/AAulKP8ABMPQ/wAIbev/AAlb3Qj/AGLa//8Abbs7///RE9z/AEkLOv//4PQU/wAwWqEI///iVOT/AC4p9P//76ou/wAZcAz/AD6zvf8ARoXECP//ytae/wHBNrwV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHCz/AD6Nc///wXKN/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bb9D/AD6Nc///sx7piwiL//8+lXoV///iPEeL///nynv/ABg1hYv/AB3DuQiL/wAdw7n/ABg1hf8AGDWF/wAdw7mLCP8AHcO5i/8AGDWF///nynuL///iPEcIi///4jxH///nx77//+fKe///4j8EiwgO9/j/ALGI8P8BFpoFFf//zS2Vi///1s3T///WzdOL///NMFEIi////q+Y/wAAI47///63zP8AAA2t///+slQI////8lP///6yVP///9xy///+t82L///+r5gIi///zS2V/wApMi3//9bQj/8AMtJriwj/ADLProv/ACkyLv8AKTIti/8AMs+vCIv/AAFQaP///9xy/wABSDT////yU/8AAU2sCP8AAA2t/wABTaz/AAAjjv8AAUgzi/8AAVBoCP8AAAK8/wAyz67//9bN0/8AKTIu///NLZWLCIv/AGKT4xX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv/AgQliRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv//I0NjxX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7nUfgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARiuCBYv/ABeZoP//7N2b/wATImT//+hmYYsI///VQ/z/Au/3ShWL//+50cIFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AEYuPgWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAT/AZM7RhX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AEYrggWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///udR+BYv//+hmYP8AEyJl///s3Zz/ABeZn4sIDvex/wCOS1X/AZuqgBX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AK/wDgWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///UA/yBYv//+hmYP8AEyJl///s3Zz/ABeZn4sIi/8BViHIFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8BOCdcBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//7H2KQFi///6GZg/wATImX//+zdnP8AF5mfiwj/ACeKQf/9jYNXFf8ADq3l/wAlPjr/ABQYi/8AMwDp///SB0f/AFRFtwj///SyXv8AFLnp///mBzT/AAeYlv//60uQ///0upII///rSNT///Svov//+Fx5///mDKz/AAtNov//60YYCP8AGtZV///O0Ar///f8v///67DC///z4oL//+FAqAj///HgU///3CrM///sqaT//87rZP8AKwiZ//+yK34I/wAHydH///HoiP8ADprB///4B6//AA8K44sI/wAG/26L/wAHFU//AAG4Vv8ABo9L/wADnysI/wAUpsP/AAtruP8AB309/wAaAQD///SUSP8AFKl/CP//6HQN/wAqlbr/AAalLP8AENka/wAMDRb/AB6byQgO9/j/ALGGNP8C7TxwFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD//vetQRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//7oeVgV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP8DMBmFFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARi4+BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+50cIFi///6GZg/wATImX//+zdnP8AF5mfiwiL//x6hFMV///oZmCL///s3Zz//+zdm4v//+hmYQiL//+51H4Fi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AEYrggWL/wAXmaD//+zdm/8AEyJk///oZmGLCA74Vv8A4PWf/wFhg98V/wAy0fOL/wApMqX/ACkypov/ADLR8giL/wAy0fP//9bNWv8AKTKl///NLg6LCP//zS4Ni///1s1b///WzVqL///NLg4Ii///zS4N/wApMqb//9bNW/8AMtHyiwj/AAAAAP8BEK2FFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8B6V+dBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//4WoGMFi///6GZg/wATImX//+zdnP8AF5mfiwj/AAAAAP/+iK9LFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wW/Q/wA+jXP//7Me6YsIi///PpV6Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58e+///nx7///+I/BIsIDvf4/wCxiPD/Ad0tjBX/ADLR84v/ACkypf8AKTKmi/8AMtHyCIv/ADLR8///1s1a/wApMqX//80uDosI///NLg2L///WzVv//9bNWov//80uDgiL///NLg3/ACkypv//1s1b/wAy0fKLCP8AAAAA//4DX+gV/wAy0fOL/wApMqX/ACkypov/ADLR8giL/wAy0fP//9bNWv8AKTKl///NLg6LCP//zS4Ni///1s1b///WzVqL///NLg4Ii///zS4N/wApMqb//9bNW/8AMtHyiwj//9VBP/8Bd6AFFYv//7nUfgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARiuCBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/ABAqEP8Br0PtFf8AB9z3///yIff/AA53Mv//+Djr/wAO4dyLCP8AByL7i/8AB0ER/wABy3v/AAan6P8AA8V1CP8AFIXy/wALpSj/AAczZP8AGhbh///0Wtj/ABSF8gj//9fJcv8ARt1J/wANT9H/ACDqjf8AEnCe/wAtkMsI/wAV8bP/ADZAWv8AG0vv/wBDgn7//77fav8AdFgyCP//9Hju/wAUmRf//+XxU/8AB1mv///rbGH///R2Mgj//+tm6f//9Hju///4qQ3//+X0D/8AC4cR///raaUI/wAtGzH//69vVf//8Q26///bC5///+0Rk///0TdqCP//6vFO///L+If//+XQgf//vz8k/wA8mPL//5U05QgO+Fb/AOODSf8A6YcJFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi///k63KFf//6GZgi///7N2c///s3ZuL///oZmEIi///udR+BYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBGK4IFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/ACq8Bf8Bw7a5FYv/AJkg0gWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///Zt8uBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwj//9K2Uf8CVdKlFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///PpV7Ff//4jxHi///58p7/wAYNYWL/wAdw7kIi/8AHcO5/wAYNYX/ABg1hf8AHcO5iwj/AB3DuYv/ABg1hf//58p7i///4jxHCIv//+I8R///58p7///nynv//+I8R4sIDvf4/wCxhjT/BCgM0BX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//7qrMEV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/+6qoFFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD//uqswRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//+VJHwV///oZmCL///s3Zz//+zdm4v//+hmYQiL//90i/wFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AIt0BAWL/wAXmaD//+zdm/8AEyJk///oZmGLCA74Vv8A4PWf/wGm11AV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL/wEoi4UV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wEt6zoFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//tIUxgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AAAAA//6FvysV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHCz/AD6Nc///wXKN/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwiL//8+mDYV///iPEeL///nynv/ABg4Qov/AB3A/AiL/wAdwP3/ABg1hf8AGDhB/wAdw7mLCP8AHcO5i/8AGDWF///nx76L///iPwQIi///4j8D///nynv//+fHv///4jxHiwgO9/j/ANxCOP8CgG8mFYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+xyQgFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCP//1UP8//99dPsV///oZmCL///s3Zz//+zdm4v//+hmYQiL//+xy8UFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AE40OwWL/wAXmaD//+zdm/8AEyJk///oZmGLCP///c9T/wFYr3MV/wAAKQaL/wAAKQeL/wAAKQaLCP8AF2Awi/8AExd0/wAS0xT/AABBpP8AF3CaCP8AA3Cs/wE6rNIF/wAAQaT/ABeZoP//7RRO/wATWRj//+hmYP8AAEGjCP//6Iyq/wAAK8P//+yAnv//7Sow////vl3//+hmYAj///yPVP/+xVMuBf///75c///oZmD/ABLrsv//7Kbo/wAXmaD///++XQj/AAIwrf/86vDHFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIDvf4/wC2i6f/AAN6MBX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7HJCAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ATjb4BYv/ABeZoP//7N2b/wATImT//+hmYYsI///6/Un/AEvVEBX/ADLR84v/ACkypf8AKTKmi/8AMtHyCIv/ADLR8///1s1a/wApMqX//80uDosI///NLg2L///WzVv//9bNWov//80uDgiL///NLg3/ACkypv//1s1b/wAy0fKLCP8AAAAA/wEELZAV/wAy0fOL/wApMqX/ACkypov/ADLR8giL/wAy0fP//9bNWv8AKTKl///NLg6LCP//zS4Ni///1s1b///WzVqL///NLg4Ii///zS4N/wApMqb//9bNW/8AMtHyiwj/AAAAAP8BBDBMFf8AMtHzi/8AKTKl/wApMqaL/wAy0fIIi/8AMtHz///WzVr/ACkypf//zS4Oiwj//80uDYv//9bNW///1s1ai///zS4OCIv//80uDf8AKTKm///WzVv/ADLR8osI///Qwc//AVF+yxX///FtdP//7XFM/wADOfn//+Uhd/8AEo60///xbXQI/wAH0gb///nYo/8ACVDt///9B6v/AAk7C4sI/wAMq7eL/wAMiCn/AAWZJP8ACG3r/wAKvK4I/wBSf7X/AGkH1P//2pCL/wBC2O3//+Sr3P8AMNL4CP//50G7/wAsNXP///EQd/8AGq1P/wA1obn/AEU1XAj/AA53Mv8AEqdS///8l4n/ABrZEf//7Viu/wAOdHYI///tWK7/AA50dv//5Sbv///8mkX///GLiv//7ViuCP//p7Mw//+ODy7/ACbo4///un4P/wAcaxz//81Auwj/ABfNl///1XU2/wANHpb//+iU3v//0LQi///DyYQIDvhW/wDg9Z//AUcCUxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv/ARhAoxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv//mu7bhX//+hmYIv//+zdnP//7N2bi///6GZhCIv//3BAhAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8Aj798BYv/ABeZoP//7N2b/wATImT//+hmYYsI/wAAAAD/A8r64RX//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsI/wBM49SL/wA+jXP/AD6Nc4v/AEzj1AiL/wBM49T//8Fyjf8APo1z//+zHCyLCIv//z6YNxX//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsI/wAdw7mL/wAYNYX//+fKe4v//+I8RwiL///iPEf//+fKe///58p7///iPEeLCA74Vv8A4PWf/wBKLnIV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL/wJYhpoV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHuj/AD6Nc///wW/R/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwiL//8+lXoV///iPEeL///nynv/ABg4Qov/AB3A/AiL/wAdwP3/ABg1hf8AGDhB/wAdw7mLCP8AHcO5i/8AGDWF///nx76L///iPwQIi///4j8D///nynv//+fHv///4jxHiwiL/wE9GasV/wBM49SL/wA+jXP/AD6Nc4v/AEzj1AiL/wBM49T//8Fyjf8APo1z//+zHCyLCP//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+kDD//8Fyjf8ATOEXiwiL/wDBaoYV/wAdw7mL/wAYNYX//+fKe4v//+I8RwiL///iPEf//+fKe///58p7///iPEeLCP//4jxHi///58p7/wAYNYWL/wAdw7kIi/8AHcO5/wAYOEL/ABg1hf8AHcD8iwgO9/j/ALGGNP8Be0X4Ff//6GZgi///7N2c///s3ZuL///oZmEIi//+wcGwBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wE+PlAFi/8AF5mg///s3Zv/ABMiZP//6GZhiwiL/wBTk/EV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP8BA1LDFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AQNSwxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA74Vv8A4PWf/wNB1DMV///oZmCL///s3Zz//+zdm4v//+hmYQiL//9g4NgFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJ8fKAWL/wAXmaD//+zdm/8AEyJk///oZmGLCP8AAAAA//7AL6QV///oZmCL///s3Zz//+zdm4v//+hmYQiL//9g3hwFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJ8h5AWL/wAXmaD//+zdm/8AEyJk///oZmGLCP8AAAAA//7ALOgV///oZmCL///s3Zz//+zdm4v//+hmYQiL//9g4NgFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJ8fKAWL/wAXmaD//+zdm/8AEyJk///oZmGLCP8AAAAA/wPoVqwV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHCz/AD6Nc///wXKN/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwiL//8+lXoV///iPEeL///nynv/ABg1hYv/AB3DuQiL/wAdw7n/ABg1hf8AGDWF/wAdw7mLCP8AHcO5i/8AGDWF///nynuL///iPEcIi///4jxH///nynv//+fKe///4jxHiwgO9/j/ALBpw/8Dhx9wFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8AnyHkBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//9g3hwFi///6GZg/wATImX//+zdnP8AF5mfiwiL//1y+ZcV///oZmCL///s3Zz//+zdm4v//+hmYQiL//9g3hwFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJ8h5AWL/wAXmaD//+zdm/8AEyJk///oZmGLCP8AARxx/wFwTosV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/+7uqNFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIDvhW/wCx+8//A3hWMRX///E+9f//7ZIe/wAC+FX//+Ub/v8AEmsl///xPvUI/wAH4m////mvnf8ACW8C///87w7/AAlhVYsI/wAMhW2L/wAMahP/AAV7Dv8ACHNj/wAKiLcI/wBTDe3/AGex9P//2klw/wBCCRD//+R35P8AMDcTCP//545P/wAqzyr///E+9f8AGdf6/wA1E4H/AEMixAj/AA6i9f8AEoPD///82Sz/ABrhRf//7Xw9/wAOovUI///tfvn/AA6gOP//5R66///82+n///FaT///7Xw9CP//pyT4//+Plkj/ACcyu///u1uZ/wAcnxP//83iGAj/ABg9uf//1Yhc/wAMLej//+qs7v//0UUY///FquAI/wBZtdb//WgGNxWL/wBIyZYFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//7c2agWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8I///VRrj//rv3UBX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP////1E/wMyfikV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHuj/AD6Nc///wW/R/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwiL//8+lXoV///iPEeL///nynv/ABg4Qov/AB3A/AiL/wAdw7n/ABg1hf8AGDWF/wAdw7mLCP8AHcO5i/8AGDWF///nynuL///iPEcIi///4j8D///nynv//+fHv///4jxHiwgO+Fb/AOD1n///ZsfgFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8E/Fw/Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi//9gdM+Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8BD6b1Ff8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwj//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsIi/8AwWqGFf8AHcO5i/8AGDWF///nx76L///iPwQIi///4j8D///nynv//+fHv///4jxHiwj//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsIi//910iMFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///PpV6Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58p7///nx7///+I8R4sIDvf4/wCxhjT/AcrdwBX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AbL+cQWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi//+TQGPBYv//+hmYP8AEyJl///s3Zz/ABeZn4sIi//+0VKXFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIDvf4/wCGyi//AeYcAxWL//9uGsgFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJHlOAWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAX/AZwseRX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJHn9QWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///bhgLBYv//+hmYP8AEyJl///s3Zz/ABeZn4sIi//8lYvjFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AlZjmRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA73+P8A5YV4/wGzb+MV/wAONY7/ABLYjP///EAE/wAayKj//+0qMP8ADjsHCP//7Sd0/wAOMtL//+U3WP///EV8///xxPn//+0ndAj//6hv5///i/Gl/wAmjqL//7lGRv8AHCQA///MXbkI/wAYOEL//9ORHv8ADVVJ///nhhv//8/3bP//wS4sCP//8amf///tQBH/AAOUOv//5Sxn/wASv+////GsXAj/AAe+4f//+hIT/wAJH7H///0lwf8ACQ9Iiwj/AAzaNov/AAy2qP8ABcej/wAIay//AAr+Ugj/AFG9hf8Aaukx///a8wH/AEP9kf//5PA8/wAxpZEI///nt1b/ACyHgP//7/bC/wAdbvD/ADZecP8ASA+bCP//zAC7/wGtBZMV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCR5TgFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//24ayAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCIv//uvswBX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA74Vv8BCbpm/wDzAPwVi/8ARJwzBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+7Y80Fi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCP//qof3/wKYMH4Vi///u2aJBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBEmXcFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCP8AKrwF//wpAD4V/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL/wRd7t4V/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAH3Pf/+ujmCFf//sxwsi///wXKN///Bco2L//+zHCwIi///sx7o/wA+jXP//8Fv0f8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///Ppg3Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcO5/wAYNYX/ABg1hf8AHcO5iwj/AB3DuYv/ABg1hf//58p7i///4jxHCIv//+I8R///58p7///nynv//+I8R4sIDvf4/wCxhjT/AOzUJxX//+hmYIv//+zdnP//7N2bi///6GZhCIv//2zHpAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8AkzhcBYv/ABeW5P//7N2b/wATJSH//+hmYYsI///VQ/v/Ak8oABWL//9RgSwFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AK5+1AWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAX//gyjKRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wJ2IUwV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO+Fb/ALY5m/8CWa9KFYv//7tmiQWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARJl3BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/ACq8BP/9Hu1PFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8E3Kw5Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi//+jzZhFf8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwj//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APpAw///Bco3/AEzhF4sIi/8AwWfKFf8AHcO5i/8AGDWF///nynuL///iPEcIi///4jxH///nynv//+fKe///4jxHiwj//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDhC/wAYNYX/AB3A/IsIi//97TTGFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///PpV7Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58p7///nx7///+I8R4sIDvf4/wCEjpL/A8fwthWL//9d+6kFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AKIEVwWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wBVeAn//OlApRWL/wCiBFcFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//13+ZAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATH6iL/wAXmaAI///XglX/A6QUuhX/ADLR84v/ACkypf8AKTKmi/8AMtHyCIv/ADLR8///1s1a/wApMqX//80uDosI///NLg2L///WzVv//9bNWov//80uDgiL///NLg3/ACkypv//1s1b/wAy0fKLCP8AAAAA//sWjLcV/wAy0fOL/wApMqX/ACkypov/ADLR8giL/wAy0fP//9bNWv8AKTKl///NLg6LCP//zS4Ni///1s1b///WzVqL///NLg4Ii///zS4N/wApMqb//9bNW/8AMtHyiwj/AAAAAP8CdLhHFf8AMtHzi/8AKTKl/wApMqaL/wAy0fIIi/8AMtHz///WzVr/ACkypf//zS4Oiwj//80uDYv//9bNW///1s1ai///zS4OCIv//80uDf8AKTKm///WzVv/ADLR8osIDvf4/wCxiPD/A0jekhX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv//O9iihX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv//68KIxX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7YRxQWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ASe47BYv/ABeZoP//7N2b/wATImT//+hmYYsIi/8CJGlAFf//zS2Vi///1s3T///WzdOL///NMFEIi////q+Y/wAAI47///63zP8AABBp///+slQI////8lP///6yVP///9m2///+t82L///+r5gIi///zS2V/wApMi3//9bQj/8AMtJriwj/ADLSa4v/ACkyLf8AKTIti/8AMs+vCIv/AAFQaP///9xy/wABSDT////vl/8AAU2sCP8AAA2t/wABTaz/AAAmSv8AAUgzi/8AAVBoCIv/ADLPrv//1s3T/wApMi7//80tlYsI///VQ/z/AMN/2RWL//+51H4Fi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AEYrggWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAP5bD/AZFyhxX/AAhzZP//9b5l/wAMO5T///qwtP8ADFF2iwj/AAmP1Iv/AAmgPv8AAzHE/wAH9ZT/AAaPSwj/ABI3L/8ADwKu/wACmJv/ABru8///8P1S/wASNHII///4dRb/AAkn5v///uDT/wAEYVv////fLosI/wAAdZv/AAIrNf8AA4lJ/wAGARP/AAJUO/8AA/woCP8ADa+L/wAXSk//ABl1hP8AK1qm///NS6v/AD5cOAj///EbaP8AEk/M///lFob/AALHGv//7bA0///xG2cI///tsDT///EbaP///Tjm///lFob/AA7kmf//7bA0CP8ADUTg///vrOqLi///9uiC///whPsI///zqRL//+r8P///5k5Q///UQCj/ADA/SP//xXQtCA74Vv8A4YlQ/wO1uYcV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/ADSVsf/90FQPFf8AD6xB/wARoML///5rOP8AGwTT///uXIL/AA+sQQj//+5cgv8AD7G4///k/en///5off//8FEE///uWcYI//+WQO3//4kJuv8AML/T//+0Gof/ACBDt///zcQCCP8AHG3Z///TuiX/AA5F9///6ccw///I1HD//8LFsQj///Ay7v//7nUf/wABaQX//+T7Lf8AEYgk///wNaoI/wAILEf///ijlf8ACjlm///8YNb/AAoxMYsI/wALsBiL/wALpSj/AATD0P8ACG3r/wAJW90I/wBi2v//AG27O///0RPc/wBJCzr//+D0FP8AMFqhCP//4leh/wAuKfT//++qLf8AGXAM/wA+sQL/AEaFxAj//8rWnv8BwTa8Ff//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///PpV6Ff//4jxHi///58p7/wAYNYWL/wAdw7kIi/8AHcO5/wAYNYX/ABg1hf8AHcO5iwj/AB3DuYv/ABg1hf//58p7i///4jxHCIv//+I8R///58p7///nynv//+I8R4sIDvf4/wCxiPD/ARaaBRX//80tlYv//9bN0///1s3Ti///zTBRCIv///6vmP8AACOO///+t8z/AAAQaf///rJUCP////JT///+slT////Ztv///rfNi////q+YCIv//80tlf8AKTIt///W0I//ADLSa4sI/wAy0muL/wApMi3/ACkyLYv/ADLPrwiL/wABUGj////ccv8AAUg0////75f/AAFNrAj/AAANrf8AAU2s/wAAJkr/AAFIM4v/AAFQaAj////9RP8AMs+u///WzdL/ACkyLv//zTBSiwj/AAAAAP8AYpPjFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8CBCWJFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi//8jQ2PFf//6GZgi///7N2c///s3ZuL///oZmEIi///udR+BYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBGK4IFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//9VD/P8C7/dKFYv//7nRwgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARi4+BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/ACq8BP8BkztGFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARiuCBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+51H4Fi///6GZg/wATImX//+zdnP8AF5mfiwgO97H/AI5LVf8Bm6qAFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8Ar/AOBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//9QD/IFi///6GZg/wATImX//+zdnP8AF5mfiwiL/wFWIcgV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wE4J1wFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//sfYpAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AJ4pB//2Ng1cV/wAOreX/ACU+Ov8AFBiL/wAzAOn//9IHR/8AVEW3CP//9LJe/wAUuen//+YHNP8AB5iW///rS5D///S6kgj//+tI1P//9K+i///4XHn//+YMrP8AC02i///rRhgI/wAa1lX//87QCv//9/y////rsML///Pigv//4UCoCP//8eBT///cKsz//+yppP//zutk/wArCJn//7Irfgj/AAfJ0f//8eiI/wAOmsH///gHr/8ADwrjiwj/AAb/bov/AAcVT/8AAbhW/wAGj0v/AAOfKwj/ABSmw/8AC2u4/wAHfT3/ABoBAP//9JRI/wAUqX8I///odA3/ACqVuv8ABqUs/wAQ2Rr/AAwNFv8AHpvJCA73+P8AsYY0/wLtPHAV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/+961BFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD//uh5WBX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wMwGYUV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBGLj4Fi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//7nRwgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCIv//HqEUxX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7nUfgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARiuCBYv/ABeZoP//7N2b/wATImT//+hmYYsIDvhW/wDg9Z//AWGGmxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv/ARCqyRX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AelfnQWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi//+FqBjBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAAAAD//oivSxX//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsI/wBM49SL/wA+jXP/AD6Nc4v/AEzj1AiL/wBM49T//8Fyjf8APo1z//+zHCyLCIv//z6VehX//+I8R4v//+fKe/8AGDhCi/8AHcD8CIv/AB3A/f8AGDWF/wAYOEH/AB3DuYsI/wAdw7mL/wAYNYX//+fHvov//+I/BAiL///iPwP//+fKe///58e////iPEeLCA73+P8AsYY0/wHdMEgV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/+A1/oFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI///VQ/v/AXedSRWL//+51H4Fi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AEYrggWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAQJ1T/Aa9D7RX/AAfc9///8iH3/wAOdzL///g46/8ADuHciwj/AAci+4v/AAdBEf8AAct7/wAGp+j/AAPFdQj/ABSF8v8AC6Uo/wAHM2T/ABoW4f//9FrY/wAUhfII///XyXL/AEbdSf8ADU/R/wAg6o3/ABJwnv8ALZDLCP8AFfGz/wA2QFr/ABtL7/8AQ4J+//++32r/AHRYMgj///R47v8AFJkX///l8VP/AAdZr///62xh///0djII///rZun///R47v//+KkN///l9A//AAuHEf//62mlCP8ALRsx//+vb1X///ENuv//2wuf///tEZP//9E3agj//+r0C///y/iH///lzcX//78/JP8APJjy//+VNOUIDvhW/wDjg0n/AOmHCRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCIv//5OtyhX//+hmYIv//+zdnP//7N2bi///6GZhCIv//7nUfgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8ARiuCBYv/ABeZoP//7N2b/wATImT//+hmYYsI/wAqvAX/AcO2uRWL/wCZINIFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//2bfLgWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8I///StlH/AlXSpRX//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsI/wBM49SL/wA+jXP/AD6Nc4v/AEzj1AiL/wBM49T//8Fv0P8APo1z//+zHumLCIv//z6VexX//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsI/wAdw7mL/wAYNYX//+fKe4v//+I8RwiL///iPEf//+fHvv//58p7///iPwSLCA73+P8AsYY0/wQoDNAV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/+6qzBFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD//uqqBRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA//7qrMEV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP//lSR8Ff//6GZgi///7N2c///s3ZuL///oZmEIi///dIv8BYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCLdAQFi/8AF5mg///s3Zv/ABMiZP//6GZhiwgO+Fb/AOD1n/8BptdQFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8BKIuFFf8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8BLes6BYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//7SFMYFi///6GZg/wATImX//+zdnP8AF5mfiwj/AAAAAP/+hb8rFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///Ppg2Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58p7///nx7///+I8R4sIDvf4/wDcQjj/AoBvJhWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///sckIBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwj//9VD/P//fXT7Ff//6GZgi///7N2c///s3ZuL///oZmEIi///scvFBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBONDsFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj///3PU/8BWK9zFf8AACkGi/8AACkHi/8AACkGiwj/ABdgMIv/ABMXdP8AEtMU/wAAQaT/ABdwmgj/AANwrP8BOqzSBf8AAEGk/wAXmaD//+0UTv8AE1kY///oZmD/AABBowj//+iMqv8AACvD///sgJ7//+0qMP///75d///oZmAI///8j1T//sVTLgX///++XP//6GZg/wAS67L//+ym6P8AF5mg////vl0I/wACMK3//OrwxxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA73+P8Atoun/wADejAV///oZmCL///s3Zz//+zdm4v//+hmYQiL//+xyQgFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AE42+AWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//+vqN/wBL18wV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP8BBC2QFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AQQwTRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP//0MSL/wFRfA4V///xbXT//+1xTP8AAzn5///lIXf/ABKOtP//8W10CP8AB9IG///52KP/AAlQ7f///Qer/wAJOwuLCP8ADKu3i/8ADIgp/wAFmST/AAht6/8ACryuCP8AUn+1/wBpB9T//9qQi/8AQtjt///kq9z/ADDS+Aj//+dBu/8ALDVz///xEHf/ABqtT/8ANaG5/wBFNVwI/wAOdzL/ABKnUv///JeJ/wAa2RH//+1Yrv8ADnR2CP//7Viu/wAOdHb//+Um7////JpF///xi4r//+1Yrgj//6ezMP//jg8u/wAm6OP//7p+D/8AHGsc///NQLsI/wAXzZf//9V1Nv8ADRva///olN7//9C23v//w8mECA74Vv8A4PWf/wFHAlMV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL/wEYQKMV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL//5ru24V///oZmCL///s3Zz//+zdm4v//+hmYQiL//9wQIQFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AI+/fAWL/wAXmaD//+zdm/8AEyJk///oZmGLCP8AAAAA/wPK+uEV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHCz/AD6Nc///wXKN/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwiL//8+mDcV///iPEeL///nynv/ABg1hYv/AB3DuQiL/wAdw7n/ABg1hf8AGDWF/wAdw7mLCP8AHcO5i/8AGDWF///nynuL///iPEcIi///4jxH///nynv//+fKe///4jxHiwgO+Fb/AOD1n/8ASi5yFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8CWIaaFf//sxwsi///wXKN///Bco2L//+zHCwIi///sx7o/wA+jXP//8Fv0f8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///PpV6Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58p7///nx7///+I8R4sIi/8BPRmrFf8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwj//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsIi/8AwWqGFf8AHcO5i/8AGDWF///nynuL///iPEcIi///4jxH///nynv//+fKe///4jxHiwj//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDhC/wAYNYX/AB3A/IsIDvf4/wCxhjT/AXtF+BX//+hmYIv//+zdnP//7N2bi///6GZhCIv//sHBsAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8BPj5QBYv/ABeZoP//7N2b/wATImT//+hmYYsIi/8AU5PxFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AQNSwxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCP8AAAAA/wEDUsMV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwgO+Fb/AOD1n/8DQdQzFf//6GZgi///7N2c///s3ZuL///oZmEIi///YODYBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCfHygFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/AAAAAP/+wC+kFf//6GZgi///7N2c///s3ZuL///oZmEIi///YN4cBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCfIeQFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/AAAAAP/+wCzoFf//6GZgi///7N2c///s3ZuL///oZmEIi///YODYBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCfHygFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/AAAAAP8D6FasFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsIi///PpV6Ff//4jxHi///58p7/wAYNYWL/wAdw7kIi/8AHcO5/wAYNYX/ABg1hf8AHcO5iwj/AB3DuYv/ABg1hf//58p7i///4jxHCIv//+I8R///58p7///nynv//+I8R4sIDvf4/wCwZwf/A4cfcBX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJ8h5AWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///YN4cBYv//+hmYP8AEyJl///s3Zz/ABeZn4sIi//9cvmXFf//6GZgi///7N2c///s3ZuL///oZmEIi///YN4cBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCfIeQFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj/AAEfLf8BcE6LFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD//u7qjRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA74Vv8AsfvP/wN4VjEV///xPvX//+2SHv8AAvhV///lG/7/ABJrJf//8T71CP8AB+Jv///5r53/AAlvAv///O8O/wAJYVWLCP8ADIVti/8ADGoT/wAFew7/AAhzY/8ACoi3CP8AUw3t/wBnsfT//9pJcP8AQgkQ///kd+T/ADA3Ewj//+eOT/8AKs8q///xPvX/ABnX+v8ANROB/wBDIsQI/wAOovX/ABKDw////Nks/wAa4UX//+18Pf8ADqL1CP//7X75/wAOoDj//+Ueuv///Nvp///xWk///+18PQj//6ck+P//j5ZI/wAnMrv//7tbmf8AHJ8T///N4hgI/wAYPbn//9WIXP8ADC3o///qrO7//9FFGP//xargCP8AWbXW//1oBjcVi/8ASMmWBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+3NmoFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCP//1UP8//6791AV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL/wMyfikV//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHuj/AD6Nc///wW/R/wBM49SLCP8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwiL//8+lXoV///iPEeL///nynv/ABg4Qov/AB3A/AiL/wAdw7n/ABg1hf8AGDWF/wAdw7mLCP8AHcO5i/8AGDWF///nynuL///iPEcIi///4j8D///nynv//+fHv///4jxHiwgO+Fb/AOD1n///ZsfgFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8E/Fw/Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi//9gdM+Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIi/8BD6b1Ff8ATOPUi/8APo1z/wA+jXOL/wBM49QIi/8ATOPU///Bco3/AD6Nc///sxwsiwj//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsIi/8AwWqGFf8AHcO5i/8AGDWF///nx76L///iPwQIi///4j8D///nynv//+fHv///4jxHiwj//+I8R4v//+fKe/8AGDWFi/8AHcO5CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsIi//910iMFf//sxwsi///wXKN///Bco2L//+zHCwIi///sxws/wA+jXP//8Fyjf8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wW/Q/wA+jXP//7Me6YsIi///PpV6Ff//4jxHi///58p7/wAYOEKL/wAdwPwIi/8AHcD9/wAYNYX/ABg4Qf8AHcO5iwj/AB3DuYv/ABg1hf//58e+i///4j8ECIv//+I/A///58e+///nx7///+I/BIsIDvf4/wCxhjT/AcrdwBX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AbL+cQWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi//+TQGPBYv//+hmYP8AEyJl///s3Zz/ABeZn4sIi//+0VKXFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsIDvf4/wCGyi//AeYcAxWL//9uGsgFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJHlOAWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEI/wAqvAX/AZwseRX/ABeZoIv/ABMiZP8AEyJli/8AF5mfCIv/AJHn9QWL/wAXmaD//+zdm/8AEyJk///oZmGLCP//6GZgi///7N2c///s3ZuL///oZmEIi///bhgLBYv//+hmYP8AEyJl///s3Zz/ABeZn4sIi//8lYvjFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AlZjmRX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA73+P8A5YV4/wGzb+MV/wAONY7/ABLYjP///EAE/wAayKj//+0qMP8ADjsHCP//7Sd0/wAOMtL//+U3WP///EV8///xxPn//+0ndAj//6hv5///i/Gl/wAmjqL//7lGRv8AHCQA///MXbkI/wAYOEL//9ORHv8ADVVJ///nhhv//8/3bP//wS4sCP//8amf///tQBH/AAOUOv//5Sxn/wASv+////GsXAj/AAe+4f//+hIT/wAJH7H///0lwf8ACQ9Iiwj/AAzaNov/AAy2qP8ABcej/wAIay//AAr+Ugj/AFG9hf8Aaukx///a8wH/AEP9kf//5PA8/wAxpZEI///nt1b/ACyHgP//7/bC/wAdbvD/ADZecP8ASA+bCP//zAC7/wGtBZMV/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCR5TgFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCIv//24ayAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCIv//uvswBX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA74Vv8BCbpm/wDzAPwVi/8ARJwzBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//+7Y80Fi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEyJli/8AF5mfCP//qof3/wKYMH4Vi///u2aJBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBEmXcFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCP8AKrwF//wpAD4V/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwiL/wRd7t4V/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAH3Pf/+ujmCFf//sxwsi///wXKN///Bco2L//+zHCwIi///sx7o/wA+jXP//8Fv0f8ATOPUiwj/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCP////1E/wBM49T//8FyjP8APo1z//+zHumLCIv//z6YNxX//+I8R4v//+fKe/8AGDhCi/8AHcD8CIv/AB3Duf8AGDWF/wAYNYX/AB3DuYsI/wAdw7mL/wAYNYX//+fKe4v//+I8Rwj////9RP//4jxH///nynr//+fKe///4j8EiwgO9/j/ALGGNP8A7NQnFf//6GZgi///7N2c///s3ZuL///oZmEIi///bMekBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCTOFwFi/8AF5bk///s3Zv/ABMlIf//6GZhiwj//9VD+/8CTygAFYv//1GBLAWL///oZmD/ABMiZf//7N2c/wAXmZ+LCP8AF5mgi/8AEyJk/wATImWL/wAXmZ8Ii/8Arn7UBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQj/ACq8Bf/+DKMpFf8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AnYhTBX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA74Vv8Atjmb/wJZr0oVi///u2aJBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wBEmXcFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCP8AKrwE//0e6pMV/wAy0fOL/wApMqX/ACkypov/ADLR8giL/wAy0fP//9bNWv8AKTKl///NLg6LCP//zS4Ni///1s1b///WzVqL///NLg4Ii///zS4N/wApMqb//9bNW/8AMtHyiwj/AAAAAP8E3Kw5Ff8AMtHzi/8AKTKl/wApMqaL/wAy0fIIi/8AMtHz///WzVr/ACkypf//zS4Oiwj//80uDYv//9bNW///1s1ai///zS4OCIv//80uDf8AKTKm///WzVv/ADLR8osI/wAAAAD//o85HhX/AEzj1Iv/AD6Nc/8APo1zi/8ATOPUCIv/AEzj1P//wXKN/wA+jXP//7McLIsI//+zHCyL///Bco3//8FyjYv//7McLAiL//+zHCz/AD6Nc///wXKN/wBM49SLCIv/AMFnyhX/AB3DuYv/ABg1hf//58p7i///4jxHCIv//+I8R///58p7///nynv//+I8R4sI///iPEeL///nynv/ABg1hYv/AB3DuQiL/wAdw7n/ABg4Qv8AGDWF/wAdwPyLCIv//e00xhX//7McLIv//8Fyjf//wXKNi///sxwsCIv//7McLP8APo1z///Bco3/AEzj1IsI/wBM49SL/wA+jXP/AD6Nc4v/AEzj1AiL/wBM49T//8Fyjf8APo1z//+zHCyLCIv//z6VexX//+I8R4v//+fKe/8AGDhCi/8AHcD8CIv/AB3A/f8AGDWF/wAYOEH/AB3DuYsI/wAdw7mL/wAYNYX//+fHvov//+I/BAiL///iPwP//+fKe///58e////iPEeLCA73+P8AhIkZ/wPH8LYVi///XfupBYv//+hmYP8AEyJl///s3Zz/ABeZn4sI/wAXmaCL/wATImT/ABMiZYv/ABeZnwiL/wCiBFcFi/8AF5mg///s3Zv/ABMiZP//6GZhiwj//+hmYIv//+zdnP//7N2bi///6GZhCP8AVXgJ//zpQKUVi/8AogRXBYv/ABeZoP//7N2b/wATImT//+hmYYsI///oZmCL///s3Zz//+zdm4v//+hmYQiL//9d/mQFi///6GZg/wATImX//+zdnP8AF5mfiwj/ABeZoIv/ABMiZP8AEx+oi/8AF5mgCP//14US/wOkF3cV/wAy0HCL/wApMWz/ACkxbIv/ADLQcAiL/wAy0HD//9bOlP8AKTFs///NL5CLCP//zS+Qi///1s6U///WzpSL///NL5AIi///zS+Q/wApMWz//9bOlP8AMtBwiwj/AAAAAP/7Foy2Ff8AMtBwi/8AKTFs/wApMWyL/wAy0HAIi/8AMtBw///WzpT/ACkxbP//zS+Qiwj//80vkIv//9bOlP//1s6Ui///zS+QCIv//80vkP8AKTFs///WzpT/ADLQcIsI/wAAAAD/AnS4RxX/ADLQcIv/ACkxbP8AKTFsi/8AMtBwCIv/ADLQcP//1s6U/wApMWz//80vkIsI///NL5CL///WzpT//9bOlIv//80vkAiL///NL5D/ACkxbP//1s6U/wAy0HCLCA73WA4AAAAAAAEAAAAAAAAAHAAAAAFmc2xmAAAAHAAAAJ57ImV4dFZlcnNpb24iOiIyLjAuNCIsInNjYWxpbmdGYWN0b3IiOjEwLjY4MzYxMTEyNjE3MzY1NSwic3BhY2luZyI6eyJtb2RlIjoiZGVmYXVsdCIsImRhdGEiOnsiZGVmYXVsdEJlYXJpbmciOjg1LjUxNjk2NzkwNTgxNTcyfX0sImFwcGxpY2F0aW9uIjoiSUxMVVNUUkFUT1IifQAA)}
#db{position:fixed;z-index:30;inset:2.5vh 2vw;display:flex;flex-direction:column;box-sizing:border-box;padding:10px 16px 12px 30px;color:#cdeeff;font:13px/1.45 "Bahnschrift","Segoe UI",system-ui,sans-serif;letter-spacing:.3px;
background:repeating-linear-gradient(0deg,rgba(90,170,255,.045) 0 1px,transparent 1px 4px),radial-gradient(ellipse at 50% 40%,rgba(16,52,92,.86),rgba(3,10,22,.95));
border:2px solid rgba(95,185,255,.85);clip-path:polygon(0 22px,22px 0,calc(100% - 90px) 0,calc(100% - 70px) 8px,100% 8px,100% calc(100% - 22px),calc(100% - 22px) 100%,70px 100%,50px calc(100% - 8px),0 calc(100% - 8px));box-shadow:inset 0 0 40px rgba(60,150,255,.35)}
#db[hidden]{display:none}#db.anc,#db.anc button,#db.anc text{font-family:dbAnc,monospace}
#db .rail{position:absolute;left:6px;top:34px;bottom:20px;width:18px;overflow:hidden;font:13px/1.25 dbDot;color:#4aa8ff;opacity:.75;word-break:break-all;pointer-events:none}
#db header{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid #2f6da8;padding-bottom:7px}
#db header b{font-size:17px;letter-spacing:3px;text-transform:uppercase;text-shadow:0 0 10px #3d9dff}#db header i{font:12px dbDot;color:#5fb4ff;font-style:normal;white-space:nowrap;overflow:hidden;flex:1;min-width:0}
#db button{font:inherit;color:#cdeeff;background:rgba(30,90,150,.25);border:1px solid #4a9be0;border-radius:2px 12px 2px 12px;padding:5px 12px;cursor:pointer;letter-spacing:1px}
#db button:hover{background:rgba(60,140,220,.4)}#db button.on{background:#ffb000;border-color:#ffd870;color:#180c00}
#db .body{flex:1;display:flex;gap:12px;min-height:0;padding-top:10px}
#db nav{width:190px;flex:none;overflow:auto;display:flex;flex-direction:column;gap:4px}#db nav button{text-align:left;border-radius:14px 2px 2px 2px;font-size:12px;border-color:#7d2a22;border-left:5px solid #c8402f}#db nav button.on{border-color:#ffd870}
#db main{flex:1;min-width:0;overflow:auto;padding-right:4px;overflow-wrap:anywhere}
#db h3{margin:0 0 8px;font-size:16px;letter-spacing:2px;text-transform:uppercase;color:#8fd4ff;border-bottom:3px double #2f6da8;padding-bottom:4px}
#db h4{margin:12px 0 4px;color:#ffc23a;letter-spacing:1px}#db p{margin:7px 0}
#db table{border-collapse:separate;border-spacing:0 2px;width:100%;margin:6px 0}#db th{color:#180c00;background:#4a9be0;text-align:left;padding:3px 8px;border-radius:10px 0 0 0}#db th+th{border-radius:0}
#db td{background:rgba(40,110,180,.16);border-bottom:1px solid #24507d;padding:3px 8px;vertical-align:top}#db td:first-child{border-left:4px solid #4a9be0;color:#8fd4ff}
#db .gauges{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-around}#db .g{width:108px;text-align:center}#db .g svg{width:100px;height:100px;display:block;margin:auto}#db .g span{font-size:12px;letter-spacing:1px;text-transform:uppercase}#db .g small{display:block;font-size:11px;color:#7fb8e8}
#db .two{display:flex;gap:12px;flex-wrap:wrap;margin-top:8px}#db .panel{flex:1;min-width:250px;border:1px solid #2f6da8;border-radius:4px 22px 4px 4px;padding:8px 10px;background:rgba(8,28,52,.5)}
#db .wide{flex-basis:100%}#db canvas{width:100%;height:auto;display:block}
#db .warn td:last-child{color:#ffb000}#db .bad td:last-child{color:#ff5a46}#db .alert{border-color:#ff5a46;color:#ffd2cc}
#db .roster{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px}#db .man{border-left:4px solid #4a9be0;background:rgba(40,110,180,.16);padding:3px 8px;border-radius:0 10px 0 0}#db .man b{display:block;font-weight:600}#db .man span{font-size:11px;color:#8fd4ff}#db .man.warn{border-color:#ffb000}#db .man.warn span{color:#ffb000}#db .man.bad{border-color:#ff5a46}#db .man.bad span{color:#ff5a46}
#db .gals{margin-bottom:6px}#db .net{border:1px solid #2f6da8;border-radius:4px 22px 4px 4px;background:rgba(4,16,34,.6);cursor:pointer;margin-bottom:8px}#db .adr i{font:24px sgu,monospace;font-style:normal;margin-right:5px;color:#fff}#db .log tr[data-a]{cursor:pointer}
#db #dbnow{white-space:pre-line;color:#9fd0ff;margin-top:8px;font-size:12px}
@media(max-width:640px){#db .body{flex-direction:column}#db nav{width:auto;flex-direction:row;flex:none}#db nav button{white-space:nowrap}#db header i{display:none}}`;
  document.head.appendChild(css);
  const box = document.createElement("div");
  box.id = "db";
  box.hidden = true;
  box.innerHTML =
    '<div class="rail"></div><header><b>Destiny ship database</b><i>ancient systems destiny ancient systems destiny ancient systems destiny</i><button data-x="lang"></button><button data-x="close">Close</button></header><div class="body"><nav></nav><main></main></div>';
  box.querySelector(".rail").textContent = "destinysystemsarchivegatehullshieldpower".repeat(4);
  document.body.appendChild(box);
  /* the records themselves, unchanged: one console page per record */
  const src = document.createElement("div");
  src.innerHTML = H;
  const records = [...src.querySelectorAll("details")].map((d) => {
    const t = d.querySelector("summary").textContent;
    d.querySelector("summary").remove();
    return [t, d.innerHTML];
  });
  const pages = [["Ship Status", null], ["Crew", null], ["Stargate Network", null], ["Battle Log", null], ["Ship's Log", null], ...records],
    nav = box.querySelector("nav"),
    main = box.querySelector("main"),
    lang = box.querySelector('[data-x="lang"]');
  let page = 0,
    anc = nn.get("dbAncient", !1),
    base = null;
  const setLang = () => {
    box.classList.toggle("anc", anc);
    lang.textContent = anc ? "Show English" : "Show Ancient";
  };
  const open = (n) => {
    page = n;
    [...nav.children].forEach((c, i) => c.classList.toggle("on", i === n));
    main.scrollTop = 0;
    if (n === 1) {
      main.innerHTML = "<h3>Crew</h3><div></div>";
      crewSeen = "";
      now();
    } else if (n === 2) {
      netUI();
      now();
    } else if (n === 3) {
      main.innerHTML = "<h3>Battle Log</h3><div></div>";
      logSeen = "";
      now();
    } else if (n === 4) {
      main.innerHTML = "<h3>Ship's Log</h3><div></div>";
      logSeen = "";
      now();
    } else if (n) main.innerHTML = "<h3>" + pages[n][0] + "</h3>" + pages[n][1];
    else {
      main.innerHTML =
        '<h3>Ship Status</h3><div class="gauges"></div><div class="two"><div class="panel wide dmg"><h4>Hull schematic and damage</h4><canvas width="900" height="400"></canvas><div class="rep"></div></div><div class="panel sys"></div><div class="panel sup"></div></div><div id="dbnow"></div>';
      now();
    }
  };
  pages.forEach(([t], i) => {
    const b = document.createElement("button");
    b.textContent = t;
    b.onclick = () => open(i);
    nav.appendChild(b);
  });
  box.querySelector("header").onclick = (e) => {
    const x = e.target.dataset.x;
    x === "close" && (box.hidden = !0);
    x === "lang" && ((anc = !anc), nn.set("dbAncient", anc), setLang());
  };
  const gauge = (name, pct, label, sub) => {
    const p = Math.max(0, Math.min(100, pct)),
      c =
        name === "Power"
          ? Math.round(p) <= 10
            ? "#ff3b30"
            : p > 60
              ? "#58c4ff"
              : "#ffb000"
          : p > 60
            ? "#58c4ff"
            : p > 30
              ? "#ffb000"
              : "#ff4a36",
      arc = (r, w, col, da, extra) =>
        '<circle cx="50" cy="50" r="' +
        r +
        '" fill="none" stroke="' +
        col +
        '" stroke-width="' +
        w +
        '" stroke-dasharray="' +
        da +
        '" ' +
        (extra || "") +
        "/>";
    return (
      '<div class="g"><svg viewBox="0 0 100 100">' +
      arc(46, 1.5, "#bfe6ff", "60 6 20 6") +
      arc(39, 7, "#12365c", "") +
      arc(39, 7, c, (p * 2.45).toFixed(1) + " 400", 'transform="rotate(-90 50 50)"') +
      arc(30, 1, "#3d7db8", "3 3") +
      '<text x="50" y="55" text-anchor="middle" fill="#fff" font-size="' +
      (label.length > 4 ? 13 : 17) +
      '">' +
      label +
      "</text></svg><span>" +
      name +
      "</span><small>" +
      sub +
      "</small></div>"
    );
  };
  /* top view drawn from the real hull mesh: bow to the left, starboard up */
  function schematic() {
    if (base) return base;
    let best = null;
    zt.updateMatrixWorld(!0);
    zt.traverse((o) => {
      const p = o.isMesh && !o.userData.fx && !o.material.transparent && o.geometry.attributes.position;
      p &&
        (!best ||
          (o.geometry.index || p).count > (best.geometry.index || best.geometry.attributes.position).count) &&
        (best = o);
    });
    if (!best || (best.geometry.index || best.geometry.attributes.position).count < 3e3) return null;
    const m = zt.matrixWorld.clone().invert().multiply(best.matrixWorld),
      P = best.geometry.attributes.position,
      I = best.geometry.index,
      N = I ? I.count : P.count,
      v = ve(0, 0, 0),
      q = new Float32Array(N * 2);
    let x0 = 1e9,
      x1 = -1e9,
      z0 = 1e9,
      z1 = -1e9;
    for (let j = 0; j < N; j++) {
      v.fromBufferAttribute(P, I ? I.getX(j) : j).applyMatrix4(m);
      q[j * 2] = v.z;
      q[j * 2 + 1] = v.x;
      v.x < x0 && (x0 = v.x);
      v.x > x1 && (x1 = v.x);
      v.z < z0 && (z0 = v.z);
      v.z > z1 && (z1 = v.z);
    }
    const cv = document.createElement("canvas");
    cv.width = 900;
    cv.height = 400;
    const g = cv.getContext("2d"),
      k = Math.min(860 / (z1 - z0), 370 / (x1 - x0)),
      X = (z) => 450 + (z - (z0 + z1) / 2) * k,
      Y = (x) => 200 - (x - (x0 + x1) / 2) * k;
    g.strokeStyle = "rgba(150,215,255,.11)";
    g.fillStyle = "rgba(50,130,220,.035)";
    g.lineWidth = 0.6;
    for (let j = 0; j + 2 < N; j += 3) {
      g.beginPath();
      g.moveTo(X(q[j * 2]), Y(q[j * 2 + 1]));
      g.lineTo(X(q[j * 2 + 2]), Y(q[j * 2 + 3]));
      g.lineTo(X(q[j * 2 + 4]), Y(q[j * 2 + 5]));
      g.closePath();
      g.fill();
      g.stroke();
    }
    return (base = { cv, X, Y, k, z0, z1 });
  }
  const zone = (c, s) => {
    const f = (c.z - s.z0) / (s.z1 - s.z0);
    return (
      (f < 0.34 ? "Forward" : f < 0.67 ? "Midship" : "Aft") +
      " " +
      (c.x < -8 ? "port" : c.x > 8 ? "starboard" : "centreline")
    );
  };
  const rows = (title, list) =>
    "<h4>" +
    title +
    "</h4><table>" +
    list
      .map(([a, b, c]) => '<tr class="' + (c || "") + '"><td>' + a + "</td><td>" + b + "</td></tr>")
      .join("") +
    "</table>";
  /* battle log: every fight Destiny has been in, newest first */
  let logSeen = "";
  function logView() {
    const el = main.querySelector("div");
    if (!el) return;
    const list = nn.get("battleLog", []);
    const html = list.length
      ? '<div class="two">' +
        list
          .map(
            (e) =>
              '<div class="panel">' +
              rows(e.title, [["When", new Date(e.when).toLocaleString()], ...e.rows]) +
              "</div>",
          )
          .join("") +
        "</div>"
      : "<p>No battles recorded yet.</p>";
    html !== logSeen && (el.innerHTML = logSeen = html);
  }
  function shipView() {
    const el = main.querySelector("div");
    if (!el) return;
    const list = nn.get("shipLog", []);
    const html = list.length
      ? '<div class="panel">' +
        rows(
          "Entries, newest first",
          list.map((e) => [new Date(e.when).toLocaleString(), e.text]),
        ) +
        "</div>"
      : "<p>Nothing recorded yet.</p>";
    html !== logSeen && (el.innerHTML = logSeen = html);
  }
  /* crew: command staff from the records, then the simulated roster */
  let crewSeen = "";
  const command = (() => {
    const h = [...src.querySelectorAll("h4")];
    const t = [...src.querySelectorAll("table")].find((t) => t.rows[0].cells[0].textContent === "Position");
    return t ? [...t.rows].slice(1).map((r) => [r.cells[0].textContent, r.cells[1].textContent]) : [];
  })();
  function crewView() {
    const I = window.GATEINFO && GATEINFO(),
      el = main.querySelector("div");
    if (!I || !el) return;
    const away = new Map();
    for (const m of I.out) {
      const w = I.worlds[m.id];
      for (const n of m.who)
        away.set(n, m.dial ? "Dialling " + w.name : (m.back ? "Returning from " : "On ") + w.name);
    }
    const off = I.out.reduce((a, m) => a + m.who.length, 0),
      list = [
        ...I.crew.map((n) => [n, away.get(n) || "Aboard", away.has(n) ? "warn" : ""]),
        ...I.dead.map((n) => [n, "Lost", "bad"]),
      ];
    const html =
      '<div class="two"><div class="panel"><h4>Complement</h4><table><tr><td>Alive</td><td>' +
      I.crew.length +
      "</td></tr><tr><td>Aboard</td><td>" +
      (I.crew.length - off) +
      "</td></tr><tr><td>Off world</td><td>" +
      off +
      '</td></tr><tr class="' +
      (I.lost ? "bad" : "") +
      '"><td>Lost</td><td>' +
      I.lost +
      '</td></tr></table></div><div class="panel">' +
      rows("Command personnel", command) +
      '</div></div><h4>Ship roster (simulated)</h4><div class="roster">' +
      list
        .map(([n, st, c], i) => '<div class="man ' + c + '"><b>' + n + "</b><span>" + st + "</span></div>")
        .join("") +
      "</div>";
    html !== crewSeen && (el.innerHTML = crewSeen = html);
  }
  /* stargate network: gates only, one cluster per FTL stop along the route */
  let gal = null,
    pick = null,
    netSeen = "",
    dots = [];
  const glyphs = (a) => '<span class="adr">' + [...a].map((c) => "<i>" + c + "</i>").join("") + "</span>";
  function netUI() {
    netSeen = "";
    main.innerHTML =
      '<h3>Stargate Network</h3><div class="gals"></div><canvas class="net" width="900" height="520"></canvas><p><span style="color:#fff">\u25ce wormhole open</span> &nbsp; <span style="color:#58e0ff">\u25ce in range</span> &nbsp; <span style="color:#ffb000">\u25ce visited</span> &nbsp; <span style="color:#6d9ccc">\u25ce passed by</span> &nbsp; Tap a gate for its address.</p><div class="info panel"></div><div class="log"></div>';
    main.querySelector(".net").onclick = (e) => {
      const r = e.target.getBoundingClientRect(),
        x = ((e.clientX - r.left) * 900) / r.width,
        y = ((e.clientY - r.top) * 520) / r.height;
      let best = null,
        d = (900 / r.width) * 22;
      for (const p of dots) {
        const q = Math.hypot(p.x - x, p.y - y);
        q < d && ((d = q), (best = p));
      }
      if (best) {
        pick = best.g.addr;
        netSeen = "";
        now();
      }
    };
    main.querySelector(".log").onclick = (e) => {
      const t = e.target.closest("tr[data-a]");
      t && ((pick = t.dataset.a), (netSeen = ""), (main.scrollTop = 0), now());
    };
    main.querySelector(".gals").onclick = (e) => {
      const g = e.target.dataset.g;
      g && ((gal = +g), (pick = null), (netSeen = ""), now());
    };
  }
  const status = (g, here) =>
    g.done ? "Visited, stripped" : g.sent ? "Visited" : here ? "In range" : "Passed by";
  function netView() {
    const I = window.GATEINFO && GATEINFO(),
      cv = main.querySelector(".net");
    if (!I || !cv) return;
    const h = I.history,
      near = new Set(_t === "cruise" ? I.worlds.map((w) => w.addr) : []),
      open = new Set(I.out.filter((m) => !m.dial).map((m) => I.worlds[m.id].addr));
    const gals = [...new Set(h.map((g) => g.galaxy))],
      cur = Kn ? Kn.galaxy : gals[gals.length - 1];
    if (gal === null || !gals.includes(gal)) gal = gals.includes(cur) ? cur : gals[gals.length - 1];
    const list = h.filter((g) => g.galaxy === gal),
      sel = h.find((g) => g.addr === pick) || list.find((g) => open.has(g.addr)) || list[list.length - 1];
    const key = JSON.stringify([
      gal,
      sel && sel.addr,
      anc,
      [...near],
      [...open],
      list.map((g) => g.addr + !!g.sent + !!g.done),
    ]);
    if (key === netSeen) return;
    netSeen = key;
    main.querySelector(".gals").innerHTML = gals
      .map(
        (n) => '<button data-g="' + n + '" class="' + (n === gal ? "on" : "") + '">Galaxy ' + n + "</button>",
      )
      .join(" ");
    const c = cv.getContext("2d");
    c.clearRect(0, 0, 900, 520);
    dots = [];
    if (!list.length) {
      c.fillStyle = "#8fd4ff";
      c.font = "18px system-ui";
      c.fillText("No gates logged yet", 360, 260);
      return;
    }
    c.strokeStyle = "rgba(90,170,255,.16)";
    c.lineWidth = 1;
    for (let r = 60; r < 460; r += 55) {
      c.beginPath();
      c.ellipse(450, 260, r, r * 0.56, 0, 0, 7);
      c.stroke();
    }
    const stops = [...new Set(list.map((g) => g.stop))].slice(-40),
      n = stops.length,
      at = (i) => {
        const a = i * 0.72 + 1.2,
          r = n < 2 ? 0 : 60 + 330 * Math.sqrt(i / Math.max(n - 1, 7));
        return [450 + Math.cos(a) * r, 260 + Math.sin(a) * r * 0.56];
      };
    c.setLineDash([6, 5]);
    c.strokeStyle = "#4a9be0";
    c.lineWidth = 1.5;
    c.beginPath();
    stops.forEach((_, i) => {
      const [x, y] = at(i);
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    });
    c.stroke();
    c.setLineDash([]);
    stops.forEach((st, i) => {
      const [x, y] = at(i),
        gates = list.filter((g) => g.stop === st);
      gates.forEach((g, k) => {
        const a = k * 2.094 + i,
          gx = x + Math.cos(a) * 24,
          gy = y + Math.sin(a) * 24,
          col = open.has(g.addr) ? "#ffffff" : g.sent ? "#ffb000" : near.has(g.addr) ? "#58e0ff" : "#4a78a8";
        c.strokeStyle = "rgba(90,170,255,.5)";
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(gx, gy);
        c.stroke();
        c.strokeStyle = col;
        c.lineWidth = 3;
        c.beginPath();
        c.arc(gx, gy, 8, 0, 7);
        c.stroke();
        c.lineWidth = 1;
        c.beginPath();
        c.arc(gx, gy, 4, 0, 7);
        c.stroke();
        for (let q = 0; q < 9; q++) {
          const b = q * 0.698;
          c.fillStyle = col;
          c.fillRect(gx + Math.cos(b) * 11 - 1, gy + Math.sin(b) * 11 - 1, 2, 2);
        }
        if (sel && g.addr === sel.addr) {
          c.strokeStyle = "#ff5a46";
          c.lineWidth = 2;
          c.strokeRect(gx - 15, gy - 15, 30, 30);
        }
        dots.push({ x: gx, y: gy, g });
      });
    });
    main.querySelector(".info").innerHTML = sel
      ? "<h4>" +
        sel.name +
        "</h4>" +
        glyphs(sel.addr) +
        "<table><tr><td>Address</td><td>" +
        sel.addr.split("").join(" ") +
        "</td></tr><tr><td>Galaxy</td><td>" +
        sel.galaxy +
        "</td></tr><tr><td>Status</td><td>" +
        (open.has(sel.addr) ? "Wormhole active" : status(sel, near.has(sel.addr))) +
        "</td></tr><tr><td>Food</td><td>" +
        sel.food +
        " rations</td></tr><tr><td>Water</td><td>" +
        sel.water +
        " L</td></tr><tr><td>Found</td><td>" +
        new Date(sel.at).toLocaleString() +
        "</td></tr></table>"
      : "";
    main.querySelector(".log").innerHTML =
      "<h4>Gate addresses (" +
      list.length +
      ")</h4><table><tr><th>Planet</th><th>Address</th><th>Status</th></tr>" +
      [...list]
        .reverse()
        .map(
          (g) =>
            '<tr data-a="' +
            g.addr +
            '"><td>' +
            g.name +
            "</td><td>" +
            glyphs(g.addr) +
            " " +
            g.addr +
            "</td><td>" +
            status(g, near.has(g.addr)) +
            "</td></tr>",
        )
        .join("") +
      "</table>";
  }
  function now() {
    if (page === 1) return crewView();
    if (page === 2) return netView();
    if (page === 3) return logView();
    if (page === 4) return shipView();
    if (page) return;
    const $ = (s) => main.querySelector(s);
    if (!$(".gauges")) return;
    const g = nn.get("gate", null) || {},
      free = nn.get("freePlay", !1),
      crew = g.crew ? g.crew.length : 82,
      food = g.food ?? 1640,
      water = g.water ?? 3690,
      hull = DOOM.state === 2 ? 0 : DM.shield === null ? nn.get("hull", 100) : DM.hull,
      shield = DM.shield === null ? nn.get("shield", 100) : DM.shield,
      fuel = war.fuel() * 100,
      fd = Math.floor(food / (crew || 1)),
      wd = Math.floor(water / (crew * 3 || 1));
    $(".gauges").innerHTML =
      gauge("Hull", hull, Math.floor(hull) + "%", hull >= 100 ? "Intact" : "Damaged") +
      gauge(
        "Shields",
        shield,
        Math.floor(shield) + "%",
        war.on ? "Under fire" : shield < 100 ? "Recharging" : "Holding",
      ) +
      gauge("Power", fuel, Math.round(fuel) + "%", gt === "skim" ? "Collecting" : "Stellar reserve") +
      gauge("Crew", (crew / 82) * 100, "" + crew, "Lost " + (g.lost || 0)) +
      gauge(
        "Food",
        free ? 100 : (fd / 20) * 100,
        free ? "MAX" : fd + "d",
        free ? "Unlimited" : Math.round(food) + " rations",
      ) +
      gauge(
        "Water",
        free ? 100 : (wd / 15) * 100,
        free ? "MAX" : wd + "d",
        free ? "Unlimited" : Math.round(water) + " L",
      );
    const s = schematic(),
      cv = $("canvas"),
      c = cv.getContext("2d"),
      scars = DM.scars.filter((e) => e.life > 0);
    c.clearRect(0, 0, 900, 400);
    if (s) {
      c.drawImage(s.cv, 0, 0);
      const zones = {};
      for (const e of scars) {
        const n = zone(e, s);
        zones[n] = (zones[n] || 0) + 1;
        const x = s.X(e.z),
          y = s.Y(e.x),
          r = e.r * s.k * 0.9,
          gr = c.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, "rgba(255,140,0,.6)");
        gr.addColorStop(1, "rgba(255,60,20,0)");
        c.fillStyle = gr;
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.fill();
      }
      c.fillStyle = "#8fd4ff";
      c.font = "16px " + (anc ? "dbAnc" : "system-ui");
      c.fillText("BOW", 10, 390);
      c.textAlign = "right";
      c.fillText("STERN", 890, 390);
      c.textAlign = "left";
      const list = Object.entries(zones).sort((a, b) => b[1] - a[1]);
      $(".rep").innerHTML = DOOM.state
        ? rows("Damage report", [["All sections", DOOM.state === 2 ? "Ship lost" : "Hull failing", "bad"]])
        : list.length
          ? rows(
              "Damage report",
              list.map(([n, k]) => [
                n,
                (k > 3 ? "Heavy" : k > 1 ? "Moderate" : "Light") +
                  " scorching, " +
                  (war.on ? "under attack" : DM.quiet > 8 ? "repairs under way" : "awaiting repair"),
                k > 3 ? "bad" : "warn",
              ]),
            )
          : "<p>" +
            (hull < 100
              ? "Minor wear only. Repairs in progress."
              : "No damage detected. All hull sections intact.") +
            "</p>";
    } else $(".rep").innerHTML = "<p>Schematic loading</p>";
    $(".dmg").classList.toggle("alert", hull < 70 || !!DOOM.state);
    const G = window.GATE3D && GATE3D.get && GATE3D.get(),
      cond = (v, w, b) => (v < b ? "bad" : v < w ? "warn" : "");
    $(".sys").innerHTML = rows("Systems", [
      ["FTL drive", _t === "ftl" ? "Engaged" : _t === "charge" ? "Charging" : "Ready"],
      ["Sublight engines", _t === "ftl" ? "Standby" : gt === "coast" ? "Coasting" : "Online"],
      ["Energy collection", gt === "skim" ? "Collecting from star" : "Standby"],
      ["Shields", Math.floor(shield) + "%", cond(shield, 100, 30)],
      ["Hull integrity", Math.floor(hull) + "%", cond(hull, 100, 40)],
      ["Weapons", war.on ? "Engaging " + war.foes.length + " hostiles" : "Standby", war.on ? "warn" : ""],
      ["Life support", "Degraded", "warn"],
      [
        "Stargate",
        G && G.open ? "Wormhole active" : G && G.lit ? "Dialling" : _t === "ftl" ? "Out of range" : "Idle",
      ],
      [
        "Shuttles",
        PILOT.shuttle
          ? "Under manual control"
          : war.ms
            ? "Away mission"
            : mi.shuttle.on
              ? "Docked"
              : "Deployed",
      ],
      ["Seed ship", mi.seed.on ? "Docked" : "Free flight"],
      [
        "Black hole",
        BH && BH.here && !EMPTY ? "In sight, safe distance" : "None in range",
        BH && BH.here && !EMPTY ? "warn" : "",
      ],
    ]);
    $(".sup").innerHTML = rows("Voyage and stores", [
      ["Galaxy", Kn ? "" + Kn.galaxy : "-"],
      ["Mode", free ? "Free play" : window.PLAYING && PLAYING() ? "You are in command" : "Auto play"],
      ["Medical kits", g.meds ?? "-"],
      ["Spare parts", g.parts ?? "-"],
      ["Ore", (g.ore ?? 0) + " kg"],
    ]);
    $("#dbnow").textContent = window.SUPPLY ? SUPPLY() : "";
  }
  setLang();
  open(0);
  const b = document.createElement("button");
  b.id = "bDB";
  b.textContent = "Ship database";
  b.onclick = () => {
    box.hidden = !box.hidden;
    if (!box.hidden) {
      now();
      const g = document.getElementById("sg");
      g && (g.hidden = true);
    }
  };
  (
    [...document.querySelectorAll("#ui .grp")]
      .find((g) => g.firstChild.textContent.startsWith("Ship"))
      ?.querySelector(".pan") || document.getElementById("ui")
  ).appendChild(b);
  document.getElementById("bGate").addEventListener("click", () => (box.hidden = true));
  setInterval(() => box.hidden || now(), 1000);
})();
