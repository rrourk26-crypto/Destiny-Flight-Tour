var BORGTEX = { map: ASSET[28], nrm: ASSET[29], glow: ASSET[30] };
/* blow any model into its own pieces */
var SHAT = {
  bits: [],
  add(o, c, speed, own) {
    const r = () => ve(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
    const v = o.position
      .clone()
      .sub(c)
      .normalize()
      .multiplyScalar(speed * (0.5 + Math.random()))
      .add(r().multiplyScalar(speed));
    this.bits.push({
      o,
      v,
      own,
      ax: r().normalize(),
      w: 0.4 + Math.random() * 2,
      age: 0,
      life: 5 + Math.random() * 4,
      s: o.scale.clone(),
    });
  },
  blow(obj, speed = 14, cells = 2) {
    obj.updateWorldMatrix(!0, !0);
    const list = [];
    obj.traverse((m) => {
      m.isMesh && m.visible && !m.userData.fx && m.material.blending !== Nn && list.push(m);
    });
    const c = zt.worldToLocal(obj.localToWorld(ve(0, 0, 0)));
    for (const m of list) {
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(),
        P = geo.attributes.position;
      if (!P) {
        geo.dispose();
        continue;
      }
      m.material.side = 2;
      if (P.count <= 36 && list.length > 12) {
        const k = m.clone();
        m.parent.add(k);
        zt.attach(k);
        this.add(k, c, speed, !1);
        geo.dispose();
        continue;
      }
      geo.computeBoundingBox();
      const lo = geo.boundingBox.min,
        hi = geo.boundingBox.max,
        group = new Map();
      const cell = (i, a, get) =>
        Math.min(
          cells - 1,
          ((((P[get](i) + P[get](i + 1) + P[get](i + 2)) / 3 - lo[a]) / (hi[a] - lo[a] || 1)) * cells) | 0,
        );
      for (let i = 0; i + 2 < P.count; i += 3) {
        const key = cell(i, "x", "getX") + "," + cell(i, "y", "getY") + "," + cell(i, "z", "getZ");
        group.has(key) || group.set(key, []);
        group.get(key).push(i, i + 1, i + 2);
      }
      for (const ids of group.values()) {
        const n = geo.clone();
        n.clearGroups();
        for (const [name, a] of Object.entries(geo.attributes)) {
          const out = new Float32Array(ids.length * a.itemSize);
          ids.forEach((id, j) => {
            for (let q = 0; q < a.itemSize; q++) out[j * a.itemSize + q] = a.getComponent(id, q);
          });
          n.setAttribute(name, new P.constructor(out, a.itemSize));
        }
        n.computeBoundingBox();
        const mid = n.boundingBox.min.clone().add(n.boundingBox.max).multiplyScalar(0.5);
        n.translate(-mid.x, -mid.y, -mid.z);
        n.computeBoundingSphere();
        const k = new $e(n, m.material);
        k.position.copy(mid);
        k.quaternion.identity();
        m.add(k);
        zt.attach(k);
        this.add(k, c, speed, !0);
      }
      geo.dispose();
    }
  },
  drop(b) {
    zt.remove(b.o);
    b.own && b.o.geometry.dispose();
  },
  tick(dt) {
    if (_t === "ftl") return void this.bits.splice(0).forEach((b) => this.drop(b));
    for (let i = this.bits.length - 1; i >= 0; i--) {
      const b = this.bits[i];
      b.age += dt;
      const q = b.age / b.life;
      if (q >= 1) {
        this.drop(b);
        this.bits.splice(i, 1);
        continue;
      }
      b.o.position.addScaledVector(b.v, dt);
      b.o.rotateOnAxis(b.ax, b.w * dt);
      q > 0.7 && b.o.scale.copy(b.s).multiplyScalar((1 - q) / 0.3);
    }
  },
};
var BORG = {
  g: null,
  state: null,
  t: 0,
  wait: -1,
  cool: 0,
  shots: [],
  flash: 0,
  /* the fleet: every cube is in here, this.g is the one Destiny is aiming at */
  cubes: [],
  aim: null,
  calls: 0,
  callAt: -1,
  MIN: 1,
  MAX: 10,
  /* against this many or more, Destiny runs once her hull is down to this */
  OUTGUNNED: 6,
  RETREAT: 50,
  fled: null,
  lead: null,
  /* one model is built once and copied, with the small parts merged so a fleet stays smooth */
  make() {
    const L = new Yr(),
      tx = (u, c) => {
        const t = L.load(u);
        c && (t.colorSpace = Nt);
        return t;
      };
    const skin = new qn({
      color: 9345168,
      map: tx(BORGTEX.map, 1),
      normalMap: tx(BORGTEX.nrm),
      emissiveMap: tx(BORGTEX.glow, 1),
      emissive: new Ce(1, 1, 1),
      emissiveIntensity: 2.2,
      metalness: 0.7,
      roughness: 0.5,
    });
    const dark = new qn({ color: 2371620, metalness: 0.85, roughness: 0.4 }),
      lamp = new ln({ color: new Ce(0.5, 3.5, 0.6) });
    const g = new ft(),
      S = 80,
      box = new oi(1, 1, 1),
      bins = new Map([
        [dark, []],
        [lamp, []],
      ]),
      o = new ft();
    g.add(new $e(new oi(S, S, S, 4, 4, 4), skin));
    for (let f = 0; f < 6; f++)
      for (let k = 0; k < 42; k++) {
        const ax = f >> 1,
          sg = f & 1 ? 1 : -1,
          p = [0, 0, 0],
          s = [0, 0, 0],
          u = (ax + 1) % 3,
          v = (ax + 2) % 3;
        p[ax] = sg * (S / 2 + 0.6);
        p[u] = (Math.random() - 0.5) * S * 0.94;
        p[v] = (Math.random() - 0.5) * S * 0.94;
        const long = Math.random() < 0.5;
        s[ax] = 0.8 + Math.random() * 2.2;
        s[u] = long ? 5 + Math.random() * 13 : 0.7 + Math.random() * 2;
        s[v] = long ? 0.7 + Math.random() * 1.5 : 2 + Math.random() * 6;
        o.position.set(...p);
        o.scale.set(...s);
        k % 14 || o.scale.multiplyScalar(0.5);
        o.updateMatrix();
        const ge = box.toNonIndexed();
        ge.applyMatrix4(o.matrix);
        bins.get(k % 14 ? dark : lamp).push(ge);
      }
    for (const [ma, list] of bins) {
      const ge = new at();
      for (const [name, size] of [
        ["position", 3],
        ["normal", 3],
        ["uv", 2],
      ]) {
        const arr = new Float32Array(list.reduce((n, q) => n + q.attributes[name].array.length, 0));
        let i = 0;
        for (const q of list) (arr.set(q.attributes[name].array, i), (i += q.attributes[name].array.length));
        ge.setAttribute(name, new yt(arr, size));
      }
      g.add(new $e(ge, ma));
    }
    this.skin = skin;
    this.kit = g;
  },
  /* a free place around Destiny, clear of the hull and of the other cubes */
  slot() {
    if (!this.cubes.length) return ve(180, 45, -230);
    let best,
      room = -1;
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * 6.28,
        r = 250 + Math.random() * 260,
        p = ve(Math.sin(a) * r, -90 + Math.random() * 260, Math.cos(a) * r);
      const d = Math.min(...this.cubes.map((c) => c.to.distanceTo(p)));
      if (d > room) ((room = d), (best = p));
      if (d > 170) break;
    }
    return best;
  },
  spawn(dur) {
    this.kit || this.make();
    const g = this.kit.clone(!0),
      to = this.slot(),
      first = !this.cubes.length;
    const from = first
        ? ve(900, 190, -1500)
        : to
            .clone()
            .multiplyScalar(5)
            .add(ve(0, 150, 0)),
      max = first ? 60 : 30;
    g.position.copy(from);
    Jt.add(g);
    this.cubes.push({
      g,
      to,
      from,
      t: 0,
      dur,
      hp: max,
      max,
      marks: [],
      cool: 1 + Math.random() * 2,
      spin: Math.random() * 6.28,
    });
  },
  /* only the first cube can call, and only once: the whole fleet ends up 1 to 10 cubes */
  call() {
    const n = this.fleet - 1;
    if (n < 1 || !this.cubes.includes(this.lead)) return;
    for (let i = 0; i < n; i++) this.spawn(6 + Math.random() * 4);
    this.calls++;
    this.say(
      "Borg reinforcements",
      "The first cube has called for help: " + n + (n > 1 ? " more cubes" : " more cube") + " incoming",
    );
  },
  target() {
    if (this.cubes.includes(this.aim)) return this.aim;
    let best = null,
      d = 1e9;
    const me = zt.localToWorld(ve(0, 0, 0));
    for (const c of this.cubes) {
      const x = c.g.position.distanceTo(me);
      x < d && ((d = x), (best = c));
    }
    return (this.aim = best);
  },
  say(n, s) {
    cs({ n, s });
    Ae("status").textContent = s;
  },
  arrived() {
    this.clear();
    this.wait = this.cheating ? 3 : Math.random() < (window.__borg ?? 0.1) ? 20 + Math.random() * 25 : -1;
    this.cheating = !1;
  },
  summon() {
    if (!this.state && _t === "cruise" && gt === "cruise" && !DOOM.state && !AB()) this.start();
  },
  cheat() {
    if (this.state || DOOM.state || AB()) return;
    this.cheating = !0;
    this.say("Cheat engaged", "Jumping to a Borg cube");
    _t !== "charge" && nu();
  },
  start() {
    this.clear();
    this.still = 0;
    this.held = !1;
    this.fled = null;
    this.state = "approach";
    this.t = 0;
    this.told = 0;
    this.calls = 0;
    this.callAt = -1;
    war.setHere(0);
    const n = (this.fleet = window.__cubes ?? this.MIN + ((Math.random() * (this.MAX - this.MIN + 1)) | 0));
    this.spawn(22);
    this.lead = this.cubes[0];
    this.g = this.lead.g;
    this.say("Sensor contact", "A Borg cube is closing on Destiny");
  },
  drop(c) {
    for (const m of c.marks) m.geometry.dispose();
    c.marks = [];
    Jt.remove(c.g);
  },
  clear() {
    this.endCut && this.endCut();
    this.attacking = !1;
    this.el && (this.el.style.display = this.pop.style.display = "none");
    this.state = null;
    this.wait = -1;
    this.cubes.splice(0).forEach((c) => this.drop(c));
    this.g = this.aim = null;
    this.shots.splice(0).forEach((o) => war.drop(o));
  },
  /* dead in the water: power returns only out of a fight with the hull at 100% */
  dry(dt) {
    const fight = war.on || this.state === "hostile";
    if (war.fuel() < 0.1 && fight && !DOOM.state) {
      this.idle || ((this.idle = 1), this.say("Power failing", "No FTL. Destiny is trapped"));
    } else this.idle = 0;
    if (!fight && !DOOM.state && _t !== "ftl" && DM.shield !== null && DM.hull >= 100 && war.fuel() < 0.2)
      war.tank = Math.min(0.2, war.fuel() + dt * 0.0025);
    const el = Ae("trip"),
      n = Math.round(war.fuel() * 100),
      t = "Power " + n + "%",
      html = el.innerHTML.replace(
        /(<span data-pw[^>]*>)?Power \d+%(<\/span>)?/,
        '<span data-pw style="color:' + (n <= 10 ? "#ff3b30" : "inherit") + '">' + t + "</span>",
      );
    html !== el.innerHTML && (el.innerHTML = html);
  },
  /* idle too long: a green beam cuts a round slice out of the hull and hauls it away */
  /* 48 slats make a true round wall, stacked squares a round cap */
  ring(rad, thick, len, opacity, mat) {
    const g = new ft(),
      geo = new oi(thick, rad * 0.134, len);
    mat = mat || new ln({ color: new Ce(0.5, 4, 1), transparent: !0, opacity, blending: Nn, depthWrite: !1 });
    for (let k = 0; k < 48; k++) {
      const a = (k * Math.PI) / 24,
        m = new $e(geo, mat);
      m.position.set(Math.cos(a) * rad, Math.sin(a) * rad, 0);
      m.rotation.z = a;
      g.add(m);
    }
    g.userData.fx = !0;
    return g;
  },
  disc(mat, rad, thick) {
    const g = new ft(),
      geo = new oi(rad * 1.43, thick, rad * 1.43);
    for (let k = 0; k < 12; k++) {
      const m = new $e(geo, mat);
      m.rotation.y = (k * Math.PI) / 24;
      m.position.y = k * 0.004;
      g.add(m);
    }
    g.userData.fx = !0;
    return g;
  },
  /* a spot on a wing with hull under the whole circle */
  wing() {
    const v = ve(0, 0, 0),
      side = Math.random() < 0.5 ? -1 : 1,
      spots = [];
    for (const x of [34, 30, 26, 22])
      for (const z of [112, 124, 100, 88]) spots.push({ x: x * side, z, q: 0, y: -1e9 });
    zt.updateWorldMatrix(!0, !0);
    zt.traverse((m) => {
      if (!m.isMesh || !m.visible || m.userData.fx || m.material.transparent) return;
      const P = m.geometry.attributes.position;
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld);
        zt.worldToLocal(v);
        if (v.y > 40 || v.x * side < 12) continue;
        for (const s of spots) {
          const dx = v.x - s.x,
            dz = v.z - s.z;
          if (dx * dx + dz * dz < 64) {
            s.q |= 1 << ((dx > 0) + 2 * (dz > 0));
            s.y = Math.max(s.y, v.y);
          }
        }
      }
    });
    const s = spots.find((s) => s.q === 15) || spots.find((s) => s.q) || { x: 30 * side, z: 112, y: 12 };
    return ve(s.x, s.y, s.z);
  },
  /* cross-section of the decks, painted once: colour and glow */
  decks() {
    if (this.deckMat) return this.deckMat;
    const W = 1536,
      H = 384,
      mk = () => {
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        return c;
      },
      a = mk(),
      b = mk(),
      A = a.getContext("2d"),
      B = b.getContext("2d"),
      R = (n, m = 0) => m + Math.random() * n;
    const box = (g, col, x, y, w, h) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };
    box(A, "#171a1f", 0, 0, W, H);
    box(B, "#000", 0, 0, W, H);
    for (let d = 0; d < 5; d++) {
      const y = (d * H) / 5,
        hh = H / 5;
      for (let x = 0; x < W;) {
        const w = R(90, 40);
        box(A, ["#22272e", "#2c2a27", "#101317", "#343a42"][R(4) | 0], x, y + 12, w - 5, hh - 12);
        box(A, "#6b737e", x + w - 5, y + 12, 5, hh - 12);
        if (Math.random() < 0.6) {
          const col = Math.random() < 0.7 ? "#ffc470" : "#8fd0ff",
            lx = x + R(w * 0.5),
            ly = y + R(20, 18);
          for (const g of [A, B]) box(g, col, lx, ly, R(22, 8), 5);
        }
        for (let k = 0; k < 3; k++)
          box(A, ["#4d545d", "#5a4632", "#3a4149"][k], x + R(w - 20), y + hh - R(34, 8), R(18, 8), 34);
        x += w;
      }
      box(A, "#9aa3ad", 0, y, W, 9);
      box(A, "#3b4048", 0, y + 9, W, 5);
      for (let k = 0; k < 14; k++)
        box(A, ["#a0522d", "#3f7f8f", "#8c8c8c", "#b08a2e"][k % 4], R(W), y + R(30, 14), R(120, 30), 4);
    }
    /* torn cables and the white-hot cut edges */
    A.lineWidth = 3;
    for (let k = 0; k < 40; k++) {
      const x = R(W),
        y = R(H);
      A.strokeStyle = k % 2 ? "#d06a30" : "#111";
      A.beginPath();
      A.moveTo(x, y);
      A.quadraticCurveTo(x + R(60, -30), y + R(50), x + R(70, -35), y + R(60, 10));
      A.stroke();
    }
    for (const g of [A, B])
      for (let x = 0; x < W; x += 8) {
        const t = R(12, 3);
        box(g, "#ff7a1a", x, 0, 8, t);
        box(g, "#ff7a1a", x, H - t, 8, t);
        box(g, "#fff0b0", x, 0, 8, t / 3);
        box(g, "#fff0b0", x, H - t / 3, 8, t / 3);
      }
    const L = new Yr(),
      tx = (c) => {
        const t = L.load(c.toDataURL("image/jpeg", 0.85));
        t.colorSpace = Nt;
        return t;
      };
    return (this.deckMat = new qn({
      map: tx(a),
      emissiveMap: tx(b),
      emissive: new Ce(1, 1, 1),
      emissiveIntensity: 1.8,
      metalness: 0.35,
      roughness: 0.6,
    }));
  },
  /* give each of the 48 slats its own strip of the picture */
  wrap(wall) {
    wall.children.forEach((m, k) => {
      const g = m.geometry.clone(),
        P = g.attributes.position,
        U = g.attributes.uv,
        arc = 6.7 * 0.134,
        len = 11;
      for (let i = 0; i < P.count; i++) U.setXY(i, (k + P.getY(i) / arc + 0.5) / 48, 0.5 - P.getZ(i) / len);
      m.geometry = g;
    });
    return wall;
  },
  spark(at, speed) {
    war.add(war.fx, new oi(0.35, 0.35, 1.1), new Ce(7, 3.2, 0.7), at, {
      life: 0.35 + Math.random() * 0.6,
      v: ve(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).multiplyScalar(speed),
    });
  },
  startCut() {
    const at = this.wing(),
      beam = this.ring(7, 0.2, 1, 0.3),
      rim = this.ring(7, 0.8, 0.8, 0.9);
    rim.rotation.x = Math.PI / 2;
    rim.position.copy(at).y += 0.8;
    zt.add(beam, rim);
    this.cut = { t: 0, at, beam, rim };
    this.say("Borg cutting beam", "They are cutting into the hull. Jump or attack!");
    hs.tone(60, 240, 2.5, 0.4);
  },
  endCut() {
    const c = this.cut;
    if (!c) return;
    this.cut = null;
    this.still = 0;
    zt.remove(c.beam, c.rim);
    c.plug && zt.remove(c.plug);
  },
  cutting(dt) {
    if (this.state !== "watch" || _t !== "cruise") {
      this.endCut();
      if (this.state !== "watch") return;
      return;
    }
    if (!this.cut) {
      (this.still += dt) > 30 && this.startCut();
      return;
    }
    const c = this.cut;
    c.t += dt;
    /* in any mode: once the beam is on her, Destiny fights back, which breaks it off before the hull is cut */
    if (c.t > 2.5 && !this.attacking && war.fuel() > 0.05) {
      this.attacking = !0;
      this.held = !1;
      war.salvo = 0.5;
      this.anger("Cutting beam detected. Destiny is attacking the cube");
    }
    DM.quiet = 0;
    const from = zt.worldToLocal(this.g.position.clone()).add(ve(0, -30, 0)),
      lift = Math.max(0, (c.t - 12) / 14),
      end = c.at.clone().lerp(from, lift);
    c.beam.position.copy(from).add(end).multiplyScalar(0.5);
    c.beam.lookAt(zt.localToWorld(end.clone()));
    c.beam.rotateZ(sn * 2);
    for (const m of c.beam.children) m.scale.z = from.distanceTo(end);
    c.beam.children[0].material.opacity = 0.3 + Math.sin(sn * 18) * 0.12;
    c.rim.visible = c.t < 12;
    c.rim.scale.setScalar(0.2 + 0.8 * Math.min(1, c.t / 3));
    if (c.t < 12) {
      cr = Math.max(cr, 0.12);
      Math.random() < dt * 14 &&
        war.add(
          war.fx,
          new oi(0.6, 0.6, 0.6),
          new Ce(2, 5, 1),
          c.at.clone().add(ve(Math.random() * 12 - 6, 1, Math.random() * 12 - 6)),
          { life: 0.8, v: ve(Math.random() * 16 - 8, 8 + Math.random() * 14, Math.random() * 16 - 8) },
        );
      Ae("status").textContent = "Borg cutting beam " + Math.round(c.t / 0.12) + "%. Jump or attack!";
      return;
    }
    if (!c.plug) {
      const metal = new qn({ color: 9345168, metalness: 0.8, roughness: 0.45 }),
        wall = this.wrap(this.ring(6.7, 0.6, 11, 1, this.decks())),
        cap = this.disc(metal, 6.8, 0.8),
        base = this.disc(metal, 6.8, 0.8);
      wall.rotation.x = Math.PI / 2;
      cap.position.y = 5.5;
      base.position.y = -5.5;
      c.plug = new ft();
      c.plug.userData.fx = !0;
      c.plug.add(wall, cap, base);
      zt.add(c.plug);
      this.hole && zt.remove(this.hole);
      this.hole = this.disc(new ln({ color: 0 }), 7, 0.6);
      this.hole.position.copy(c.at).y += 0.4;
      const glow = this.ring(7, 0.5, 0.5, 0.8);
      glow.rotation.x = Math.PI / 2;
      this.hole.add(glow);
      zt.add(this.hole);
      DM.hull = Math.max(window.PLAYING && !PLAYING() && war.fuel() >= 0.1 ? 15 : 0, DM.hull - 20);
      war.boom(c.at);
      cr = 1;
      this.say("Hull breached", "The Borg are taking a slice of Destiny");
    }
    c.plug.position.copy(end);
    c.plug.rotation.y += dt * 0.5;
    for (let n = Math.random() < dt * 40 ? 3 : 0; n > 0; n--) {
      const a = Math.random() * 6.28;
      this.spark(
        end
          .clone()
          .add(
            ve(Math.cos(a) * 7.2, Math.random() < 0.5 ? -5.5 : Math.random() * 11 - 5.5, Math.sin(a) * 7.2),
          ),
        18,
      );
    }
    lift >= 1 && (this.endCut(), (this.still = -15));
  },
  ui() {
    if (this.el) return this.el;
    const btn =
      "pointer-events:auto;cursor:pointer;padding:6px 14px;border-radius:16px;border:1px solid #ff5a4a;background:rgba(40,6,6,.9);color:#ffd9d5;font:13px ui-monospace,monospace";
    const e = (this.el = document.createElement("div"));
    e.style.cssText =
      "position:fixed;left:50%;top:calc(92px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:40;width:min(260px,80vw);padding:8px 12px;border-radius:10px;border:1px solid #2fdc5a;background:rgba(2,14,6,.85);color:#b8ffc8;font:12px ui-monospace,monospace;text-align:center;pointer-events:none";
    e.innerHTML =
      '<div></div><div style="height:10px;margin:6px 0;border-radius:5px;background:#12301a;overflow:hidden"><div style="height:100%"></div></div><button style="' +
      btn +
      '"></button>';
    const pop = (this.pop = document.createElement("button"));
    pop.style.cssText = btn + ";position:fixed;z-index:61;display:none;transform:translate(-50%,-120%)";
    const toggle = () => {
      if (!this.state) return;
      this.attacking = !this.attacking;
      /* "Cease fire" holds for the rest of this encounter, tour or not */
      this.held = !this.attacking;
      this.attacking ? this.anger("Destiny is attacking the cube") : (war.salvo = 0);
      pop.style.display = "none";
    };
    pop.onclick = e.lastChild.onclick = toggle;
    document.body.append(e, pop);
    /* a click (not a camera drag) on the cube offers the attack */
    let down = null;
    Aa.addEventListener("pointerdown", (v) => (down = [v.clientX, v.clientY]));
    Aa.addEventListener("pointerup", (v) => {
      pop.style.display = "none";
      if (!this.state || !down || Math.hypot(v.clientX - down[0], v.clientY - down[1]) > 8) return;
      const r = Aa.getBoundingClientRect(),
        scr = (q) => {
          q.project(pt);
          return [r.left + ((q.x + 1) / 2) * r.width, r.top + ((1 - q.y) / 2) * r.height, q.z];
        };
      let hit = null,
        best = 1e9;
      for (const c of this.cubes) {
        const at = c.g.position,
          m = scr(at.clone()),
          edge = scr(at.clone().add(ve(1, 0, 0).applyQuaternion(pt.quaternion).multiplyScalar(65))),
          d = Math.hypot(v.clientX - m[0], v.clientY - m[1]);
        m[2] < 1 &&
          d < Math.max(30, Math.hypot(edge[0] - m[0], edge[1] - m[1])) &&
          d < best &&
          ((best = d), (hit = c));
      }
      if (hit) {
        this.aim = hit;
        this.g = hit.g;
        pop.style.left = v.clientX + "px";
        pop.style.top = v.clientY + "px";
        pop.style.display = "block";
      }
    });
    return e;
  },
  meter() {
    const e = this.ui(),
      c = this.target();
    if (!c) return;
    const pct = Math.max(0, Math.ceil((c.hp / c.max) * 100)),
      n = this.cubes.length,
      label = this.attacking ? "Cease fire" : n > 1 ? "Attack the cubes" : "Attack the cube";
    e.style.display = "block";
    e.children[0].textContent =
      n > 1
        ? "BORG CUBES " + n + " \u00b7 TARGET HULL " + pct + "%"
        : "BORG CUBE HULL " + pct + "% \u00b7 DAMAGE " + (100 - pct) + "%";
    const bar = e.children[1].firstChild.style;
    bar.width = pct + "%";
    bar.background = pct > 50 ? "#2fdc5a" : pct > 25 ? "#ffb347" : "#ff3b30";
    for (const b of [e.lastChild, this.pop]) b.textContent !== label && (b.textContent = label);
  },
  round(t) {
    const c = this.target();
    if (!c) return;
    const r = () => (Math.random() - 0.5) * 50;
    this.shoot(
      ve(t.x, t.my, t.z),
      zt.worldToLocal(c.g.position.clone()).add(ve(r(), r(), 0)),
      new Ce(5, 0.8, 0.3),
      0.7,
      1,
      c,
    );
    hs.play("gun", 0.22, 0.25);
  },
  die(c) {
    const p = zt.worldToLocal(c.g.position.clone());
    for (const m of c.marks) (c.g.remove(m), m.geometry.dispose());
    c.marks = [];
    SHAT.blow(c.g, 18, this.cubes.length > 3 ? 3 : 4);
    Jt.remove(c.g);
    this.cubes.splice(this.cubes.indexOf(c), 1);
    this.aim = null;
    war.wreck(p);
    war.boom(p);
    const left = this.cubes.length;
    if (!left) {
      this.clear();
      return this.say("Borg cube destroyed", "The last cube has broken apart");
    }
    this.g = this.target().g;
    this.say("Borg cube destroyed", left + (left > 1 ? " cubes" : " cube") + " still attacking");
  },
  anger(why) {
    if (this.state === "hostile") return;
    this.state = "hostile";
    this.cool = 0.3;
    this.callAt = this.t + 2 + Math.random() * 3;
    this.say("Borg attack", why);
  },
  /* a hit burns the hull where it lands, the way Destiny takes damage */
  scorch(cube, at) {
    const g = cube.g;
    g.updateMatrixWorld(!0);
    const p = g.worldToLocal(zt.localToWorld(at.clone())),
      a =
        Math.abs(p.x) > Math.abs(p.y)
          ? Math.abs(p.x) > Math.abs(p.z)
            ? "x"
            : "z"
          : Math.abs(p.y) > Math.abs(p.z)
            ? "y"
            : "z",
      sg = Math.sign(p[a]) || 1;
    p.multiplyScalar(40 / (Math.abs(p[a]) || 1));
    const size = 9 + Math.random() * 11;
    for (const k of "xyz")
      k !== a &&
        (p[k] = Math.max(-40 + size / 2, Math.min(40 - size / 2, p[k] + (Math.random() - 0.5) * 22)));
    p[a] = sg * (42.1 + Math.random() * 0.3);
    if (!this.burn)
      this.burn = [0, 1, 2, 3].map(() => {
        const c = document.createElement("canvas");
        c.width = c.height = 128;
        const x = c.getContext("2d");
        const blot = (u, v, r, col) => {
          const q = x.createRadialGradient(u, v, 0, u, v, r);
          q.addColorStop(0, col);
          q.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = q;
          x.fillRect(u - r, v - r, r * 2, r * 2);
        };
        for (let i = 0; i < 60; i++) {
          const t = Math.random() * 6.28,
            r = Math.random() * 44;
          blot(64 + Math.cos(t) * r, 64 + Math.sin(t) * r, 7 + Math.random() * 13, "rgba(12,10,9,.92)");
        }
        for (let i = 0; i < 9; i++)
          blot(
            40 + Math.random() * 48,
            40 + Math.random() * 48,
            5 + Math.random() * 12,
            "rgba(150,48,8,.55)",
          );
        for (let i = 0; i < 90; i++) {
          const t = Math.random() * 6.28,
            r = Math.random() ** 0.8 * 36,
            z = 1 + Math.random() * 3.5;
          x.fillStyle = ["#7a2304", "#c8480a", "#ff8a20", "#1c1512", "#1c1512"][(Math.random() * 5) | 0];
          x.fillRect(64 + Math.cos(t) * r, 64 + Math.sin(t) * r, z * (0.5 + Math.random()), z * 0.7);
        }
        return new ln({ map: new Xn(c), transparent: !0, depthWrite: !1 });
      });
    const m = new $e(
      new oi(a === "x" ? 0.1 : size, a === "y" ? 0.1 : size, a === "z" ? 0.1 : size),
      this.burn[(Math.random() * 4) | 0],
    );
    m.position.copy(p);
    m.userData.fx = !0;
    g.add(m);
    cube.marks.push(m);
    if (cube.marks.length > 30) {
      const o = cube.marks.shift();
      g.remove(o);
      o.geometry.dispose();
    }
    const w = zt.worldToLocal(g.localToWorld(p.clone()));
    war.add(war.fx, new Xt(1, 16, 12), new Ce(4, 1.4, 0.3), w, { life: 0.55, grow: 6 });
    for (let k = 0; k < 6; k++) this.spark(w, 30);
    hs.tone(140, 40, 0.3, 0.25);
  },
  shoot(from, to, color, size, mine, cube) {
    war.add(this.shots, new oi(size, size, 9), color, from, { to, mine, cube });
    this.shots[this.shots.length - 1].m.lookAt(zt.localToWorld(to.clone()));
  },
  /* jump out before she is lost; shooting enough cubes first keeps her in the fight */
  retreat() {
    if (this.fled !== null || this.state !== "hostile" || _t !== "cruise" || war.fuel() < 0.1) return;
    if (this.cubes.length < this.OUTGUNNED || DM.hull > this.RETREAT) return;
    /* her hull is held here while the drive charges, so the jump always gets away */
    this.fled = Math.min(15, DM.hull);
    as = { env: "cruise", until: Date.now() + 4e4 };
    _t = "charge";
    Qn = 0;
    hs.charge();
    const n = this.cubes.length;
    shipLog("Retreated by FTL from " + n + " Borg cubes, hull " + Math.round(DM.hull) + "%");
    this.say("Retreating", "Too many Borg cubes. Destiny is jumping to FTL");
  },
  tick(dt) {
    SHAT.tick(dt);
    if (this.hole && _t !== "ftl" && Math.random() < dt * 7) {
      const a = Math.random() * 6.28;
      this.spark(this.hole.position.clone().add(ve(Math.cos(a) * 6, 1, Math.sin(a) * 6)), 14);
    }
    this.hole &&
      (DM.hull >= 100 || (_t === "ftl" && DM.hull >= 100)) &&
      (zt.remove(this.hole), (this.hole = null));
    this.dry(dt);
    if (
      this.wait >= 0 &&
      _t === "cruise" &&
      gt === "cruise" &&
      !war.on &&
      !DOOM.state &&
      !AB() &&
      (this.wait -= dt) < 0
    )
      this.start();
    if (!this.state) return;
    if (_t === "ftl" || gt !== "cruise" || DOOM.state || AB()) return this.clear();
    this.t += dt;
    this.attacking && (war.salvo = Math.max(war.salvo || 0, 0.5));
    war.next = Math.max(war.next, 40);
    for (const c of this.cubes) {
      c.t += dt;
      const k = Math.min(1, c.t / c.dur),
        e = 1 - Math.pow(1 - k, 3);
      c.g.position.lerpVectors(c.from, c.to, e);
      c.g.position.y += Math.sin(sn * 0.4 + c.spin) * 3;
      c.g.rotation.y = c.spin + sn * 0.035;
      c.g.rotation.x = 0.08;
    }
    this.g = this.target().g;
    this.meter();
    this.skin.emissiveIntensity = (this.state === "hostile" ? 3.2 : 2.2) + Math.sin(sn * 2.3) * 0.5;
    if (this.state === "approach" && this.t > 16.5) {
      this.state = "watch";
    }
    if (this.state !== "approach" && !this.told) {
      this.told = 1;
      hs.play("borg", 1);
      this.say(
        "Incoming transmission",
        hs.on ? "The Borg are hailing Destiny" : "Borg hail received (turn sound on to hear it)",
      );
    }
    /* on tour (not free camera, not flying) Destiny opens fire by herself, a few seconds after the hail */
    if (this.state !== "approach" && this.t > 20 && !this.attacking && !this.held && !dn && !PILOT.mode) {
      this.attacking = !0;
      war.salvo = 0.5;
      this.anger("Destiny is attacking the Borg");
    }
    this.retreat();
    this.cutting(dt);
    if (war.salvo > 0) {
      this.anger("Destiny opened fire. The Borg are returning fire");
    }
    if (_t === "charge") this.anger("FTL detected. The Borg are firing");
    if (this.state === "hostile") {
      if (this.callAt >= 0 && this.t > this.callAt) {
        this.calls || this.call();
        this.callAt = -1;
      }
      /* a bigger fleet hits harder, but not so hard that Destiny is gone at once */
      const gang = Math.sqrt(this.cubes.length);
      for (const c of this.cubes) {
        if (c.t < c.dur * 0.6 || (c.cool -= dt) > 0) continue;
        c.cool = (_t === "charge" ? 0.35 : 1.3 + Math.random()) * gang;
        const here = zt.worldToLocal(c.g.position.clone()),
          to = ve((Math.random() - 0.5) * 12, 3, (Math.random() - 0.5) * 50);
        this.shoot(
          here.add(ve((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, 30)),
          to,
          new Ce(0.4, 6, 0.8),
          2.2,
          0,
        );
        hs.play("shot", 0.3, 0.3);
      }
    }
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const b = this.shots[i];
      if (!b) continue;
      const d = b.to.clone().sub(b.m.position),
        L = d.length(),
        s = (b.mine ? 420 : 260) * dt;
      if (L <= s + (b.mine ? 40 : 2)) {
        war.drop(b);
        this.shots.splice(i, 1);
        if (b.mine) {
          const c = b.cube;
          if (!this.cubes.includes(c)) continue;
          this.scorch(c, b.m.position);
          if (--c.hp <= 0) {
            this.die(c);
            if (!this.state) return;
          } else this.meter();
        } else if (!DM.hit(b.to, 2)) {
          war.boom(b.to);
          cr = Math.max(cr, 0.45);
          hs.tone(90, 35, 0.4, 0.4);
        } else {
          cr = Math.max(cr, 0.2);
          hs.tone(320, 90, 0.3, 0.25);
        }
      } else b.m.position.addScaledVector(d, s / L);
    }
    this.fled !== null && (DM.hull = Math.max(DM.hull, this.fled));
    for (const c of this.cubes)
      if (c.marks.length && Math.random() < dt * Math.min(6, c.marks.length * 0.25)) {
        const m = c.marks[(Math.random() * c.marks.length) | 0];
        this.spark(zt.worldToLocal(c.g.localToWorld(m.position.clone())), 22);
      }
  },
};
setTimeout(() => {
  const b = document.createElement("button");
  b.id = "bBorg";
  b.textContent = "Summon Borg cubes";
  b.onclick = () => BORG.summon();
  (
    [...document.querySelectorAll("#ui .grp")]
      .find((g) => g.firstChild.textContent.startsWith("Dev"))
      ?.querySelector(".pan") || Ae("ui")
  ).appendChild(b);
}, 0);
addEventListener(
  "keydown",
  (e) => {
    if (e.altKey && e.code === "KeyB") {
      e.preventDefault();
      e.stopImmediatePropagation();
      e.repeat || BORG.cheat();
    }
  },
  !0,
);
{
  const m = document.createElement("button");
  m.id = "bMute";
  m.style.cssText =
    "position:fixed;right:calc(12px + env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:60;padding:8px 14px;border-radius:20px;border:1px solid #3d7dff;background:rgba(3,8,18,.8);color:#dcebff;font:13px ui-monospace,monospace;cursor:pointer";
  document.body.appendChild(m);
  const label = () => (m.textContent = hs.on ? "\u{1F50A} Mute" : "\u{1F507} Unmute");
  m.onclick = () => Ae("bSound").click();
  Ae("bSound").addEventListener("click", label);
  hs.on || Ae("bSound").click();
  label();
  /* browsers hold audio until the first click or key press */
  for (const ev of ["pointerdown", "keydown", "touchend"])
    addEventListener(
      ev,
      () => {
        hs.on && hs.a.state !== "running" && hs.a.resume();
      },
      !0,
    );
}
