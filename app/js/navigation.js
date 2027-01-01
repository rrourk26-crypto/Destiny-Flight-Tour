var NAV = {
  cache: null,
  s: null,
  metG: -1,
  state() {
    let K = ec();
    if (!this.s) this.s = nn.get("nav", null);
    if (!this.s || this.s.galaxy !== K.galaxy)
      ((this.s = { galaxy: K.galaxy, at: null, queue: [], flight: null }), this.save());
    if (K.phase === "coast" && (this.s.queue.length || this.s.at !== null))
      ((this.s.queue = []), (this.s.at = null), this.save());
    return this.s;
  },
  save() {
    nn.set("nav", this.s);
  },
  R: 1.125,
  range(f) {
    return Math.max(0, f - 0.2) * this.R;
  },
  cost(d) {
    return Math.max(0.2, d / this.R);
  },
  point(id) {
    if (Array.isArray(id)) return id;
    /* a jump aims at the last sensor fix, not at where they are now */
    if (id === "rd" || id === "td") return WANDER.contact(id);
    const o = id === null ? null : this.systems()[id];
    return o ? [o.x, o.y] : Qx(ec().across);
  },
  gap(a, b) {
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  },
  plan() {
    let s = this.state(),
      from = this.pos(),
      fuel = war.fuel();
    for (const id of s.queue) {
      const to = this.point(id);
      ((fuel = Math.max(0.2, fuel - this.cost(this.gap(from, to)))), (from = to), fuel <= 0.25 && (fuel = 1));
    }
    return { from, range: this.range(fuel) };
  },
  reach(id) {
    const p = this.plan();
    return this.gap(p.from, this.point(id)) <= p.range + 1e-6;
  },
  systems() {
    let g = this.state().galaxy;
    if (this.cache && this.cache.g === g) return this.cache.list;
    if (!qh) return [];
    let a = (g * 7919 + 17) >>> 0,
      rnd = () => {
        a = (a + 1831565813) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      },
      pick = (l) => l[(rnd() * l.length) | 0],
      worlds = Ta.names,
      L = "ABCDEFGHJKLMNPRSTUVWXYZ",
      stars = [
        ["Red dwarf", "#ff8a6a"],
        ["Orange star", "#ffbe73"],
        ["Yellow star", "#ffe9a3"],
        ["White star", "#eef4ff"],
        ["Blue giant", "#9cc4ff"],
      ],
      notes = [
        "Stargate detected",
        "Stargate detected",
        "Ancient signal",
        "Ruins on the surface",
        "Breathable atmosphere",
        "Mineable ore",
        "Water ice",
        "Unexplored",
        "Unexplored",
        "Unexplored",
      ],
      make = (name, x, y, extra) => {
        let st = pick(stars),
          n = 1 + ((rnd() * 6) | 0),
          planets = [];
        for (let k = 0; k < n; k++)
          planets.push({ w: pick(worlds), r: k, a: rnd() * 6.28, v: 0.25 / (k + 1) + rnd() * 0.05 });
        return Object.assign(
          {
            name,
            x,
            y,
            star: st[0],
            color: st[1],
            planets,
            world: planets[(rnd() * n) | 0].w,
            note: pick(notes),
          },
          extra || {},
        );
      },
      list = [];
    for (let k = 1; k <= 4; k++) {
      let [x, y] = Qx(k / 4);
      list.push(make("Recharge star " + k, x, y, { route: k, color: "#ffc24d", star: "Yellow star" }));
    }
    {
      let [x, y] = Qx(0.44 + rnd() * 0.12),
        side = rnd() < 0.5 ? -1 : 1;
      list.push(
        make(
          "P" + (2 + ((rnd() * 8) | 0)) + "S-" + (100 + ((rnd() * 900) | 0)),
          x,
          y + side * (0.1 + rnd() * 0.12),
          { seed: !0, note: "Seed ship signal" },
        ),
      );
    }
    for (let k = 0; k < 4e3 && list.length < 425; k++) {
      let f = ((rnd() * qh.n) | 0) * 3,
        x = qh.pos[f] / 16e3 + (rnd() - 0.5) * 0.02,
        y = qh.pos[f + 1] / 16e3 + (rnd() - 0.5) * 0.02;
      if (Math.hypot(x, y) > 1.08 || list.some((o) => Math.hypot(o.x - x, o.y - y) < 0.022)) continue;
      list.push(
        make(
          "P" + (2 + ((rnd() * 8) | 0)) + L[(rnd() * L.length) | 0] + "-" + (100 + ((rnd() * 900) | 0)),
          x,
          y,
        ),
      );
    }
    this.cache = { g, list };
    return list;
  },
  pos() {
    let s = this.state(),
      K = ec(),
      l = this.systems(),
      home = Qx(K.across),
      at = (id) => (Array.isArray(id) ? id : id !== null && l[id] ? [l[id].x, l[id].y] : home),
      f = s.flight;
    if (f && _t === "ftl") {
      let u = Math.min(1, Qn / 33),
        e = u * u * (3 - 2 * u),
        b = at(f.to);
      return [f.from[0] + (b[0] - f.from[0]) * e, f.from[1] + (b[1] - f.from[1]) * e];
    }
    return at(s.at);
  },
  met() {
    let g = this.s ? this.s.galaxy : this.state().galaxy;
    return this.metG === g || (nn.get("seedMet", 0) === g ? ((this.metG = g), !0) : !1);
  },
  seedWith() {
    return mi.seed.on || ec().across >= 0.5 || this.met();
  },
  queue(id) {
    let s = this.state();
    if (
      ec().phase === "coast" ||
      s.queue.length >= 2 ||
      s.queue[s.queue.length - 1] === id ||
      (!s.queue.length && s.at === id) ||
      !this.reach(id)
    )
      return;
    (s.queue.push(id), this.save());
  },
  clear() {
    let s = this.state();
    ((s.queue = []), this.save());
  },
  depart() {
    let s = this.state(),
      from = this.pos();
    if (TOSTAR) return ((s.flight = null), this.save(), 0.2);
    const range = this.range(war.fuel());
    s.queue.length && this.gap(from, this.point(s.queue[0])) > range + 1e-6 && (s.queue = []);
    let to = s.queue.length ? s.queue[0] : null;
    const rd = to === "rd" || to === "td" ? to : !1;
    rd && (to = this.point(rd));
    if (to === null && s.at !== null) {
      const home = Qx(ec().across),
        d = this.gap(from, home);
      d > range &&
        (to = [from[0] + ((home[0] - from[0]) * range) / d, from[1] + ((home[1] - from[1]) * range) / d]);
    }
    ((s.flight = to !== null || s.at !== null ? { from, to, rd } : null), this.save());
    rd && (Ae("status").textContent = "FTL to " + (rd === "td" ? "the TARDIS" : "Red Dwarf"));
    const o = typeof to === "number" && this.systems()[to];
    o && (Ae("status").textContent = "FTL to " + o.name);
    return s.flight ? this.cost(this.gap(from, this.point(to))) : 0.2;
  },
  arrive() {
    let s = this.state(),
      f = s.flight;
    ((this.arrived = null), (this.sought = f && f.rd ? (f.rd === !0 ? "rd" : f.rd) : !1));
    this.sought && s.queue[0] === this.sought && s.queue.shift();
    if (f) {
      s.at = f.to;
      if (typeof f.to === "number") {
        let o = this.systems()[f.to];
        (s.queue[0] === f.to && s.queue.shift(), (this.arrived = o), o && nc.push(o.world));
      }
    }
    ((s.flight = null), this.save());
  },
  announce() {
    let o = this.arrived;
    if (!o) return;
    this.arrived = null;
    if (o.seed && !this.met()) {
      (nn.set("seedMet", this.s.galaxy),
        dn || cs({ n: "Seed ship found", s: "At " + o.name + ": dock when ready" }));
      Sn = { which: "meet", t: 0 };
    } else
      dn || cs({ n: "Arrived at " + o.name, s: o.star + " \xB7 " + Ta.label(o.world) + " \xB7 " + o.note });
    Ae("status").textContent = "Arrived at " + o.name;
  },
};

