var PILOT = {
  el: null,
  keys: {},
  shuttle: !1,
  orbit: !1,
  o: 0,
  home: null,
  view: 0,
  roll: 0,
  more: !1,
  hidden: !1,
  cool: 0,
  cq: null,
  grid: null,
  bump: 0,
  get mode() {
    return this.shuttle || this.orbit || this.o > 0;
  },
  build() {
    const e = (this.el = document.createElement("div")),
      st = document.createElement("style");
    e.id = "pilot";
    st.textContent =
      "#pilot{position:fixed;left:0;right:0;bottom:calc(5vh + 64px);z-index:3;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;user-select:none;-webkit-user-select:none}#pilot [hidden]{display:none!important}#pilot button{pointer-events:auto;touch-action:none;min-width:40px;min-height:36px;padding:4px 8px;font-size:12px;-webkit-touch-callout:none}#pilot span{text-shadow:0 1px 6px #000;font-size:12px;text-align:center;padding:0 12px}#pilot .pads{align-self:stretch;display:flex;justify-content:space-between;align-items:flex-end;padding:0 10px}#pilot .dpad{display:grid;grid-template-columns:repeat(3,42px);gap:4px}#pilot .dpad button{min-width:0;padding:0}#pilot .gun{margin-left:auto;display:grid;grid-template-columns:repeat(2,58px);gap:4px}#pilot .gun button{min-width:0}#pilot .fire{grid-column:span 2;min-height:48px;background:rgba(150,30,20,.6)}#pilot .row{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;padding:0 8px}.fx-hud{position:fixed;z-index:4;pointer-events:none;font:11px ui-monospace,monospace;letter-spacing:1px;color:#dcebff;text-shadow:0 1px 4px #000}";
    document.head.appendChild(st);
    const h = (k, t, c) =>
        '<button data-k="' + k + '"' + (c ? ' class="' + c + '"' : "") + ">" + t + "</button>",
      m = (k, t) => '<button data-m="' + k + '">' + t + "</button>";
    e.innerHTML =
      '<span></span><div class="pads fly"><div class="dpad">' +
      h("q", "⟲") +
      h("arrowup", "▲") +
      h("e", "⟳") +
      h("arrowleft", "◀") +
      h("x", "■") +
      h("arrowright", "▶") +
      "<i></i>" +
      h("arrowdown", "▼") +
      '<i></i></div><div class="gun">' +
      h(" ", "FIRE", "fire") +
      h("w", "Faster") +
      h("s", "Slower") +
      '</div></div><div class="row extra">' +
      m("cam", "View: 3rd person") +
      m("orbit", "Enter orbit") +
      h("z", "Bank left") +
      h("c", "Bank right") +
      h("t", "Destiny up") +
      h("g", "Destiny down") +
      m("shuttle", "Fly shuttle") +
      m("off", "Close") +
      '</div><div class="row">' +
      m("more", "More") +
      m("hide", "Hide controls") +
      "</div>";
    document.body.appendChild(e);
    e.addEventListener("click", (v) => {
      const a = v.target.dataset.m;
      a && this.act(a);
    });
    e.querySelectorAll("[data-k]").forEach((b) => {
      const k = b.dataset.k,
        up = () => (this.keys[k] = !1);
      b.onpointerdown = (v) => {
        (v.preventDefault(), (this.keys[k] = !0));
      };
      for (const n of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(n, up);
      b.oncontextmenu = (v) => v.preventDefault();
    });
    const key = (d) => (v) => {
      const k = v.key.toLowerCase();
      this.shuttle &&
        /^(arrow(up|down|left|right)|[wsqex ])$/.test(k) &&
        ((this.keys[k] = d), v.preventDefault(), v.stopImmediatePropagation());
    };
    (addEventListener("keydown", key(!0), !0),
      addEventListener("keyup", key(!1), !0),
      addEventListener("blur", () => (this.keys = {})));
  },
  ready() {
    return _t === "cruise" && gt === "cruise" && !DOOM.state;
  },
  say(t) {
    ((this.el.querySelector("span").textContent = t), (this.said = 4));
  },
  labels() {
    const q = (a) => this.el.querySelector('[data-m="' + a + '"]'),
      s = this.shuttle,
      hid = s && this.hidden;
    ((this.el.querySelector(".dpad").hidden = hid),
      (this.el.querySelector('[data-k="w"]').hidden = hid),
      (this.el.querySelector('[data-k="s"]').hidden = hid),
      (this.el.querySelector(".fly").hidden = !s),
      (this.el.querySelector(".extra").hidden = s && (!this.more || hid)),
      (q("more").hidden = !s || hid),
      (q("hide").hidden = !s),
      (q("more").textContent = this.more ? "Less" : "More"),
      (q("hide").textContent = this.hidden ? "Show controls" : "Hide controls"),
      (q("orbit").textContent = this.orbit ? "Leave orbit" : "Enter orbit"),
      (q("shuttle").textContent = s ? "Release shuttle" : "Fly shuttle"),
      (q("cam").textContent = "View: " + ["3rd person", "1st person", "tour camera"][this.view]));
  },
  open() {
    (this.el || this.build(), (this.el.hidden = !1), this.say(""), this.labels());
  },
  act(a) {
    if (a === "off") return (this.shuttle && this.release(), (this.keys = {}), (this.el.hidden = !0));
    if (a === "more") return ((this.more = !this.more), this.labels());
    if (a === "hide") return ((this.hidden = !this.hidden), (this.keys = {}), this.labels());
    if (a === "cam")
      return (
        (this.view = dn ? this.view : (this.view + 1) % 3),
        dn && Wf(),
        (this.cq = null),
        this.labels()
      );
    if (a === "shuttle" && this.shuttle) return (this.release(), this.labels());
    if (a === "orbit" && this.orbit) return ((this.orbit = !1), this.say("Leaving orbit"), this.labels());
    if (!this.ready())
      return this.say("Available in sublight cruise. Try again after this jump or recharge.");
    if (a === "orbit") {
      if (EMPTY) return this.say("Empty space: nothing to orbit.");
      if (!this.home) {
        this.home = pi.position.clone();
        let r = 0;
        Zt.group &&
          Zt.group.traverse((o) => {
            const g = o.geometry && o.geometry.parameters;
            g && g.radius && (r = Math.max(r, g.radius * o.scale.x));
          });
        this.r = r ? r * Zt.group.scale.x : 2600;
      }
      ((this.orbit = !0), this.say("Moving into orbit. Tour and free camera still work."));
    } else {
      ((this.shuttle = !0),
        (this.view = 0),
        (this.keys = {}),
        (this.more = !1),
        (this.cq = null),
        dn && Wf(),
        RIG.updateMatrixWorld(!0),
        (this.p = mi.shuttle.k > 0.5 ? ve(0, 90, -40) : Bi.getWorldPosition(ve(0, 0, 0))),
        (this.yaw = this.pitch = this.roll = 0),
        (this.v = 30),
        (this.target = It.target.clone()),
        this.buildHull());
      let r = 0;
      Bi.traverse((o) => {
        o.geometry &&
          (o.geometry.boundingSphere || o.geometry.computeBoundingSphere(),
          (r = Math.max(r, o.geometry.boundingSphere.radius * o.scale.x)));
      });
      ((this.d = Math.max(25, r * 0.85 * 4)),
        this.say("You have the shuttle. Arrows steer, Q and E roll, W and S speed, X stop, Space fire."));
    }
    this.labels();
  },
  release() {
    ((this.shuttle = !1), (this.keys = {}), It.target.copy(this.target), this.hud());
  },
  reset() {
    (this.shuttle && this.release(),
      (this.orbit = !1),
      (this.o = 0),
      (RIG.rotation.z = 0),
      (RIG.position.y = 0),
      this.unorbit(),
      this.labels());
  },
  unorbit() {
    this.home &&
      (pi.position.copy(this.home),
      (pi.rotation.x = 0),
      Zt.group && ((Zt.group.rotation.x = 0), Zt.group.position.copy(this.home)),
      (this.home = null));
  },
  /* solid height-field of Destiny's drawn hull, in the ship's own space */
  buildHull() {
    if (this.grid) return;
    zt.updateMatrixWorld(!0);
    const meshes = [];
    let n = 0;
    zt.traverse((o) => {
      o.isMesh &&
        o.geometry.index &&
        o.geometry.attributes.position.count > n &&
        (n = o.geometry.attributes.position.count);
    });
    zt.traverse((o) => {
      o.isMesh && o.geometry.index && o.geometry.attributes.position.count === n && meshes.push(o);
    });
    const g = (this.grid = new Map()),
      inv = zt.matrixWorld.clone().invert(),
      A = ve(0, 0, 0),
      B = ve(0, 0, 0),
      C = ve(0, 0, 0),
      q = ve(0, 0, 0),
      box = (this.box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]);
    for (const o of meshes) {
      const m = inv.clone().multiply(o.matrixWorld),
        P = o.geometry.attributes.position,
        I = o.geometry.index,
        end = I.count;
      for (let f = 0; f + 2 < end; f += 3) {
        (A.fromBufferAttribute(P, I.getX(f)).applyMatrix4(m),
          B.fromBufferAttribute(P, I.getX(f + 1)).applyMatrix4(m),
          C.fromBufferAttribute(P, I.getX(f + 2)).applyMatrix4(m));
        const s = Math.min(
          60,
          Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / 2)),
        );
        for (let i = 0; i <= s; i++)
          for (let j = 0; j <= s - i; j++) {
            const a = i / s,
              b = j / s,
              c = 1 - a - b;
            q.set(A.x * a + B.x * b + C.x * c, A.y * a + B.y * b + C.y * c, A.z * a + B.z * b + C.z * c);
            const key = Math.floor(q.x / 3) * 4096 + Math.floor(q.z / 3),
              v = g.get(key);
            v ? (q.y < v[0] && (v[0] = q.y), q.y > v[1] && (v[1] = q.y)) : g.set(key, [q.y, q.y]);
            for (let k = 0; k < 3; k++) {
              const w = q.getComponent(k);
              (w < box[k] && (box[k] = w), w > box[k + 3] && (box[k + 3] = w));
            }
          }
      }
    }
  },
  /* returns [bottom,top] of the hull the shuttle would be touching, or null */
  solid(q) {
    let lo = 1e9,
      hi = -1e9;
    const x = Math.floor(q.x / 3),
      z = Math.floor(q.z / 3);
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++) {
        const v = this.grid.get((x + i) * 4096 + z + j);
        v &&
          q.y > v[0] - 3 &&
          q.y < v[1] + 3 &&
          ((lo = Math.min(lo, v[0] - 3)), (hi = Math.max(hi, v[1] + 3)));
      }
    return hi > lo ? [lo, hi] : null;
  },
  move(f, dt) {
    zt.updateMatrixWorld(!0);
    const q = zt.worldToLocal(this.p.clone()),
      to = zt.worldToLocal(this.p.clone().addScaledVector(f, this.v * dt)),
      n = Math.max(1, Math.ceil(q.distanceTo(to) / 1.5)),
      step = to.sub(q).divideScalar(n),
      c = ve(0, 0, 0);
    let s = this.solid(q),
      hit = !1;
    if (s) {
      ((q.y = s[1] - q.y < q.y - s[0] ? s[1] + 0.05 : s[0] - 0.05), (hit = !0));
    }
    for (let i = 0; i < n; i++) {
      c.copy(q).add(step);
      s = this.solid(c);
      if (!s) {
        q.copy(c);
        continue;
      }
      hit = !0;
      if (s[1] - q.y < 2.5 && !this.solid(c.setY(s[1] + 0.05))) {
        q.copy(c);
        continue;
      }
      if (q.y - s[0] < 2.5 && !this.solid(c.setY(s[0] - 0.05))) {
        q.copy(c);
        continue;
      }
      c.copy(q).add(step).setY(q.y);
      if (!this.solid(c)) {
        q.copy(c);
        continue;
      }
      c.copy(q).setY(q.y + step.y);
      if (!this.solid(c)) {
        q.copy(c);
        this.v *= 0.9;
        continue;
      }
      this.v = 0;
      break;
    }
    (this.p.copy(zt.localToWorld(q)),
      (this.bump = Math.max(0, this.bump - dt)),
      hit && this.bump <= 0 && ((this.bump = 2.5), this.say("Hull contact")));
  },
  fire(f) {
    this.cool = 0.18;
    let best = null,
      score = 1e9;
    const w = ve(0, 0, 0);
    for (const t of war.foes) {
      w.copy(t.m.position);
      zt.localToWorld(w).sub(this.p);
      const L = w.length();
      if (L > 420) continue;
      const a = w.angleTo(f),
        lim = 0.14 + Math.atan((t.rad || 3) / L);
      a < lim && a / lim < score && ((score = a / lim), (best = t));
    }
    for (const side of [-2.6, 2.6]) {
      const from = zt.worldToLocal(ve(side, -0.6, -5).applyQuaternion(this.q).add(this.p));
      war.add(war.bolts, new oi(0.35, 0.35, 6), new Ce(0.8, 3.5, 6), from, {
        foe: best || { m: { position: zt.worldToLocal(this.p.clone().addScaledVector(f, 500)) } },
        dmg: 1,
      });
    }
    hs.play("gun", 0.35, 0.15) || hs.tone(700, 220, 0.09, 0.2);
  },
  step(dt) {
    const k = this.keys,
      on = (a, b) => (k[a] ? 1 : 0) - (k[b] ? 1 : 0);
    if (this.said > 0 && (this.said -= dt) <= 0) this.el.querySelector("span").textContent = "";
    if (!this.ready()) {
      (this.mode || RIG.rotation.z || RIG.position.y) &&
        (this.reset(), this.say("Controls released for the jump or recharge."));
      return;
    }
    RIG.rotation.z += (on("z", "c") * 0.35 - RIG.rotation.z) * Math.min(1, dt * 1.5);
    RIG.position.y = Math.max(-200, Math.min(200, RIG.position.y + on("t", "g") * dt * 60));
    if (this.home) {
      this.o = Math.max(0, Math.min(1, this.o + (this.orbit ? dt : -dt) / 6));
      if (!this.orbit && this.o === 0) this.unorbit();
      else {
        const u = this.o * this.o * (3 - 2 * this.o),
          g = Zt.group || pi;
        ((PW.visible = !0),
          PW.scale.setScalar(1),
          PW.position.set(0, 0, 0),
          pi.position.copy(this.home).lerp(ve(0, -this.r - 700, 0), u),
          g.position.copy(pi.position),
          (g.rotation.x += u * dt * 0.02),
          !this.shuttle && u > 0.5 && (pt.position.y = Math.max(pt.position.y, -600)));
      }
    }
    if (this.shuttle) {
      this.v = k.x ? 0 : Math.max(-40, Math.min(160, this.v + on("w", "s") * dt * 70));
      ((this.yaw += on("arrowleft", "arrowright") * dt * 1.2),
        (this.pitch += on("arrowup", "arrowdown") * dt * 0.9),
        (this.roll += on("q", "e") * dt * 1.5));
      this.pitch = Math.max(-1.4, Math.min(1.4, this.pitch));
      const c = Math.cos(this.pitch),
        f = ve(-Math.sin(this.yaw) * c, Math.sin(this.pitch), -Math.cos(this.yaw) * c);
      const E = Bi.rotation.constructor,
        Q = Bi.quaternion.constructor;
      this.q = (this.q || new Q()).setFromEuler(new E(this.pitch, this.yaw, this.roll, "YXZ"));
      (RIG.updateMatrixWorld(!0),
        this.move(f, dt),
        this.p.length() > 3e3 && this.p.setLength(3e3),
        (this.f = f));
      ((Bi.visible = !0),
        Bi.position.copy(this.p),
        RIG.worldToLocal(Bi.position),
        Bi.quaternion.copy(RIG.quaternion).invert().multiply(this.q));
      ((this.cool -= dt), k[" "] && this.cool <= 0 && this.fire(f));
      if (dn) It.target.copy(this.p);
      else if (this.view === 1) {
        ((Bi.visible = !1),
          pt.position.copy(this.p).addScaledVector(f, this.d * 0.3),
          pt.quaternion.copy(this.q),
          (pt.fov = 70));
      } else if (this.view === 0) {
        const d = this.d,
          aim = new Q().setFromEuler(new E(this.pitch, this.yaw, 0, "YXZ"));
        this.cq ? this.cq.slerp(aim, 1 - Math.exp(-dt * 3)) : (this.cq = aim);
        const back = ve(0, 0, 1).applyQuaternion(this.cq);
        (pt.position.copy(this.p).addScaledVector(back, d),
          (pt.position.y += d * 0.3),
          pt.lookAt(this.p.x, this.p.y - d * 0.1, this.p.z),
          (pt.fov = 50));
      }
    }
  },
  /* crosshair, speed, distance, arrow home, swarm count and mother ship health */
  hud() {
    let H = this.H;
    if (!H) {
      if (!this.el) (this.build(), (this.el.hidden = !0));
      const mk = (css, html) => {
        const d = document.createElement("div");
        d.className = "fx-hud";
        d.style.cssText = css;
        d.innerHTML = html || "";
        d.style.display = "none";
        document.body.appendChild(d);
        return d;
      };
      H = this.H = {
        cross: mk(
          "width:30px;height:30px;margin:-15px 0 0 -15px;border:1.5px solid #7fe0ff;border-radius:50%",
          '<i style="position:absolute;left:12px;top:12px;width:3px;height:3px;background:#7fe0ff"></i>',
        ),
        info: mk(
          "left:50%;transform:translateX(-50%);top:calc(230px + env(safe-area-inset-top,0px));white-space:nowrap",
        ),
        arrow: mk(
          "width:34px;height:34px;margin:-17px 0 0 -17px;font-size:30px;line-height:34px;text-align:center;color:#ffd27a",
          "➤",
        ),
        war: mk(
          "right:14px;top:calc(146px + env(safe-area-inset-top,0px));width:min(150px,36vw);background:rgba(3,8,18,.6);border:1px solid rgba(255,80,60,.55);border-radius:8px;padding:6px 10px",
          '<div></div><div style="margin-top:4px">MOTHER SHIP <b></b><div style="height:6px;background:#2a1a1e;border-radius:3px;overflow:hidden"><i style="display:block;height:100%;background:#ff4d3d"></i></div></div>',
        ),
      };
    }
    const show = (e, v) => (e.style.display = v ? "block" : "none");
    show(H.war, war.on && _t === "cruise");
    if (war.on) {
      const M = war.foes.find((t) => t.mother),
        box = H.war.children[1];
      H.war.children[0].textContent = "SWARM LEFT: " + war.foes.filter((t) => !t.mother).length;
      box.style.display = M ? "block" : "none";
      if (M) {
        const v = Math.max(0, Math.ceil((M.hp / 110) * 100));
        ((box.querySelector("b").textContent = v + "%"), (box.querySelector("i").style.width = v + "%"));
      }
    }
    const fly = this.shuttle && !dn;
    (show(H.info, fly), show(H.cross, fly && this.view < 2), show(H.arrow, !1));
    if (!fly || !this.box || !this.f) return;
    pt.updateMatrixWorld(!0);
    const b = this.box,
      home = zt.localToWorld(ve((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2)),
      W = innerWidth,
      Hh = innerHeight;
    ((H.info.style.top = W >= 700 ? "82px" : "calc(230px + env(safe-area-inset-top,0px))"),
      (H.info.textContent =
        "SPEED " + Math.round(this.v) + " m/s  ·  DESTINY " + Math.round(home.distanceTo(this.p)) + " m"));
    const a = this.p.clone().addScaledVector(this.f, 150).project(pt);
    ((H.cross.style.left = ((a.x + 1) / 2) * W + "px"), (H.cross.style.top = ((1 - a.y) / 2) * Hh + "px"));
    const c = home.clone().applyMatrix4(pt.matrixWorldInverse),
      n = home.project(pt);
    if (c.z > 0 || Math.abs(n.x) > 0.95 || Math.abs(n.y) > 0.9) {
      let x = c.x,
        y = c.y;
      Math.hypot(x, y) < 0.001 && (y = -1);
      const ang = Math.atan2(y, x),
        s = Math.min(
          (W / 2 - 28) / Math.max(0.001, Math.abs(Math.cos(ang))),
          (Hh * 0.22) / Math.max(0.001, Math.abs(Math.sin(ang))),
        );
      (show(H.arrow, !0),
        (H.arrow.style.left = W / 2 + Math.cos(ang) * s + "px"),
        (H.arrow.style.top = Hh / 2 - Math.sin(ang) * s + "px"),
        (H.arrow.style.transform = "rotate(" + -ang + "rad)"));
    }
  },
};
Ae("bPilot").onclick = () => PILOT.open();
