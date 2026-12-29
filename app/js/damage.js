var DOOM = {
  state: 0,
  t: 0,
  parts: [],
  bits: [],
  saved: [],
  next: 0,
  side: [],
  start() {
    if (this.state) return this.restore();
    if (_t !== "cruise") {
      Ae("status").textContent = "Wait until Destiny drops out of FTL";
      return;
    }
    gt !== "cruise" && Ia("cruise");
    if (TR.sun) return void (Ae("status").textContent = "Too close to the star, try again shortly");
    war.ms = null;
    war.start();
    if (!war.on) return;
    this.state = 1;
    this.t = 0;
    this.next = 0;
    DM.shield === null && DM.init();
    DM.shield = 100;
    DM.hull = 100;
    for (const f of war.foes) f.hp = 1e9;
    Ae("bDoom").textContent = "Restore Destiny";
    Ma = 1;
    cs({ n: "Overwhelming attack", s: "Destiny cannot hold them off" });
  },
  cam() {
    const a = 2.5 + this.t * 0.045,
      R = this.state === 2 ? 560 : 430;
    return {
      p: ve(Math.sin(a) * R, this.state === 2 ? 230 : 180, 20 + Math.cos(a) * R),
      l: ve(0, 0, 20),
      fov: 46,
    };
  },
  spr(col, pos, from, to, life, delay) {
    const m = rc(new Ce(...col), from, from, 1);
    m.position.copy(pos);
    m.visible = !delay;
    zt.add(m);
    this.bits.push({ m, age: -(delay || 0), life, from, to });
  },
  blast(p, size) {
    this.spr([5, 2.4, 0.7], p, size * 0.3, size, 1.1);
    this.spr([2, 0.5, 0.12], p, size * 0.4, size * 1.6, 2.2);
    war.boom(p);
  },
  tick(dt) {
    if (!this.state) {
      if (DM.shield !== null && DM.hull <= 0) {
        Ae("bDoom").textContent = "Restore Destiny";
        this.explode();
      }
      return;
    }
    this.t += dt;
    Qn = 0;
    const t = this.t;
    if (!dn) {
      (!Sn || Sn.which !== "doom") && (Sn = { which: "doom", t: 0 });
      Sn.t = Math.min(Sn.t, 8);
    }
    if (this.state === 1) {
      DM.shield = Math.max(0, 100 - Math.max(0, t - 6) * 14);
      DM.hull = Math.max(0, 100 - Math.max(0, t - 12) * 7);
      DM.quiet = 0;
      const hurt = 1 - DM.hull / 100;
      if (hurt > 0.15 && (this.next -= dt) < 0) {
        this.next = 0.8 - hurt * 0.72;
        this.blast(DM.spot(), 14 + hurt * 38 * Math.random() + hurt * 10);
        cr = Math.max(cr, hurt * 0.8);
      }
      Ae("status").textContent = DM.shield > 0 ? "Shields failing" : "Hull breach";
      DM.hull <= 0 && this.explode();
    } else {
      this.hide();
      for (const q of this.parts) {
        q.o.position.addScaledVector(q.v, dt);
        q.o.rotateOnAxis(q.ax, q.w * dt);
      }
      if (t < 5 && (this.next -= dt) < 0) {
        this.next = 0.12;
        const q = this.parts[(Math.random() * this.parts.length) | 0];
        this.blast(q.o.position.clone(), 20 + Math.random() * 45);
      }
      if (t > 32) return this.restore();
    }
    for (let k = this.bits.length - 1; k >= 0; k--) {
      const e = this.bits[k];
      e.age += dt;
      if (e.age < 0) continue;
      e.m.visible = !0;
      const q = e.age / e.life;
      if (q >= 1) {
        zt.remove(e.m);
        e.m.material.dispose();
        this.bits.splice(k, 1);
        continue;
      }
      const s = e.from + (e.to - e.from) * (1 - Math.pow(1 - q, 3));
      e.ring ? e.m.scale.setScalar(s) : e.m.scale.set(s, s, 1);
      e.m.material.opacity = (1 - q) * (1 - q * 0.5);
    }
  },
  hide() {
    for (const [o] of this.saved) o.userData.gone && (o.visible = !1);
    if (mi.shuttle.k > 0.5) {
      Bi.visible = ar.visible = !1;
    }
    mi.seed.k > 0.5 && (un.visible = !1);
  },
  explode() {
    this.state = 2;
    this.t = 0;
    this.next = 0;
    Oi = 1;
    cr = 3;
    war.clear();
    Sn = { which: "doom", t: 0 };
    const fx = new Set(this.bits.map((e) => e.m)),
      ship = zt.children.filter((o) => !fx.has(o) && o !== ba && !o.userData.fx);
    let hull = null;
    for (const o of ship)
      o.isMesh &&
        (!hull || o.geometry.attributes.position.count > hull.geometry.attributes.position.count) &&
        (hull = o);
    this.saved = ship.map((o) => [o, o.position.clone(), o.quaternion.clone(), o.visible]);
    const rnd = () => ve(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5),
      throwIt = (o, c, speed) =>
        this.parts.push({
          o,
          v: c
            .clone()
            .sub(ve(0, 0, 20))
            .normalize()
            .multiplyScalar(speed)
            .add(rnd().multiplyScalar(18)),
          ax: rnd().normalize(),
          w: 0.15 + Math.random() * 0.6,
        });
    /* break the hull into real chunks of its own geometry */
    hull.updateMatrix();
    const g = hull.geometry,
      pos = g.attributes.position,
      ix = g.index.array,
      p = ve(0, 0, 0),
      seeds = [];
    const at = (k) => p.fromBufferAttribute(pos, k).applyMatrix4(hull.matrix);
    for (let k = 0; k < 70; k++) seeds.push(at(ix[(Math.random() * ix.length) | 0]).clone());
    const lists = seeds.map(() => []);
    for (let f = 0; f < ix.length; f += 3) {
      at(ix[f]);
      let best = 0,
        d = 1e18;
      for (let k = 0; k < seeds.length; k++) {
        const e = p.distanceToSquared(seeds[k]);
        e < d && ((d = e), (best = k));
      }
      lists[best].push(ix[f], ix[f + 1], ix[f + 2]);
    }
    this.side = [hull.material, hull.material.side];
    hull.material.side = qt;
    hull.material.needsUpdate = !0;
    lists.forEach((l, k) => {
      if (!l.length) return;
      const geo = new g.constructor();
      for (const n in g.attributes) geo.setAttribute(n, g.attributes[n]);
      geo.setIndex(l);
      const grp = new ft(),
        m = new $e(geo, hull.material);
      m.position.copy(hull.position).sub(seeds[k]);
      m.quaternion.copy(hull.quaternion);
      m.scale.copy(hull.scale);
      m.frustumCulled = !1;
      grp.position.copy(seeds[k]);
      grp.add(m);
      zt.add(grp);
      throwIt(grp, seeds[k], 9 + Math.random() * 26);
      this.parts[this.parts.length - 1].own = !0;
    });
    for (const o of ship) {
      const far = o !== hull && o.position.length() > 1 && o.visible;
      o.userData.gone = !far;
      far ? throwIt(o, o.position, 15 + Math.random() * 30) : (o.visible = !1);
    }
    this.hide();
    const c = ve(0, 5, 20);
    this.spr([8, 6, 4], c, 60, 900, 1.4);
    this.spr([6, 2.6, 0.7], c, 40, 520, 4);
    this.spr([2, 0.45, 0.1], c, 80, 700, 8, 0.3);
    for (let k = 0; k < 36; k++)
      this.spr(
        k % 3 ? [4, 1.6, 0.35] : [6, 3.5, 1.4],
        ve(en(-70, 70), en(-10, 25), en(-150, 170)),
        8,
        en(60, 170),
        en(1.5, 3.5),
        en(0, 3.5),
      );
    for (const [r, life, delay] of [
      [650, 3.5, 0],
      [420, 4, 0.5],
    ]) {
      const m = new $e(
        new Ws(1, 0.012, 8, 128),
        new ln({ color: new Ce(1.6, 2.4, 5), transparent: !0, blending: Nn, depthWrite: !1 }),
      );
      m.rotation.x = Math.PI / 2 + (delay ? 0.35 : 0);
      m.position.copy(c);
      zt.add(m);
      this.bits.push({ m, age: -delay, life, from: 20, to: r, ring: !0 });
    }
    const eg = new oi(1, 1, 1),
      em = new ln({ color: new Ce(4, 1.5, 0.3) });
    for (let k = 0; k < 320; k++) {
      const m = new $e(eg, em);
      m.position.set(en(-40, 40), en(-5, 20), en(-90, 130));
      m.scale.set(en(0.4, 1.6), en(0.4, 1.6), en(0.6, 3.5));
      zt.add(m);
      throwIt(m, m.position, 20 + Math.random() * 90);
      this.parts[this.parts.length - 1].ember = !0;
    }
    for (const [f, d, len] of [
      [140, 22, 3],
      [75, 18, 4.5],
      [320, 60, 1.2],
    ])
      hs.tone(f, d, len, 1);
    Ae("status").textContent = "Destiny destroyed";
    cs({ n: "Destiny lost", s: "Press Restore Destiny, or wait half a minute" });
  },
  restore() {
    const was = this.state;
    this.state = 0;
    for (const q of this.parts) (q.own || q.ember) && zt.remove(q.o);
    for (const [o, p, r, v] of this.saved) {
      o.position.copy(p);
      o.quaternion.copy(r);
      o.visible = v;
      delete o.userData.gone;
    }
    this.side.length && ((this.side[0].side = this.side[1]), (this.side[0].needsUpdate = !0));
    for (const e of this.bits) (zt.remove(e.m), e.m.material.dispose());
    this.parts = [];
    this.bits = [];
    this.saved = [];
    this.side = [];
    war.clear();
    DM.shield = 100;
    DM.hull = 100;
    DM.scars = [];
    nn.set("shield", 100);
    nn.set("hull", 100);
    Sn = null;
    Ma = 1;
    tu = en(420, 900);
    Qn = 0;
    Ae("bDoom").textContent = "Destroy Destiny";
    Ae("status").textContent = "Sublight cruise";
    was && cs({ n: "Destiny", s: "Restored and under way" });
  },
};
var DM = {
  shield: null,
  hull: 0,
  quiet: 99,
  scars: [],
  top: null,
  el: null,
  save: 0,
  init() {
    ((this.shield = nn.get("shield", 100)), (this.hull = nn.get("hull", 100)));
  },
  surface() {
    if (this.top) return this.top;
    let best = null;
    zt.updateMatrixWorld(!0);
    zt.traverse((o) => {
      let p = o.isMesh && o.geometry.attributes.position;
      p &&
        (!best ||
          (o.geometry.index || p).count > (best.geometry.index || best.geometry.attributes.position).count) &&
        (best = o);
    });
    if (!best) return null;
    let inv = zt.matrixWorld.clone().invert(),
      m = inv.multiply(best.matrixWorld),
      p = best.geometry.attributes.position,
      v = ve(0, 0, 0),
      g = new Map();
    let ix = best.geometry.index;
    for (let j = 0; j < (ix ? ix.count : p.count); j++) {
      v.fromBufferAttribute(p, ix ? ix.getX(j) : j).applyMatrix4(m);
      if (Math.abs(v.x) > 45 || v.z < -60 || v.z > 150) continue;
      let key = Math.round(v.x / 7) + "," + Math.round(v.z / 7),
        c = g.get(key);
      (!c || v.y > c.y) && g.set(key, v.clone());
    }
    return g.size ? (this.top = [...g.values()]) : null;
  },
  spot() {
    let t = this.surface();
    return t ? t[(Math.random() * t.length) | 0].clone() : ve(en(-22, 22), 12, en(-10, 140));
  },
  hit(p, w = 1) {
    this.shield >= 3 && FX.ripple(p);
    if (DOOM.state) return this.shield >= 3;
    this.quiet = 0;
    let up = this.shield >= 3;
    up
      ? ((this.shield = Math.max(0, this.shield - (DOOM.state ? 2.2 : 0.9) * w)), (this.hull -= 0.12 * w))
      : (this.hull -= 0.55 * w * (war.power || 1));
    this.hull = Math.max(window.PLAYING && !PLAYING() && war.fuel() >= 0.1 ? 15 : 0, this.hull);
    return up;
  },
  scar() {
    let p = this.spot();
    this.scars.push({ x: p.x, z: p.z, r: 14 + Math.random() * 14, life: 0 });
  },
  tick(dt) {
    this.shield === null && this.init();
    this.quiet += dt;
    DOOM.state || (this.shield = Math.min(100, this.shield + dt * (this.quiet > 4 ? 2 : 0.5)));
    !DOOM.state && this.quiet > 8 && (this.hull = Math.min(100, this.hull + dt * 0.22));
    let want = Math.min(20, Math.ceil((100 - this.hull) / 4));
    while (this.scars.length < want && this.surface()) this.scar();
    for (let k = this.scars.length - 1; k >= 0; k--) {
      let c = this.scars[k];
      c.life = k < this.scars.length - want ? c.life - dt * 0.25 : Math.min(1, c.life + dt * 2);
      c.life <= 0 && this.scars.splice(k, 1);
    }
    let u = HURT.spots.value;
    u.fill(0);
    this.scars
      .slice(-20)
      .forEach((c, k) => u.set([c.x, c.z, c.r, c.life * Math.min(1, (100 - this.hull) / 40)], k * 4));
    HURT.wear.value = (100 - this.hull) / 100;
    HURT.inv.value.copy(zt.matrixWorld).invert();
    !DOOM.state &&
      (this.save += dt) >= 2 &&
      ((this.save = 0), nn.set("shield", this.shield), nn.set("hull", this.hull));
    this.hud();
  },
  hud() {
    let e = this.el;
    if (!e) {
      e = this.el = document.createElement("div");
      e.id = "dmg";
      e.style.cssText =
        "position:fixed;top:calc(112px + env(safe-area-inset-top,0px));left:14px;z-index:5;pointer-events:none;width:min(230px,46vw);font:11px ui-monospace,monospace;letter-spacing:1px;color:#dcebff;background:rgba(3,8,18,.6);border:1px solid rgba(61,125,255,.5);border-radius:8px;padding:6px 10px;transition:opacity 1s";
      e.innerHTML =
        ["SHIELDS", "HULL"]
          .map(
            (n) =>
              '<div style="display:flex;align-items:center;gap:8px;margin:2px 0"><span style="width:56px">' +
              n +
              '</span><span style="flex:1;height:6px;background:#1a2438;border-radius:3px;overflow:hidden"><i style="display:block;height:100%"></i></span><b style="width:34px;text-align:right;font-weight:400"></b></div>',
          )
          .join("") + '<div style="text-align:center;opacity:.7"></div>';
      document.body.appendChild(e);
    }
    let bars = e.querySelectorAll("i"),
      nums = e.querySelectorAll("b");
    [this.shield, this.hull].forEach((v, k) => {
      ((bars[k].style.width = v + "%"),
        (bars[k].style.background = v < 35 ? "#ff3b30" : v < 65 ? "#ffb347" : k ? "#7ee08a" : "#4d9bff"),
        (nums[k].textContent = Math.floor(v) + "%"));
    });
    ((e.style.bottom = "auto"),
      (e.style.top =
        Math.ceil(
          Math.max(Ae("time").getBoundingClientRect().bottom, Ae("date").getBoundingClientRect().bottom) + 14,
        ) + "px"));
    let note = war.on
      ? war.wing.some((w) => w.w > 0.5)
        ? "Under fire \u00b7 shuttles engaging"
        : "Under fire"
      : this.hull < 100
        ? this.quiet > 8
          ? "Repairs under way"
          : "Damage control standing by"
        : this.shield < 100
          ? "Shields recharging"
          : "";
    (DOOM.state && (note = DOOM.state === 2 ? "Destiny lost" : "Hull failing"),
      (e.lastChild.textContent = note),
      (e.style.opacity = note ? 1 : 0));
  },
};