var CHART = {
  el: null,
  cv: null,
  open: !1,
  x: 0,
  y: 0,
  z: 1,
  sel: null,
  timer: 0,
  goal: null,
  build() {
    let e = (this.el = document.createElement("div"));
    e.id = "chart";
    let st = document.createElement("style");
    st.textContent =
      "#chart{position:fixed;inset:0;z-index:40;background:#03060e;cursor:grab;touch-action:none;color:#dbe6f5;font:13px system-ui}#chart canvas{position:absolute;inset:0;width:100%;height:100%}#chart .bar{position:absolute;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top,0px));display:flex;flex-wrap:wrap;gap:6px;pointer-events:none}#chart button{pointer-events:auto;background:#0d1730;color:#dbe6f5;border:1px solid rgba(150,185,235,.4);border-radius:5px;padding:7px 11px;font:inherit;cursor:pointer}#chart button:disabled{opacity:.4;cursor:default}#chart .card,#chart .plan{position:absolute;background:rgba(5,10,22,.9);border:1px solid rgba(150,185,235,.35);border-radius:8px;padding:10px 14px;cursor:auto}#chart .card{right:10px;bottom:10px;width:min(280px,calc(100vw - 50px))}#chart .plan{left:10px;bottom:10px;max-width:min(300px,calc(100vw - 50px))}@media (max-width:640px){#chart .plan{bottom:auto;top:calc(104px + env(safe-area-inset-top,0px))}}#chart h3{margin:0 0 4px;font-size:17px;font-weight:500}#chart p{margin:3px 0;opacity:.8}";
    document.head.appendChild(st);
    e.innerHTML =
      '<canvas></canvas><div class="bar"><button data-a="me">Find Destiny</button><button data-a="seed">Find seed ship</button><button data-a="in">Zoom in</button><button data-a="out">Zoom out</button><button data-a="all">Whole galaxy</button><button data-a="web">Cosmic web</button><button data-a="sig">Signal</button><button data-a="close">Close (V)</button></div><div class="plan"></div><div class="card" hidden></div>';
    document.body.appendChild(e);
    this.cv = e.querySelector("canvas");
    e.addEventListener("click", (ev) => {
      let b = ev.target.closest("button");
      b && this.act(b.dataset.a);
    });
    let pts = new Map(),
      moved = 0,
      span = 0,
      c = this.cv;
    c.addEventListener("pointerdown", (ev) => {
      (pts.set(ev.pointerId, [ev.clientX, ev.clientY]),
        c.setPointerCapture(ev.pointerId),
        pts.size === 1 && (moved = 0),
        (this.goal = null));
    });
    c.addEventListener("pointermove", (ev) => {
      let p = pts.get(ev.pointerId);
      if (!p) return;
      let dx = ev.clientX - p[0],
        dy = ev.clientY - p[1];
      (pts.set(ev.pointerId, [ev.clientX, ev.clientY]), (moved += Math.abs(dx) + Math.abs(dy)));
      if (pts.size === 2) {
        let [a, b] = [...pts.values()],
          d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        (span && this.zoom(d / span, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2),
          this.slide(dx / 2, dy / 2),
          (span = d),
          (moved = 99));
      } else {
        (ev.shiftKey || ev.buttons & 6
          ? this.slide(dx, dy)
          : ((this.yaw -= dx * 0.006), (this.tilt = Math.max(0, Math.min(1.35, this.tilt - dy * 0.006)))),
          this.draw());
      }
    });
    c.addEventListener("contextmenu", (ev) => ev.preventDefault());
    let up = (ev) => {
      let had = pts.delete(ev.pointerId);
      ((span = 0),
        had && !pts.size && moved < 7 && ev.type === "pointerup" && this.pick(ev.clientX, ev.clientY));
    };
    (c.addEventListener("pointerup", up), c.addEventListener("pointercancel", up));
    c.addEventListener(
      "wheel",
      (ev) => {
        (ev.preventDefault(),
          (this.goal = null),
          this.zoom(Math.exp(-ev.deltaY * 0.0015), ev.clientX, ev.clientY));
      },
      { passive: !1 },
    );
    addEventListener("resize", () => this.open && this.draw());
  },
  scale() {
    return (Math.min(innerWidth, innerHeight * 1.6) / 2.3) * this.z;
  },
  yaw: 0,
  tilt: 0,
  lift(x, y) {
    return 0;
  },
  screen(x, y, h = this.lift(x, y)) {
    const k = this.scale(),
      a = x - this.x,
      b = y - this.y,
      c = Math.cos(this.yaw),
      s = Math.sin(this.yaw);
    return [
      innerWidth / 2 + (c * a - s * b) * k,
      innerHeight / 2 - ((s * a + c * b) * Math.cos(this.tilt) + h * Math.sin(this.tilt)) * k,
    ];
  },
  flat(px, py) {
    const k = this.scale(),
      a = (px - innerWidth / 2) / k,
      b = (innerHeight / 2 - py) / k / Math.cos(this.tilt),
      c = Math.cos(this.yaw),
      s = Math.sin(this.yaw);
    return [this.x + c * a + s * b, this.y - s * a + c * b];
  },
  circle(g, m, R) {
    g.beginPath();
    for (let i = 0; i <= 72; i++)
      g.lineTo(
        ...this.screen(m[0] + Math.cos((i * Math.PI) / 36) * R, m[1] + Math.sin((i * Math.PI) / 36) * R),
      );
    g.stroke();
  },
  SIG: [13500, 8500],
  /* the cosmic web: filaments, clusters and galaxies, built once */
  web() {
    if (this.W) return this.W;
    let n = 7;
    const R = () => (n = (n * 16807) % 2147483647) / 2147483647,
      J = (s) => (R() + R() + R() - 1.5) * s;
    const N = [
      [0, 0, 0],
      [...this.SIG, 0],
    ];
    for (let i = 0; i < 800; i++) N.push([R() * 34e3 - 17e3, R() * 24e3 - 12e3, J(1600)]);
    const thread = [],
      gal = [],
      knot = [];
    N.forEach((a, i) => {
      knot.push(a);
      N.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j])
        .sort((u, v) => u[0] - v[0])
        .slice(1, 5)
        .forEach(([d, j]) => {
          if (j < i && R() < 0.6) return;
          const b = N[j],
            bx = J(d * 0.4),
            by = J(d * 0.4);
          for (let k = 0; k < 30; k++) {
            const t = R(),
              w = Math.sin(t * Math.PI);
            thread.push([
              a[0] + (b[0] - a[0]) * t + bx * w + J(80),
              a[1] + (b[1] - a[1]) * t + by * w + J(80),
              a[2] + (b[2] - a[2]) * t + J(80),
            ]);
            k % 5 || gal.push(thread[thread.length - 1]);
          }
        });
      for (let k = 0; k < 7; k++) gal.push([a[0] + J(220), a[1] + J(220), a[2] + J(150)]);
    });
    for (let k = 0; k < 90; k++) gal.push([J(45), J(45), J(9)]);
    return (this.W = { thread, gal: gal.filter((q) => Math.hypot(q[0], q[1]) > 2.5), knot });
  },
  /* galaxy pictures, painted once: spirals, barred spirals and ellipticals */
  sprites() {
    if (this.SP) return this.SP;
    let n = 11;
    const R = () => (n = (n * 16807) % 2147483647) / 2147483647,
      G = () => (R() + R() + R() - 1.5) / 1.5;
    return (this.SP = Array.from({ length: 8 }, (_, v) => {
      const c = document.createElement("canvas"),
        S = 256,
        m = S / 2;
      c.width = c.height = S;
      const g = c.getContext("2d");
      g.globalCompositeOperation = "lighter";
      const glow = (x, y, r, col, al) => {
          const q = g.createRadialGradient(x, y, 0, x, y, r);
          q.addColorStop(0, `rgba(${col},${al})`);
          q.addColorStop(1, `rgba(${col},0)`);
          g.fillStyle = q;
          g.fillRect(x - r, y - r, r * 2, r * 2);
        },
        star = (x, y, z, col, al) => {
          g.fillStyle = `rgba(${col},${al})`;
          g.fillRect(m + x - z / 2, m + y - z / 2, z, z);
        };
      if (v > 5) {
        glow(m, m, 110, "255,220,180", 0.45);
        glow(m, m, 45, "255,235,205", 0.8);
        for (let k = 0; k < 1800; k++)
          star(G() * 110, G() * 110, 1 + R() * 1.4, "255,225,190", 0.25 + R() * 0.4);
        return c;
      }
      const arms = v % 3 === 2 ? 4 : 2,
        wind = 2.6 + R() * 2,
        bar = v % 3 === 1 ? 26 : 0;
      glow(m, m, 118, "110,140,255", 0.22);
      for (let k = 0; k < 4200; k++) {
        const t = R() ** 0.8,
          r = 10 + bar + t * (104 - bar),
          arm = ((k % arms) * 6.2832) / arms,
          an = arm + t * wind + G() * (0.9 - t * 0.4),
          j = G() * 9,
          x = Math.cos(an) * r + j,
          y = Math.sin(an) * r + G() * 9;
        star(
          x,
          y,
          1 + R() * 1.6,
          t < 0.3 ? "255,222,180" : R() < 0.06 ? "255,140,185" : "165,195,255",
          (0.35 + R() * 0.6) * (1 - t * 0.55),
        );
        k % 110 ||
          glow(m + x, m + y, 9 + R() * 9, R() < 0.25 ? "255,120,175" : "130,170,255", 0.3 * (1 - t * 0.5));
      }
      for (let k = 0; k < 1600; k++) star(G() * 118, G() * 118, 1, "200,210,255", 0.22);
      if (bar) {
        g.save();
        g.translate(m, m);
        g.scale(1, 0.3);
        glow(0, 0, bar * 1.9, "255,215,160", 0.85);
        g.restore();
      }
      glow(m, m, 34, "255,220,165", 0.9);
      glow(m, m, 13, "255,250,235", 1);
      return c;
    }));
  },
  deep(g, T) {
    const z = this.z,
      W = innerWidth,
      H = innerHeight;
    if (z > 0.7) return;
    const w = this.web(),
      a = Math.min(1, (0.7 - z) * 3);
    g.globalCompositeOperation = "lighter";
    const put = (q, s, col) => {
      const [x, y] = this.screen(...q);
      x > -20 &&
        x < W + 20 &&
        y > -20 &&
        y < H + 20 &&
        ((g.fillStyle = col), g.fillRect(x - s / 2, y - s / 2, s, s));
    };
    if (z < 0.02) {
      for (const q of w.thread) put(q, 1.3, "rgba(125,90,210,.45)");
      for (const q of w.knot) {
        put(q, 9, "rgba(160,100,220,.25)");
        put(q, 3, "rgba(255,215,140,.9)");
      }
    }
    w.gal.forEach((q, i) => {
      const s = Math.min(70, (0.5 + (i % 5) * 0.22) * this.scale());
      if (s < 5) return put(q, 1.6, `rgba(${i % 3 ? "190,205,255" : "255,205,150"},${0.75 * a})`);
      const [x, y] = this.screen(...q);
      if (x < -s || x > W + s || y < -s || y > H + s) return;
      g.save();
      g.translate(x, y);
      g.rotate(i * 2.4);
      g.scale(1, 0.38 + (i % 5) * 0.13);
      g.globalAlpha = a;
      const d = s * 3.6;
      g.drawImage(this.sprites()[i % 8], -d / 2, -d / 2, d, d);
      g.restore();
    });
    g.globalCompositeOperation = "source-over";
  },
  /* the signal Destiny is chasing: you can look at it, never jump to it */
  signal(g, T) {
    const W = innerWidth,
      H = innerHeight;
    let [x, y] = this.screen(...this.SIG, 0);
    const off = x < 30 || x > W - 30 || y < 100 || y > H - 30;
    if (this.z < 0.7) {
      g.strokeStyle = "rgba(140,255,230,.3)";
      g.setLineDash([3, 7]);
      g.beginPath();
      g.moveTo(...this.screen(0, 0, 0));
      g.lineTo(x, y);
      g.stroke();
      g.setLineDash([]);
    }
    x = Math.max(30, Math.min(W - 30, x));
    y = Math.max(100, Math.min(H - 30, y));
    this.sigAt = [x, y];
    g.strokeStyle = "#8fffe6";
    g.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const u = (T * 0.5 + i / 3) % 1;
      g.globalAlpha = 1 - u;
      g.beginPath();
      g.arc(x, y, 4 + u * (this.z > 5 && !off ? 220 : 20), 0, 7);
      g.stroke();
    }
    g.globalAlpha = 1;
    g.fillStyle = "#eafffa";
    g.beginPath();
    g.arc(x, y, 3.5, 0, 7);
    g.fill();
    g.font = "12px system-ui";
    g.textAlign = x > W - 90 ? "right" : x < 90 ? "left" : "center";
    g.fillText(off ? "SIGNAL \u2197" : "SIGNAL", x, y - 12);
    if (this.z > 5 && !off) {
      g.fillStyle = "rgba(143,255,230,.8)";
      for (let i = 0; i < 46; i++) {
        const a = i * 2.4,
          r = 26 + i * 3.2;
        (i * 7 + Math.floor(T * 2)) % 11 < 6 &&
          g.fillRect(x + Math.cos(a) * r - 2, y + Math.sin(a) * r - 2, 4, 4);
      }
      g.textAlign = "center";
      g.fillText("A repeating pattern. Origin unresolved.", x, y + 200);
    }
  },
  zoom(f, px, py) {
    const a = this.flat(px, py);
    this.z = Math.max(4e-5, Math.min(60, this.z * f));
    const b = this.flat(px, py);
    ((this.x += a[0] - b[0]), (this.y += a[1] - b[1]), this.draw());
  },
  fly(x, y, z) {
    this.goal = { x, y, z };
  },
  show() {
    (this.el || this.build(),
      (this.open = !0),
      (this.el.hidden = !1),
      (this.sel = null),
      (this.x = 0),
      (this.y = 0),
      (this.z = 1),
      (this.yaw = this.tilt = 0),
      (this.goal = null),
      this.draw(),
      clearInterval(this.timer),
      (this.timer = setInterval(() => this.tick(), 50)),
      (this.n = 0));
  },
  hide() {
    ((this.open = !1), this.el && (this.el.hidden = !0), clearInterval(this.timer));
  },
  toggle() {
    this.open ? this.hide() : this.show();
  },
  tick() {
    let g = this.goal;
    if (g) {
      ((this.x += (g.x - this.x) * 0.16),
        (this.y += (g.y - this.y) * 0.16),
        (this.z *= Math.pow(g.z / this.z, 0.16)),
        Math.abs(g.z / this.z - 1) < 0.005 &&
          Math.hypot(g.x - this.x, g.y - this.y) * this.scale() < 1 &&
          (this.goal = null),
        this.draw());
    } else ++this.n % 5 === 0 && this.draw();
  },
  slide(dx, dy) {
    const a = this.flat(innerWidth / 2, innerHeight / 2),
      b = this.flat(innerWidth / 2 + dx, innerHeight / 2 + dy);
    ((this.x -= b[0] - a[0]), (this.y -= b[1] - a[1]), this.draw());
  },
  act(a) {
    let l = NAV.systems();
    if (a === "web") return ((this.sel = null), this.fly(0, 0, 7e-5));
    if (a === "sig") return ((this.sel = "sig"), this.fly(...this.SIG, 14), this.draw());
    if (a === "close") return this.hide();
    if (a === "in" || a === "out")
      return this.zoom(a === "in" ? 1.8 : 1 / 1.8, innerWidth / 2, innerHeight / 2);
    if (a === "all") return ((this.yaw = this.tilt = 0), this.fly(0, 0, 1));
    if (a === "me") {
      let [x, y] = NAV.pos();
      return ((this.sel = null), this.fly(x, y, 14));
    }
    if (a === "seed") {
      let i = l.findIndex((o) => o.seed),
        [x, y] = NAV.seedWith() ? NAV.pos() : [l[i].x, l[i].y];
      return ((this.sel = NAV.seedWith() ? "seed" : i), this.fly(x, y, 14), this.draw());
    }
    if (a === "rd") {
      this.hide();
      return RD.enter();
    }
    if (a === "td") {
      this.hide();
      return TD.enter();
    }
    if (a === "set") NAV.queue(this.sel);
    if (a === "clear") NAV.clear();
    if (a === "dock") Ea("seed");
    if (a === "jump") {
      if (_t !== "cruise") return;
      this.hide();
      return nu();
    }
    this.draw();
  },
  pick(px, py) {
    if (this.sigAt && Math.hypot(px - this.sigAt[0], py - this.sigAt[1]) < 24) return this.act("sig");
    if (this.z < 0.25) return ((this.sel = null), this.draw());
    let best = null,
      d = 22;
    NAV.systems().forEach((o, i) => {
      let [x, y] = this.screen(o.x, o.y),
        q = Math.hypot(x - px, y - py);
      q < d && ((d = q), (best = i));
    });
    {
      let [x, y] = this.screen(...(RD.here && ec().phase !== "coast" ? NAV.pos() : WANDER.contact("rd")));
      RD.here && ec().phase !== "coast" && ((x -= 20), (y += 16));
      const q = Math.hypot(x - px, y - py);
      q < Math.max(d, 16) && ((d = q), (best = "rd"));
    }
    {
      let [x, y] = this.screen(...(TD.here && ec().phase !== "coast" ? NAV.pos() : WANDER.contact("td")));
      TD.here && ec().phase !== "coast" && ((x += 26), (y += 20));
      const q = Math.hypot(x - px, y - py);
      q < Math.max(d, 16) && ((d = q), (best = "td"));
    }
    if (NAV.seedWith()) {
      let [x, y] = this.screen(...NAV.pos());
      Math.hypot(x + 16 - px, y - 16 - py) < d && (best = "seed");
    }
    ((this.sel = best), this.draw());
  },
  html(el, h) {
    el._h !== h && ((el._h = h), (el.innerHTML = h));
  },
  draw() {
    if (!this.open) return;
    let c = this.cv,
      dpr = Math.min(devicePixelRatio, 2),
      W = innerWidth,
      H = innerHeight,
      l = NAV.systems(),
      S = NAV.state(),
      K = ec(),
      z = this.z,
      T = Date.now() / 1e3;
    (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) &&
      ((c.width = Math.round(W * dpr)), (c.height = Math.round(H * dpr)));
    let g = c.getContext("2d");
    (g.setTransform(dpr, 0, 0, dpr, 0, 0), (g.fillStyle = "#03060e"), g.fillRect(0, 0, W, H));
    let on = (x, y, m = 60) => x > -m && x < W + m && y > -m && y < H + m,
      text = (s, x, y, col = "#dbe6f5", sz = 12, al = "center") => {
        ((g.font = sz + "px system-ui"), (g.textAlign = al), (g.fillStyle = col), g.fillText(s, x, y));
      },
      dot = (x, y, r, col) => {
        ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
      };
    this.deep(g, T);
    if (qh && z > 0.02) {
      g.globalCompositeOperation = "lighter";
      let sz = Math.max(1.3, Math.min(3, z * 0.6)),
        al = Math.max(0.16, (0.5 / Math.sqrt(z)) * 1.2);
      for (let f = 0; f < qh.n; f += 2) {
        const sx = qh.pos[f * 3] / 16e3,
          sy = qh.pos[f * 3 + 1] / 16e3,
          rr = Math.sin(f * 12.9898) * 43758.5453,
          rs = Math.sin(f * 78.233) * 24634.6345;
        let [x, y] = this.screen(
          sx,
          sy,
          (rr - Math.floor(rr) + rs - Math.floor(rs) - 1) * 0.09 * Math.max(0, 1.2 - Math.hypot(sx, sy)),
        );
        on(x, y, 4) &&
          ((g.fillStyle = `rgba(${qh.col[f * 3]},${qh.col[f * 3 + 1]},${qh.col[f * 3 + 2]},${al})`),
          g.fillRect(x, y, sz, sz));
      }
      g.globalCompositeOperation = "source-over";
    }
    if (z < 0.25) {
      const [x, y] = this.screen(0, 0, 0);
      dot(x, y, 4, "#fff");
      text("DESTINY \u00b7 your galaxy", x, y + 18, "#fff", 12);
      this.signal(g, T);
      this.el.querySelector(".card").hidden = !0;
      return;
    }
    let line = (a, b, col, dash, w = 2) => {
      ((g.strokeStyle = col),
        (g.lineWidth = w),
        g.setLineDash(dash),
        g.beginPath(),
        g.moveTo(...this.screen(...a)),
        g.lineTo(...this.screen(...b)),
        g.stroke(),
        g.setLineDash([]));
    };
    for (let k = 0; k < 60; k++)
      line(
        Qx(k / 60),
        Qx((k + 1) / 60),
        k / 60 < K.across ? "#7fd0ff" : "rgba(160,190,230,.45)",
        k / 60 < K.across ? [] : [4, 5],
      );
    if (K.phase !== "coast" && S.queue.length < 2) {
      const p = NAV.plan();
      if (p.range > 0) {
        ((g.strokeStyle = "rgba(255,179,71,.8)"),
          (g.lineWidth = 1.5),
          g.setLineDash([3, 5]),
          this.circle(g, p.from, p.range),
          g.setLineDash([]));
      }
    }
    let me = NAV.pos(),
      prev = me;
    S.queue.forEach((id, n) => {
      let o = id === "rd" || id === "td" ? { x: NAV.point(id)[0], y: NAV.point(id)[1] } : l[id];
      if (!o) return;
      (line(prev, [o.x, o.y], "#6dffb0", [8, 5]), (prev = [o.x, o.y]));
    });
    l.forEach((o, i) => {
      let [x, y] = this.screen(o.x, o.y);
      if (!on(x, y, 160)) return;
      let r = (o.route ? 5 : 2) + Math.min(z, 20) * 0.22;
      if (z >= 12) {
        let k = Math.min(2.2, z / 14);
        o.planets.forEach((p) => {
          let R = (r + 9 + p.r * 9) * k,
            a = p.a + T * p.v,
            col =
              {
                earth: "#4f9dff",
                jupiter: "#e8c090",
                saturn: "#e6d5a0",
                mars: "#ff7a50",
                neptune: "#6aa8ff",
                venus: "#ffc070",
                uranus: "#bdf0ff",
                mercury: "#999999",
              }[p.w] ||
              {
                barren: "#b9854a",
                gas: "#7fd0d8",
                grass: "#5fbf6a",
                jungle: "#3f9a46",
                martian: "#c2453a",
                methane: "#e8b42c",
                snowy: "#bfe6ff",
              }[p.w.replace(/\d+$/, "")] ||
              "#ccc";
          ((g.strokeStyle = "rgba(150,185,235,.18)"),
            (g.lineWidth = 1),
            g.beginPath(),
            g.arc(x, y, R, 0, 7),
            g.stroke(),
            dot(
              x + Math.cos(a) * R,
              y - Math.sin(a) * R,
              (p.w === "jupiter" || p.w === "saturn" ? 4.5 : 2.8) * Math.min(1.4, k),
              col,
            ));
        });
      }
      let gr = g.createRadialGradient(x, y, 0, x, y, r * 3);
      (gr.addColorStop(0, o.color),
        gr.addColorStop(1, "rgba(0,0,0,0)"),
        (g.globalAlpha = 0.45),
        dot(x, y, r * 3, gr),
        (g.globalAlpha = 1),
        dot(x, y, r, o.color));
      o.note === "Stargate detected" &&
        z >= 5 &&
        ((g.strokeStyle = "#7fd0ff"),
        (g.lineWidth = 1.5),
        g.beginPath(),
        g.arc(x, y, r + 4, 0, 7),
        g.stroke());
      if (o.seed && !NAV.seedWith())
        ((g.strokeStyle = "#6dffb0"),
          (g.lineWidth = 2),
          g.beginPath(),
          g.arc(x, y, r + 8 + Math.sin(T * 4) * 3, 0, 7),
          g.stroke(),
          text("SEED SHIP", x, y - r - 16, "#6dffb0", 13));
      (z >= 6 || o.route || i === this.sel) &&
        text(o.route ? "\u2605 " + o.route : o.name, x, y + r + 14, i === this.sel ? "#fff" : "#b9c8e4");
      i === this.sel &&
        ((g.strokeStyle = "#fff"), (g.lineWidth = 2), g.beginPath(), g.arc(x, y, r + 12, 0, 7), g.stroke());
    });
    S.queue.forEach((id, n) => {
      let o = id === "rd" || id === "td" ? { x: NAV.point(id)[0], y: NAV.point(id)[1] } : l[id];
      if (!o) return;
      let [x, y] = this.screen(o.x, o.y);
      (dot(x - 15, y - 15, 10, "#6dffb0"), text(n + 1, x - 15, y - 11, "#03060e", 13));
    });
    {
      const h = TD.here && ec().phase !== "coast";
      let [x, y] = this.screen(...(h ? NAV.pos() : WANDER.contact("td")));
      h && ((x += 26), (y += 20));
      /* how far she may have wandered since the fix */
      !h &&
        ((g.strokeStyle = "rgba(77,125,255,.55)"),
        (g.lineWidth = 1),
        g.setLineDash([3, 5]),
        this.circle(g, WANDER.contact("td"), 0.08),
        g.setLineDash([]),
        text(WANDER.age("td"), x, y + 38, "#9cbcff", 11));
      ((g.fillStyle = "#4d7dff"),
        g.fillRect(x - 5, y - 7, 10, 15),
        g.fillRect(x - 2, y - 10, 4, 3),
        text("TARDIS", x, y + 24, "#9cbcff", 12),
        this.sel === "td" &&
          ((g.strokeStyle = "#fff"), (g.lineWidth = 2), g.beginPath(), g.arc(x, y, 15, 0, 7), g.stroke()));
    }
    {
      const h = RD.here && K.phase !== "coast",
        m = WANDER.contact("rd");
      let [x, y] = this.screen(...(h ? me : m));
      !h &&
        ((g.strokeStyle = "rgba(255,106,82,.55)"),
        (g.lineWidth = 1),
        g.setLineDash([3, 5]),
        this.circle(g, m, 0.08),
        g.setLineDash([]),
        text(WANDER.age("rd"), x, y + 34, "#ff9a86", 11));
      RD.here && K.phase !== "coast" && ((x -= 20), (y += 16));
      ((g.fillStyle = "#ff6a52"),
        g.fillRect(x - 8, y - 3, 16, 7),
        g.fillRect(x - 3, y - 7, 7, 4),
        text("RED DWARF", x, y + 20, "#ff9a86", 12),
        this.sel === "rd" &&
          ((g.strokeStyle = "#fff"), (g.lineWidth = 2), g.beginPath(), g.arc(x, y, 15, 0, 7), g.stroke()));
    }
    {
      let [x, y] = this.screen(...me);
      ((g.strokeStyle = "#fff"),
        (g.lineWidth = 2),
        g.beginPath(),
        g.arc(x, y, 13 + Math.sin(T * 4) * 2.5, 0, 7),
        g.stroke());
      ((g.fillStyle = "#fff"),
        g.beginPath(),
        g.moveTo(x + 10, y),
        g.lineTo(x - 7, y + 7),
        g.lineTo(x - 3, y),
        g.lineTo(x - 7, y - 7),
        g.fill(),
        text("DESTINY", x, y + 30, "#fff", 13));
      NAV.seedWith() &&
        (dot(x + 16, y - 16, 5, "#6dffb0"),
        text(mi.seed.on ? "Seed ship docked" : "Seed ship", x + 25, y - 13, "#6dffb0", 12, "left"));
    }
    this.signal(g, T);
    let coast = K.phase === "coast",
      name = (id) => (id === "rd" ? "Red Dwarf" : id === "td" ? "TARDIS" : l[id] ? l[id].name : "");
    this.html(
      this.el.querySelector(".plan"),
      "<h3>Galaxy " +
        K.galaxy +
        " \u00b7 next two jumps</h3>" +
        (coast
          ? "<p>Coasting between galaxies. Jumps can be guided again on arrival.</p>"
          : [0, 1]
              .map(
                (n) =>
                  "<p>" +
                  (n + 1) +
                  ". " +
                  (S.queue[n] !== void 0 ? name(S.queue[n]) : "on course (autopilot)") +
                  "</p>",
              )
              .join("") +
            '<p><button data-a="jump"' +
            (_t !== "cruise" ? " disabled" : "") +
            ">" +
            (_t === "cruise" ? "Jump now" : _t === "charge" ? "Charging\u2026" : "In FTL") +
            '</button> <button data-a="clear"' +
            (S.queue.length ? "" : " disabled") +
            ">Clear</button></p><p>Tap a system inside the orange ring.</p>"),
    );
    let card = this.el.querySelector(".card"),
      o = l[this.sel];
    card.hidden = this.sel === null;
    if (this.sel === "seed")
      this.html(
        card,
        "<h3>Seed ship</h3><p>" +
          (mi.seed.on ? "Docked under Destiny\u2019s keel." : "Flying with Destiny.") +
          '</p><p><button data-a="dock">' +
          (mi.seed.on ? "Undock" : "Dock") +
          "</button></p>",
      );
    else if (this.sel === "sig") {
      const c = this.el.querySelector(".card");
      c.hidden = !1;
      this.html(
        c,
        "<h3>Signal of unknown origin</h3><p>Destiny is seeking its source. Who sent it is unknown.</p><p>Too far to jump to. You can only look.</p>",
      );
    } else if (this.sel === "td") {
      const here = TD.here && !coast,
        q = S.queue.indexOf("td"),
        full = S.queue.length >= 2,
        far = !coast && !full && q < 0 && !NAV.reach("td");
      this.html(
        card,
        "<h3>TARDIS</h3><p>A blue police box, wandering the galaxy on a path of her own.</p><p>" +
          (here ? "Nearby now." : "Last sensor contact " + WANDER.age("td") + ". Set a jump to chase her.") +
          "</p><p>" +
          (here
            ? '<button data-a="td"' + (RD.normal() ? "" : " disabled") + ">Visit</button>"
            : '<button data-a="set"' +
              (coast || full || far || S.queue[S.queue.length - 1] === "td" ? " disabled" : "") +
              ">" +
              (far
                ? "Out of power range"
                : q >= 0
                  ? "Jump " + (q + 1) + " set"
                  : full
                    ? "Two jumps set"
                    : "Set as jump " + (S.queue.length + 1)) +
              "</button>") +
          "</p>",
      );
    } else if (this.sel === "rd") {
      const here = RD.here && !coast,
        q = S.queue.indexOf("rd"),
        full = S.queue.length >= 2,
        far = !coast && !full && q < 0 && !NAV.reach("rd");
      this.html(
        card,
        "<h3>Red Dwarf</h3><p>Jupiter Mining Corporation ship, on her own slow path round the galaxy.</p><p>" +
          (here ? "Alongside Destiny now." : "Last sensor contact " + WANDER.age("rd") + ". Set a jump to chase her down.") +
          "</p><p>" +
          (here
            ? '<button data-a="rd"' + (RD.normal() ? "" : " disabled") + ">Visit</button>"
            : '<button data-a="set"' +
              (coast || full || far || S.queue[S.queue.length - 1] === "rd" ? " disabled" : "") +
              ">" +
              (far
                ? "Out of power range"
                : q >= 0
                  ? "Jump " + (q + 1) + " set"
                  : full
                    ? "Two jumps set"
                    : "Set as jump " + (S.queue.length + 1)) +
              "</button>") +
          "</p>",
      );
    } else if (o) {
      let q = S.queue.indexOf(this.sel),
        full = S.queue.length >= 2,
        here = !S.queue.length && S.at === this.sel,
        far = !coast && !full && !here && q < 0 && !NAV.reach(this.sel);
      this.html(
        card,
        "<h3>" +
          o.name +
          "</h3><p>" +
          o.star +
          " \u00b7 " +
          o.planets.length +
          (o.planets.length > 1 ? " planets" : " planet") +
          "</p><p>Main world: " +
          Ta.label(o.world) +
          "</p><p>" +
          o.note +
          '</p><p><button data-a="set"' +
          (coast || full || here || far || S.queue[S.queue.length - 1] === this.sel ? " disabled" : "") +
          ">" +
          (here
            ? "Destiny is here"
            : far
              ? "Out of power range"
              : full
                ? "Two jumps set"
                : q >= 0 && q === S.queue.length - 1
                  ? "Set as jump " + (q + 1)
                  : "Set as jump " + (S.queue.length + 1)) +
          "</button></p>",
      );
    }
  },
};
