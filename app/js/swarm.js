var war = {
  fuel() {
    return this.tank ?? (this.tank = nn.get("tank", 1));
  },
  hist: [],
  gauge(dt) {
    let f = this.fuel();
    if (gt === "skim" && !(TR.sun && TR.sun.mode === "in")) f = this.tank = Math.min(1, f + (dt * 0.8) / 60);
    if ((this.gt_ = (this.gt_ || 0) + dt) >= 1) {
      this.gt_ = 0;
      nn.set("tank", f);
      this.hist.push([f, gt === "skim"]);
      this.hist.length > 180 && this.hist.shift();
    }
  },
  send() {
    if (this.ms || _t !== "cruise" || EMPTY) return;
    gt !== "cruise" && Ia("cruise");
    const to = pi.visible ? pi.position.clone() : ve(500, -60, -700);
    to.setLength(Math.min(to.length(), 850));
    this.ms = { p: 0, to, last: Bi.position.clone() };
    cs({ n: "Shuttle mission", s: "Away team heading for the planet" });
    Sn = { which: "mission", t: 0 };
    Ma = 1;
  },
  fly() {
    const m = this.ms;
    if (!m) return;
    const w = Math.sin(Math.PI * m.p);
    Bi.visible = !0;
    Bi.position.lerp(m.to, w * w);
    Bi.position.y += 70 * w * (1 - w);
    w > 0.05 && Bi.position.distanceTo(m.last) > 0.01 && Bi.lookAt(m.last);
  },
  run(dt) {
    const m = this.ms;
    if (!m) return;
    if (_t === "ftl" || gt !== "cruise") {
      this.ms = null;
      return;
    }
    const left = _t === "charge" ? 0 : tu - Qn;
    m.last.copy(Bi.position);
    m.p += dt * Math.max(1 / 60, (1 - m.p) / Math.max(left - 2, 0.5));
    if (left <= 10 && m.p < 1)
      Ae("status").textContent = "Leaving in " + Math.max(0, Math.ceil(left)) + "… shuttle on final approach";
    if (m.p >= 1) {
      this.ms = null;
      Ae("status").textContent = window.LOOT ? LOOT() : "Shuttle aboard";
    }
  },
  count() {
    let e = this.el;
    if (!e) {
      e = this.el = document.createElement("div");
      e.id = "ftlCount";
      e.style.cssText =
        "position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:20;pointer-events:none;padding:4px 26px;border-radius:50%/50%;background:rgba(3,8,18,.75);border-top:3px solid #3d7dff;border-bottom:3px solid #3d7dff;font:34px SGUAncient,ui-monospace,monospace;letter-spacing:4px;white-space:nowrap;text-align:center";
      document.body.appendChild(e);
    }
    const show =
      _t === "charge" ||
      (!this.on && _t === "cruise" && gt === "cruise" && !(TR.sun && TR.sun.mode === "out"));
    e.style.display = show && !DOOM.state ? "block" : "none";
    if (!show) return;
    const s = _t === "charge" ? 0 : Math.max(0, Math.ceil(tu - Qn)),
      red = s <= 10,
      c = red ? "#ff3b30" : "#dcebff";
    const tm = String((s / 60) | 0).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    e.innerHTML =
      tm.replace(/\d/g, (d) => "OABCDEFGHI"[d]) +
      '<div style="font:12px ui-monospace,monospace;letter-spacing:2px;opacity:.7">' +
      tm +
      "</div>";
    e.style.color = c;
    e.style.textShadow = "0 0 12px " + (red ? "#ff1e10" : "#4d9bff");
  },
  need() {
    if (this.fuel() < 0.1) {
      this.stuck || ((this.stuck = !0), (Ae("status").textContent = "Power below 10%: FTL unavailable"));
      return !0;
    }
    this.stuck = !1;
    if (this.fuel() > 0.25) return !1;
    this.refuel = !0;
    gt !== "skim" && Ia("skim");
    cs({ n: "Recharging", s: "Four jumps made: charging at a star before the fifth" });
    return !0;
  },
  wing: [],
  foes: [],
  fx: [],
  bolts: [],
  /* each stop rolls its own luck: is there a swarm here at all, and does it bring a mother ship */
  armed() {
    return (this.here ?? (this.here = nn.get("swarmHere", 0))) === 1;
  },
  setHere(v) {
    ((this.here = v), nn.set("swarmHere", v));
  },
  arrived() {
    const yes = Math.random() < (window.__attack ?? 0.3);
    (this.setHere(yes ? 1 : 0), yes && (this.next = 12 + Math.random() * 40));
  },
  wantMother() {
    return window.__mother !== void 0 ? window.__mother : Math.random() < 0.25;
  },
  mother() {
    if (!this.shipKit) this.shipKit = this.buildShip();
    return this.shipKit.clone(!0);
  },
  buildShip() {
    const THREE = {
      Group: ft,
      Mesh: $e,
      SphereGeometry: Xt,
      BoxGeometry: oi,
      TorusGeometry: Ws,
      CylinderGeometry: Ri,
      CircleGeometry: Hs,
      BufferGeometry: at,
      BufferAttribute: yt,
      Vector3: P,
      MeshStandardMaterial: qn,
      MeshBasicMaterial: ln,
      DoubleSide: qt,
    };
    const ship = new ft();
    const skin = new Yr().load(ASSET[24]);
    skin.colorSpace = Nt;
    skin.wrapS = skin.wrapT = 1000;
    skin.anisotropy = 8;
    const lit = (r, g, b, k) => new ln({ color: new Ce(r, g, b).multiplyScalar(k) });
    const hull = new qn({ map: skin, color: 16777215, metalness: 0.45, roughness: 0.6 }),
      dark = new qn({ color: 2830127, metalness: 0.7, roughness: 0.5 }),
      glow = lit(0.16, 0.55, 1, 3.2);
    function add(geo, m, x = 0, y = 0, z = 0, p = ship) {
      const o = new THREE.Mesh(geo, m);
      o.position.set(x, y, z);
      p.add(o);
      return o;
    }
    const cyl = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n).rotateX(Math.PI / 2),
      box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
    const rock = new THREE.MeshStandardMaterial({
        map: skin,
        color: 0xffffff,
        metalness: 0.35,
        roughness: 0.55,
        flatShading: false,
      }),
      win = lit(1, 0.54, 0.19, 2.2);
    function lump(x, y, z) {
      return 1 + 0.035 * Math.sin(x * 5 + z * 3) * Math.sin(y * 4 - z * 4);
    }
    // point on the hull for a unit direction: long, humped on top, flatter below
    const B = (u) => Math.sign(u) * Math.abs(u) ** 0.55;
    function hullAt(v) {
      const k = lump(v.x, v.y, v.z),
        groove = 1 - 0.18 * Math.exp((-v.y * v.y) / 0.008),
        bay = v.y > 0 ? 1 - 0.3 * Math.exp(-((v.x / 0.32) ** 4) - ((v.z - 0.26) / 0.4) ** 4) : 1;
      return new THREE.Vector3(
        B(v.x) * 4.5 * k * groove,
        B(v.y) * (v.y > 0 ? 2.5 : 1.35) * k * bay,
        B(v.z) * 11 * k * groove * (1 - 0.12 * Math.max(0, v.y)),
      );
    }
    const body = new THREE.SphereGeometry(1, 72, 48),
      P0 = body.attributes.position,
      q = new THREE.Vector3();
    for (let i = 0; i < P0.count; i++) {
      const w = hullAt(q.fromBufferAttribute(P0, i).normalize());
      P0.setXYZ(i, w.x, w.y, w.z);
    }
    body.computeVertexNormals();
    const skinned = body.toNonIndexed(),
      a = skinned.attributes.position,
      uv = skinned.attributes.uv,
      n = new THREE.Vector3(),
      c = [0, 1, 2].map(() => new THREE.Vector3());
    for (let i = 0; i < a.count; i += 3) {
      c.forEach((v, k) => v.fromBufferAttribute(a, i + k));
      n.subVectors(c[1], c[0]).cross(c[2].clone().sub(c[0]));
      const X = Math.abs(n.x),
        Y = Math.abs(n.y),
        Z = Math.abs(n.z);
      c.forEach((v, k) => {
        if (Y >= X && Y >= Z) uv.setXY(i + k, v.x / 9 + 0.5, v.z / 6);
        else if (X >= Z) uv.setXY(i + k, v.z / 9, v.y / 6 + 0.5);
        else uv.setXY(i + k, v.x / 9 + 0.5, v.y / 6 + 0.5);
      });
    }
    add(skinned, rock);
    for (let i = 0; i < 140; i++) {
      const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(),
        w = hullAt(v),
        lit = i % 12 == 0;
      const o = add(
        lit ? box(0.09, 0.09, 0.09) : new THREE.SphereGeometry(0.06 + Math.random() ** 3 * 0.22, 10, 8),
        lit ? win : rock,
        w.x,
        w.y,
        w.z,
      );
      o.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    }
    const th = new THREE.BufferGeometry();
    new Response(
      new Blob([Uint8Array.from(atob(ASSET[25]), (c) => c.charCodeAt(0))])
        .stream()
        .pipeThrough(new DecompressionStream("gzip")),
    )
      .arrayBuffer()
      .then((buf) => {
        th.setAttribute(
          "position",
          new THREE.BufferAttribute(
            Float32Array.from(new Int16Array(buf, 0, 70563), (v) => (v / 100) * 0.0095),
            3,
          ),
        );
        th.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, 141126, 37014), 1));
        th.computeVertexNormals();
        th.rotateX(-Math.PI / 2);
      });
    const thm = new THREE.MeshStandardMaterial({
      color: 0x0c0d0e,
      metalness: 0.5,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });
    for (const x of [-2.1, 0, 2.1]) {
      add(th, thm, x, -0.2, -11.9).userData.keep = 1;
      add(new THREE.CircleGeometry(0.58, 32), glow, x, -0.2, -11.9).rotation.y = Math.PI;
    }
    const lamp = lit(0.27, 0.69, 1, 2.4),
      shell = dark.clone(),
      void_ = new THREE.MeshStandardMaterial({ color: 0x07090a, roughness: 1 });
    shell.side = THREE.DoubleSide;
    for (const d of [-1, 1]) {
      const port = new THREE.Group();
      port.position.x = d * 4.7;
      port.rotation.y = (d * Math.PI) / 2;
      ship.add(port);
      port.scale.set(0.7, 0.7, 1);
      add(
        new THREE.CylinderGeometry(1.65, 1.9, 1.9, 40, 1, true).rotateX(Math.PI / 2),
        shell,
        0,
        0,
        -0.3,
        port,
      );
      add(new THREE.TorusGeometry(1.55, 0.22, 10, 48), hull, 0, 0, 0.65, port).rotation.z = Math.PI / 2;
      add(new THREE.CircleGeometry(1.75, 32), void_, 0, 0, 0, port);
      add(new THREE.TorusGeometry(1.15, 0.14, 8, 40), dark, 0, 0, 0.3, port);
      add(new THREE.TorusGeometry(0.7, 0.05, 8, 40), lamp, 0, 0, 0.08, port);
    }
    const br = new THREE.Group();
    br.position.set(0, 1.3, 2.6);
    ship.add(br);
    add(new THREE.CylinderGeometry(0.9, 1.2, 1.4, 32), dark, 0, -0.5, 0, br).scale.z = 2.4;
    add(new THREE.SphereGeometry(1, 64, 40), hull, 0, 0.45, 0.6, br).scale.set(1.45, 0.65, 4.2);
    for (const [h, k] of [
      [0, 1],
      [0.2, 0.95],
      [0.4, 0.79],
    ]) {
      const w = Math.sqrt(1 - (h / 0.65) ** 2);
      add(
        new THREE.TorusGeometry(1, 0.012, 4, 96).rotateX(Math.PI / 2),
        dark,
        0,
        0.45 + h - 0.08,
        0.6,
        br,
      ).scale.set(1.46 * w, 1, 4.22 * w);
      for (let i = 0; i < 70; i++) {
        if (i % 9 == 0) continue;
        const t = (i / 70) * Math.PI * 2,
          x = Math.cos(t) * 1.46 * w,
          z = Math.sin(t) * 4.22 * w;
        add(box(0.12, 0.07, 0.12), win, x, 0.45 + h, 0.6 + z, br).rotation.y = -Math.atan2(
          Math.sin(t) / 4.22,
          Math.cos(t) / 1.46,
        );
      }
    }
    for (const [h, n, m, size] of [
      [0, 48, lamp, 0.11],
      [0.22, 32, win, 0.09],
      [-0.3, 32, win, 0.09],
    ])
      for (let i = 0; i < n; i++) {
        if (h && i % 7 < 2) continue;
        const t = (i / n) * Math.PI * 2,
          r = Math.sqrt(1 - h * h),
          w = hullAt(new THREE.Vector3(Math.cos(t) * r, h, Math.sin(t) * r)).multiplyScalar(1.008);
        add(box(size, size * 0.7, size), m, w.x, w.y, w.z);
      }
    for (const h of [-0.2, -0.15, -0.1, 0.1, 0.15, 0.2])
      for (let i = 0; i < 220; i++) {
        if (Math.sin(i * 0.37 + h * 40) + Math.sin(i * 1.7 + h * 90) < -0.2) continue;
        const t = (i / 220) * Math.PI * 2,
          r = Math.sqrt(1 - h * h),
          w = hullAt(new THREE.Vector3(Math.cos(t) * r, h, Math.sin(t) * r)).multiplyScalar(1.006);
        add(box(0.07, 0.06, 0.07), win, w.x, w.y, w.z);
      }
    for (const d of [-1, 1]) {
      for (const z of [-0.15, 0.35]) {
        const w = hullAt(new THREE.Vector3(d * 0.48, 0.83, z).normalize()),
          gun = new THREE.Group();
        gun.position.copy(w);
        ship.add(gun);
        add(new THREE.CylinderGeometry(0.55, 0.68, 0.45, 20), dark, 0, 0.08, 0, gun);
        add(box(0.75, 0.38, 0.9), hull, 0, 0.42, 0, gun);
        for (const x of [-0.18, 0.18]) add(cyl(0.09, 0.09, 1.7, 8), dark, x, 0.45, 1.1, gun);
      }
      add(box(0.45, 0.45, 1.6), hull, d * 1.2, -0.2, 10, ship);
      add(cyl(0.13, 0.17, 3, 10), dark, d * 1.2, -0.2, 11.9);
    }

    // merge the hundreds of small parts into one mesh per material
    ship.updateMatrixWorld(!0);
    const bins = new Map(),
      out = new ft();
    ship.traverse((o) => {
      if (!o.isMesh) return;
      if (o.userData.keep) {
        const k = new $e(o.geometry, o.material);
        o.matrixWorld.decompose(k.position, k.quaternion, k.scale);
        out.add(k);
        return;
      }
      let ge = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      ge.applyMatrix4(o.matrixWorld);
      (bins.get(o.material) || bins.set(o.material, []).get(o.material)).push(ge);
    });
    for (const [ma, list] of bins) {
      const ge = new at();
      for (const [name, size] of [
        ["position", 3],
        ["normal", 3],
        ["uv", 2],
      ]) {
        let n = 0;
        for (const q of list) n += q.attributes.position.count * size;
        const arr = new Float32Array(n);
        let i = 0;
        for (const q of list) {
          const l = q.attributes.position.count * size;
          arr.set(q.attributes[name].array.subarray(0, l), i);
          i += l;
        }
        ge.setAttribute(name, new yt(arr, size));
      }
      out.add(new $e(ge, ma));
    }
    for (const x of [-2.1, 0, 2.1]) {
      const h = rc(new Ce(0.35, 0.9, 2.2), 3.4, 3.4, 0.45);
      h.position.set(x, -0.2, -12.5);
      out.add(h);
    }
    const g = new ft();
    out.scale.setScalar(4.2);
    g.add(out);
    return g;
  },
  launch(f) {
    const p = f.m.position;
    for (let k = 0; k < 3; k++) {
      const m = new $e(...this.kit);
      zt.add(m);
      m.position.copy(p);
      this.foes.push({
        m,
        hp: 6,
        a: f.a + (Math.random() - 0.5) * 1.2,
        R: 95 + Math.random() * 75,
        h: 45 + Math.random() * 55,
        w: (k % 2 ? 1 : -1) * (0.18 + Math.random() * 0.2),
        d: 0,
        gun: 2 + Math.random() * 3,
        born: this.t,
        out: p.clone().add(ve((k - 1) * 14, -16, 0)),
      });
    }
    hs.tone(90, 260, 0.8, 0.5);
  },

  escorts(dt) {
    const cube = BORG.g && (BORG.state === "hostile" || BORG.cut) ? BORG.g : null,
      boss = this.on ? this.foes.find((f) => f.mother) : null;
    [Bi, ar].forEach((m, k) => {
      let W =
        this.wing[k] ||
        (this.wing[k] = {
          w: 0,
          p: ve(0, 0, 0),
          aim: ve(0, 0, 0),
          cool: 1 + k * 0.4,
          a: k * 3.14,
          foe: null,
        });
      let ready =
        (cube || (this.on && this.foes.length)) &&
        mi.shuttle.k === 0 &&
        !(k === 0 && (this.ms || PILOT.shuttle)) &&
        _t === "cruise";
      if (mi.shuttle.k > 0) {
        W.w = 0;
        return;
      }
      if (!ready) {
        W.w = Math.max(0, W.w - dt * 0.3);
        return;
      }
      W.w === 0 && (W.p.copy(m.position), W.aim.copy(m.position).add(ve(0, 0, 10)));
      ((W.w = Math.min(1, W.w + dt * 0.5)), (W.a += dt * (k ? -0.7 : 0.7)));
      if (cube) W.foe = null;
      else if (boss) W.foe = boss;
      else this.foes.includes(W.foe) || (W.foe = this.foes[(Math.random() * this.foes.length) | 0]);
      const big = cube ? 125 : boss ? 75 : 48;
      let t = cube ? cube.position.clone() : zt.localToWorld(W.foe.m.position.clone()),
        goal = t.clone().add(ve(Math.cos(W.a) * big, 12 + Math.sin(W.a * 1.7) * 14, Math.sin(W.a) * big));
      goal.y = Math.max(goal.y, 42);
      let step = goal.sub(W.p),
        L = step.length();
      L > 0 && W.p.addScaledVector(step, Math.min(1, dt * 1.3, (dt * 110) / L));
      W.aim.lerp(t, Math.min(1, dt * 5));
      if (W.w > 0.7 && (W.cool -= dt) < 0 && W.p.distanceTo(t) < (cube ? 210 : 170)) {
        W.cool = 0.8 + Math.random() * 0.5;
        const from = zt.worldToLocal(W.p.clone());
        if (cube) {
          BORG.anger("Shuttles opened fire. The cube is returning fire");
          BORG.shoot(from, zt.worldToLocal(t.clone()), new Ce(0.6, 4, 2.6), 0.6, 1);
        } else this.add(this.bolts, new oi(0.6, 0.6, 6), new Ce(0.6, 4, 2.6), from, { foe: W.foe });
        hs.play("gun", 0.22, 0.25) || hs.tone(520, 180, 0.1, 0.18);
      }
    });
  },
  on: !1,
  t: 0,
  next: 70 + Math.random() * 60,
  kit: null,
  async load() {
    const c = window.CAP,
      Geo = Object.getPrototypeOf(Xt),
      Attr = Object.getPrototypeOf(new Xt(1).attributes.position.constructor),
      un_ = async (s, T) =>
        new T(
          await new Response(
            new Blob([Uint8Array.from(atob(s), (a) => a.charCodeAt(0))])
              .stream()
              .pipeThrough(new DecompressionStream("gzip")),
          ).arrayBuffer(),
        );
    const g = new Geo();
    g.setAttribute("position", new Attr(await un_(c.p, Float32Array), 3));
    g.setAttribute("uv", new Attr(await un_(c.u, Float32Array), 2));
    g.setIndex(new Attr(await un_(c.i, Uint32Array), 1));
    g.computeVertexNormals();
    const im = new Image();
    im.src = c.t;
    await im.decode();
    const x = new Xn(im);
    x.colorSpace = Nt;
    this.kit = [
      g,
      new qn({
        map: x,
        emissiveMap: x,
        emissive: new Ce(0.35, 0.35, 0.35),
        metalness: 0.4,
        roughness: 0.5,
        side: qt,
      }),
    ];
  },
  summonMother() {
    if (!this.kit || _t !== "cruise" || DOOM.state) return;
    gt !== "cruise" && Ia("cruise");
    if (!this.on) {
      this.forceMother = !0;
      this.start();
      this.forceMother = !1;
      return;
    }
    if (this.foes.some((f) => f.mother)) return;
    const g = this.mother();
    zt.add(g);
    this.done = 0;
    this.foes.push({
      m: g,
      mother: !0,
      keep: !0,
      born: this.t,
      rad: 30,
      hp: 110,
      a: Math.random() * 6.28,
      w: 0.025,
      d: 0,
      gun: 4,
      bay: 1,
      launches: 4,
    });
    this.place(0);
    cs({ n: "Mother ship detected", s: "Destroy it before it launches more" });
    ((Sn = { which: "swarm", t: 0 }), (Ma = 1));
  },
  start() {
    if (this.on || !this.kit || _t !== "cruise") return;
    this.on = !0;
    this.power = Math.random() < (window.__heavy ?? 0.25) ? 3.7 : 1;
    this.t = 0;
    this.done = 0;
    const from = Math.random() * 6.28;
    for (let k = 0; k < 22; k++) {
      const m = new $e(...this.kit);
      zt.add(m);
      this.foes.push({
        m,
        hp: 6,
        a: from + Math.random() * 0.9,
        R: 85 + Math.random() * 75,
        h: 45 + Math.random() * 55,
        w: (k % 2 ? 1 : -1) * (0.18 + Math.random() * 0.2),
        d: Math.random() * 2.5,
        gun: Math.random() * 4,
      });
    }
    this.arriving = this.forceMother || this.wantMother();
    if (this.arriving) {
      const g = this.mother();
      zt.add(g);
      this.foes.push({
        m: g,
        mother: !0,
        keep: !!this.forceMother,
        rad: 30,
        hp: 110,
        a: from + 0.4,
        w: 0.025,
        d: 0,
        gun: 9,
        bay: 10,
        launches: 4,
      });
    }
    window.__heavy === void 0 && this.arriving && (this.power = 1);
    this.setHere(0);
    this.place(0);
    dn ||
      (cs(
        this.arriving
          ? { n: "Mother ship detected", s: "Destroy it before it launches more" }
          : this.power > 1
            ? { n: "Heavy swarm incoming", s: "Destiny may not survive this one" }
            : { n: "Swarm incoming", s: "Destiny’s cannons are tracking" },
      ),
      (Sn = { which: "swarm", t: 0 }),
      (Ma = 1));
  },
  place(dt) {
    for (const f of this.foes) {
      f.a += f.w * dt;
      if (f.mother) {
        const e = Math.max(0, 1 - (this.t - (f.born || 0)) / 11),
          R = 235 + 750 * e * e,
          p = f.m.position;
        p.set(Math.sin(f.a) * R, 82 + Math.sin(this.t * 0.5) * 5 + 90 * e * e, 20 + Math.cos(f.a) * R);
        f.m.rotation.y = Math.atan2(-p.x, 20 - p.z);
        continue;
      }
      const e = Math.max(0, 1 - (this.t - f.d) / 7),
        R = f.R + 420 * e * e,
        p = f.m.position,
        o = p.clone();
      p.set(Math.sin(f.a) * R, f.h + Math.sin(this.t * 2 + f.d * 5) * 5, 60 + Math.cos(f.a) * R);
      if (f.out) {
        const q = Math.min(1, (this.t - f.born) / 4);
        q < 1 ? p.lerpVectors(f.out, p.clone(), q * q * (3 - 2 * q)) : (f.out = null);
      }
      dt &&
        o.distanceToSquared(p) > 1e-6 &&
        f.m.quaternion.setFromUnitVectors(ve(0, 0, 1), o.subVectors(p, o).normalize());
    }
  },
  add(list, geo, color, pos, o) {
    const m = new $e(geo, new ln({ color, transparent: !0, blending: Nn, depthWrite: !1 }));
    m.position.copy(pos);
    zt.add(m);
    list.push({ m, age: 0, ...o });
  },
  boom(p) {
    hs.tone(190, 28, 0.9, 0.6);
    this.add(this.fx, new Xt(1, 16, 12), new Ce(5, 2.2, 0.6), p, { life: 0.8, grow: 13 });
    for (let k = 0; k < 9; k++)
      this.add(this.fx, new oi(0.8, 0.8, 0.8), new Ce(3, 1.2, 0.3), p, {
        life: 1.4,
        v: ve(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(45),
      });
  },
  wreck(p) {
    Oi = Math.max(Oi, 0.5);
    cr = Math.max(cr, 1);
    for (let k = 0; k < 14; k++) {
      const q = p
        .clone()
        .add(ve((Math.random() - 0.5) * 90, (Math.random() - 0.5) * 35, (Math.random() - 0.5) * 90));
      this.add(this.fx, new Xt(1, 16, 12), new Ce(5, 2, 0.5), q, {
        life: 0.8 + Math.random() * 1.6,
        grow: 12 + Math.random() * 26,
      });
    }
    for (let k = 0; k < 90; k++)
      this.add(this.fx, new oi(1.5, 1.5, 4), new Ce(3, 1.1, 0.3), p, {
        life: 2 + Math.random() * 2,
        v: ve(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(140),
      });
    hs.tone(120, 20, 2.5, 1);
    cs({ n: "Mother ship destroyed", s: "The swarm has lost its carrier" });
  },
  drop(o) {
    zt.remove(o.m);
    if (o.mother) {
      o.m.traverse((c) => {
        c.isMesh && (c.geometry.dispose(), c.material.dispose());
      });
      return;
    }
    o.m.material !== (this.kit && this.kit[1]) && (o.m.material.dispose(), o.m.geometry.dispose());
  },
  clear() {
    for (const l of [this.foes, this.bolts, this.fx]) l.splice(0).forEach((o) => this.drop(o));
    this.on = !1;
    this.next = 100 + Math.random() * 120;
  },
  flyby() {
    if (!hs.on || !this.on || _t !== "cruise") return;
    const now = hs.a.currentTime;
    let pass = !1;
    for (const f of this.foes) {
      if (f.mother) continue;
      const near = zt.localToWorld(f.m.position.clone()).distanceTo(pt.position) < 150;
      near && !f.near && (pass = !0);
      f.near = near;
    }
    pass
      ? hs.play("flyby", 0.5, 0.5)
      : this.foes.length && now - (hs.last.flyby ?? -99) > 3.5 && hs.play("flyby", 0.2);
  },
  tick(dt) {
    this.flyby();
    this.gauge(dt);
    DOOM.tick(dt);
    DM.tick(dt);
    FX.tick(dt);
    this.on && _t === "cruise" && (Qn = 0);
    this.count();
    this.run(dt);
    if (gt === "skim") {
      (TR.sun && TR.sun.mode === "in") || (this.st = (this.st || 0) + dt);
    } else if (this.st) {
      const full = this.st > 40;
      this.st = 0;
      if (full) {
        if (this.refuel && this.fuel() > 0.6) {
          this.refuel = !1;
          nu();
        }
      }
    }
    if (!this.on && _t === "cruise" && gt === "cruise") {
      if (Kn.across >= 0.5 && nn.get("seedMet", 0) !== Kn.galaxy && !Sn && !dn) {
        nn.set("seedMet", Kn.galaxy);
        cs({ n: "Rendezvous", s: "Halfway across the galaxy: the seed ship is in range. Dock when ready." });
        Sn = { which: "meet", t: 0 };
        Ma = 1;
      } else !AB() && this.armed() && !this.ms && (this.next -= dt) < 0 && this.start();
    }
    if (this.on && _t === "ftl") return this.clear();
    if (this.on) {
      this.t += dt;
      this.place(dt);
      Sn && Sn.which === "swarm" && (Sn.t = Math.min(Sn.t, 8));
    }
    this.escorts(dt);
    this.salvo = Math.max(0, (this.salvo || 0) - dt);
    for (const t of TUR) {
      let want = 0,
        aim = null,
        best = 1e9;
      for (const f of this.foes) {
        const p = f.m.position,
          d = Math.hypot(p.x - t.x, p.z - t.z);
        d < best && d < 260 && ((best = d), (aim = f));
      }
      if (TUR.indexOf(t) > 1) {
        const M = this.foes.find((f) => f.mother);
        M && Math.hypot(M.m.position.x - t.x, M.m.position.z - t.z) < 460 && (aim = M);
      }
      if (aim) {
        const p = aim.m.position;
        want = Math.atan2(p.x - t.x, p.z - t.z) - Math.atan2(t.dx, t.dz);
      }
      let off = Math.atan2(Math.sin(want - t.g.rotation.y), Math.cos(want - t.g.rotation.y));
      t.g.rotation.y += Math.sign(off) * Math.min(Math.abs(off), dt * 2.2);
      let el = 0;
      if (aim) {
        const p = aim.m.position;
        el = Math.max(0, Math.min(0.7, Math.atan2(p.y - t.my, Math.hypot(p.x - t.x, p.z - t.z))));
      }
      if (t.tilt) {
        t.elev += (el - t.elev) * Math.min(1, dt * 4);
        t.tilt.quaternion.setFromAxisAngle(ve(-t.dz, 0, t.dx), t.elev);
      }
      const locked = aim && Math.abs(off) < 0.15;
      if ((this.salvo > 0 || (locked && this.t > 4)) && this.fuel() > 0.05 && (t.cool -= dt) < 0) {
        t.cool = 0.45 + Math.random() * 0.3;
        this.tank = Math.max(0, this.fuel() - 0.001);
        if (BORG.state && !aim) {
          BORG.round(t);
          continue;
        }
        const a = t.g.rotation.y + Math.atan2(t.dx, t.dz),
          R = 4.5 + (t.len - 4.5) * Math.cos(t.elev || 0),
          from = ve(
            t.x + Math.sin(a) * R,
            t.my + (t.len - 4.5) * Math.sin(t.elev || 0),
            t.z + Math.cos(a) * R,
          );
        hs.play("gun", 0.6, 0.18) || hs.tone(110, 38, 0.22, 0.35);
        this.add(this.bolts, new oi(0.7, 0.7, 8), new Ce(5, 2.4, 0.7), from, {
          dmg: locked && aim.mother ? 2 : 1,
          foe: locked
            ? aim
            : { m: { position: ve(t.x + Math.sin(a) * 450, t.my + 45, t.z + Math.cos(a) * 450) } },
        });
        this.add(this.fx, new Xt(1, 8, 6), new Ce(4, 2, 0.6), from, { life: 0.12, grow: 2.5 });
      }
    }
    for (const f of this.foes)
      if (f.mother) {
        const few = f.keep ? this.foes.filter((e) => !e.mother).length : 99;
        few < 3 && (f.bay = Math.min(f.bay, 1.5));
        if ((f.launches > 0 || few < 9) && this.t > 11 && (f.bay -= dt) < 0) {
          f.bay = few < 9 ? 4 : 11;
          f.launches--;
          this.foes.length < 26 && (this.launch(f), few < 3 && this.launch(f));
        }
        if (this.t > 11 && (f.gun -= dt) < 0) {
          f.gun = 3.2 + Math.random() * 1.6;
          const from = f.m.position.clone().add(ve(0, -15, 0));
          this.add(this.bolts, new Xt(2.6, 12, 10), new Ce(6, 0.5, 1.6), from, {
            hit: !0,
            w: 3,
            foe: { m: { position: FX.aim(from) } },
          });
          hs.tone(70, 30, 0.7, 0.6);
        }
      } else if (this.t > 6 && (f.gun -= dt) < 0) {
        f.gun = DOOM.state ? 0.45 + Math.random() * 0.8 : 1.6 + Math.random() * 2.2;
        hs.play("shot", 0.22, 0.3);
        this.add(this.bolts, new oi(0.5, 0.5, 6), new Ce(5, 0.5, 0.3), f.m.position, {
          hit: !0,
          foe: { m: { position: FX.aim(f.m.position) } },
        });
      }
    for (let k = this.bolts.length - 1; k >= 0; k--) {
      const b = this.bolts[k],
        d = b.foe.m.position.clone().sub(b.m.position),
        L = d.length(),
        s = 420 * dt;
      if (L <= s + 2 + (b.foe.rad || 0)) {
        this.drop(b);
        this.bolts.splice(k, 1);
        if (b.hit) {
          const p = b.foe.m.position;
          if (!DM.hit(p, b.w)) {
            b.w > 1 && this.boom(p);
            this.add(this.fx, new Xt(1, 16, 12), new Ce(4, 1.4, 0.3), p, { life: 0.55, grow: 7 });
            ((cr = Math.max(cr, 0.3)), hs.tone(140, 40, 0.35, 0.35));
            continue;
          }
          hs.tone(320, 90, 0.3, 0.2);
          continue;
        }
        const i = this.foes.indexOf(b.foe);
        i >= 0 &&
          (b.foe.hp -= b.dmg || 1) <= 0 &&
          (SHAT.blow(b.foe.m, b.foe.mother ? 16 : 11, b.foe.mother ? 3 : 2),
          this.boom(b.foe.m.position),
          b.foe.mother && this.wreck(b.foe.m.position.clone()),
          this.drop(b.foe),
          this.foes.splice(i, 1));
        continue;
      }
      d.normalize();
      b.m.position.addScaledVector(d, s);
      b.m.quaternion.setFromUnitVectors(ve(0, 0, 1), d);
    }
    for (let k = this.fx.length - 1; k >= 0; k--) {
      const e = this.fx[k];
      e.age += dt;
      const q = e.age / e.life;
      if (q >= 1) {
        this.drop(e);
        this.fx.splice(k, 1);
        continue;
      }
      e.grow && e.m.scale.setScalar(1 + e.grow * q);
      e.flat && (e.m.scale.y *= 0.3);
      e.shell && e.m.scale.set(75, 38, 185);
      e.v && e.m.position.addScaledVector(e.v, dt);
      e.m.material.opacity = (1 - q) * (e.shell ? 0.35 : 1);
    }
    if (this.on && !this.foes.length && (this.done += dt) > 2.5) {
      this.clear();
      Sn = null;
      ((Qn = 0),
        (tu = en(420, 900)),
        !dn &&
          cs({
            n: "Swarm destroyed",
            s: DM.hull < 99 ? "Holding in normal space while repairs are made" : "Shields held",
          }),
        (Ae("status").textContent = "Sublight cruise"));
    }
  },
};
war.load();
