var Nf = new Qi(),
  sn = 0,
  Uf = (i) => ve(Math.sin(i * 0.16) * 230, 62 + Math.sin(i * 0.23) * 28, 40 + Math.cos(i * 0.16) * 290);
function Zf(i) {
  ((cc += i),
    cc > 4 && document.body.classList.add("idle"),
    hv(i),
    lr && (i = 0),
    (sn += i),
    (Lt.time.value = sn),
    (Qn += i),
    !lr &&
      !AB() &&
      Kh() !== gt &&
      _t === "cruise" &&
      !(TR.sun && TR.sun.mode !== "gone") &&
      (Kh() === "skim" && gt !== "skim" ? !war.on && !war.ms && !DOOM.state && starJump("real") : lc(Kh())),
    TR.sun && TR.sun.mode === "out" && (Qn = 0),
    _t === "cruise"
      ? gt === "cruise" &&
        Qn > tu &&
        !war.on &&
        !PILOT.mode &&
        !AB() &&
        !war.need() &&
        ((_t = "charge"), (Qn = 0), hs.charge(), (Ae("status").textContent = "FTL drive charging"))
      : _t === "charge"
        ? Qn > 3.2 && Vf()
        : Qn > 33 && iu(),
    (TR.k = toward(TR.k, _t === "ftl" ? 1 : 0, i * (_t === "ftl" ? 0.38 : 0.22))),
    (Lt.ftl.value = xa(TR.k)),
    (TR.boost = _t === "charge" ? Math.min(1, Qn / 3.2) : toward(TR.boost, 0, i * 0.5)));
  let e = Lt.ftl.value,
    t = TR.boost;
  (TR.sun &&
    (sunStep(i),
    TR.sun.mode !== "gone" &&
      TR.sun.u >= 1 &&
      (TR.sun.mode === "in"
        ? ((TR.sun = null),
          (TR.amt = 1),
          sunReset(),
          (fi = 0),
          (ls = -1),
          as && as.env === "skim" && (as.until = Math.max(as.until, Date.now() + Zh * 1e3)))
        : ((TR.sun.mode = "gone"),
          camBlend(7),
          gt === "cruise" && ((tu = 7), (Qn = 0), (Ae("status").textContent = "Sublight cruise"))))),
    TR.sun && TR.sun.mode === "gone" && e > 0.99 && ((TR.sun = null), sunReset()));
  ((Lt.engine.value = gt === "coast" ? 0.12 : 1 + t * 1.6 + e * 0.5),
    (os.flow.value += i * 3.5 * e),
    (ba.visible = e > 0 || t > 0),
    ba.children.forEach((u) => (u.material.uniforms.ftl.value = Math.max(t * t * 0.6, e))),
    Gf.forEach(
      (u, p) =>
        (u.material.opacity =
          gt === "coast" ? 0.04 : 0.34 + t * 0.5 + e * 0.2 + Math.sin(sn * 11 + p) * 0.04),
    ),
    (zt.position.y = Math.sin(sn * 0.35) * 2.5),
    (zt.rotation.z = Math.sin(sn * 0.21) * 0.025),
    (zt.rotation.x = Math.sin(sn * 0.17) * 0.008));
  let n = e < 0.98,
    s = gt === "skim" && !(TR.sun && TR.sun.mode === "in"),
    r = gt === "coast",
    a = gt === "cruise";
  let SU = TR.sun,
    P = SU ? sunProx(SU.h) : gt === "skim" ? 1 : 0;
  ((TR.q = toward(
    TR.q,
    _t !== "ftl" && a && !(SU && SU.mode !== "gone") ? 1 : 0,
    i * (_t === "ftl" ? 0.45 : 0.085),
  )),
    (TR.qc = toward(TR.qc, r ? 1 : 0, i * 0.15)),
    (TR.qg = toward(TR.qg, a ? 1 : 0, i * 0.15)));
  {
    let q = xa(TR.q),
      k = 0.02 + 0.98 * q;
    (PW.scale.setScalar(k),
      PW.position.copy(pi.position).multiplyScalar(1 - k),
      (PW.position.z += (_t === "ftl" ? 9e3 : -18e3) * (1 - q) * (1 - q)),
      (PW.visible = q > 0.005 && !EMPTY),
      (uc.children[0].material.opacity = 0.8 * q),
      (uc.children[1].material.opacity = q));
  }
  if (
    ((un.visible = (n && (Kn.across >= 0.5 || NAV.met())) || mi.seed.k > 0.02),
    (Bi.visible = ar.visible = n || mi.shuttle.k > 0.6),
    (pi.visible = Zt.key === "original"),
    (uc.visible = TR.q > 0.005),
    lv(i),
    war.tick(i),
    BORG.tick(i),
    ROCK.tick(i),
    WELL.tick(i),
    (pi.rotation.y = sn * 0.006),
    (pi.position.z += i * 9),
    Zt.group && ((Zt.group.visible = !0), Zt.group.position.copy(pi.position), Ta.spin(Zt.group, i)),
    (va.rotation.y += i * 0.0015),
    va.children.forEach((u) => (u.material.opacity = (1 - e * 0.8) * _e(_e(1, 0.3, TR.qc), 0.25, P * P))),
    (os.voidk.value = TR.qc),
    (os.heat.value = P * P * P * (1 - e)),
    SU &&
      ((On.group.visible = e < 0.99),
      (On.plasma.visible = !1),
      (On.shield.visible = TR.amt > 0.01),
      (On.shield.material.uniforms.amt.value = TR.amt),
      (tc = SU.h),
      (zt.position.y *= 1 - 0.8 * P * P),
      (zt.rotation.z *= 1 - 0.7 * P * P),
      (zt.rotation.x = zt.rotation.x * (1 - P * P) + SU.pitch * (1 - xa(SU.u * 4))),
      or.set(SU.dip * (1 - xa(SU.u * 3))),
      or.charge(SU.mode === "in" ? 0 : 1 - xa(SU.u * 2)),
      On.update(i, sn, Math.min(SU.h, 2e3), or.track(), 0),
      sunPlace(1 - e)),
    s && !SU)
  ) {
    (sunReset(),
      (On.group.visible = On.plasma.visible = On.flames.visible = On.shield.visible = !0),
      (On.shield.material.uniforms.amt.value = 1),
      (TR.amt = 1),
      (fi += i),
      fi >= Zh && ((fi -= Zh), (ls = -1)));
    let u = cv(fi);
    ((tc = u.alt),
      (zt.rotation.x = u.pitch),
      (zt.rotation.z *= 0.3),
      (zt.position.y *= 0.2),
      or.set(u.dip),
      or.charge(xa((fi - 18) / 30)),
      On.update(i, sn, tc, or.track(), xa((u.dip - 0.8) * 5)));
    let p = 0;
    for (; p < ya.length - 1 && fi >= ya[p + 1].from;) p++;
    p !== ls && ((ls = p), (pr = p), !dn && !Sn && _t !== "ftl" && (camBlend(3.5), jn(p, !1), (Ma = 0)));
    let g =
      fi < 18
        ? "Diving into the star"
        : fi < 52
          ? "Scoops down \xB7 power " + Math.round(war.fuel() * 100) + "%"
          : "Climbing out";
    Ae("status").textContent !== g && (Ae("status").textContent = g);
  }
  (SU || s || (On.group.visible = On.plasma.visible = On.flames.visible = On.shield.visible = !1),
    (eu.intensity = 4.5 * P * P * (1 - e)),
    (ki.intensity = _e(_e(4.2, 1.7, TR.qc), 1.6, P * P)),
    (Qh.intensity = _e(_e(1.5, 2.2, TR.qc), 0.4, P * P)),
    (fc.visible = P < 0.99),
    sv(i),
    (fc.material.opacity *= 1 - P * P * P),
    hs.update(e + t * 0.5));
  let o = () => (_t === "ftl" ? [$h, wa] : gt === "skim" ? [ya, pr] : [oc, zi]),
    [l, c] = o();
  ((ic += i),
    SU && SU.mode !== "gone" && (ic = 0),
    Sn
      ? ((Sn.t += i), Sn.t > 16 && ((Sn = null), jn(c, _t === "ftl")))
      : !dn &&
        gt !== "skim" &&
        ic > l[c].d &&
        (jn(c + 1, _t === "ftl"), gt === "coast" && _t !== "ftl" && zi % 3 === 0 && (cs(Jh), (zi = -1))),
    ([l, c] = o()));
  let h = c < 0 ? Jh : l[c];
  if (dn) {
    let u = Math.cos(It.pitch);
    (pt.position
      .set(Math.sin(It.yaw) * u, Math.sin(It.pitch), Math.cos(It.yaw) * u)
      .multiplyScalar(It.dist)
      .add(It.target),
      gt === "skim" && (pt.position.y = Math.max(pt.position.y, 6 - tc)),
      pt.lookAt(It.target),
      (pt.fov = 46));
  } else {
    let u = Sn ? ov() : h.f(gi(ic / h.d, 0, 1));
    if (!Sn && SU && SU.mode === "in") {
      let w = xa(SU.u);
      u = mixPose(
        { p: ve(_e(-110, 60, w), _e(120, 85, w), _e(540, 470, w)), l: ve(0, -30, -150), fov: 52 },
        ya[0].f(0),
        xa((SU.u - 0.6) / 0.4),
      );
    } else
      !Sn &&
        SU &&
        SU.mode === "out" &&
        (u = {
          p: ve(_e(190, 90, xa(SU.u)), _e(95, 70, SU.u), _e(-430, -520, xa(SU.u))),
          l: ve(0, -25, 90),
          fov: 52,
        });
    if (TR.cam) {
      let c = TR.cam;
      c.t += i;
      ((u = mixPose(c, u, xa(c.t / c.d))), c.t >= c.d && (TR.cam = null));
    }
    ((TR.lp = u.p.clone()), (TR.ll = u.l.clone()), (TR.lf = u.fov));
    (pt.position.copy(u.p),
      (gt === "skim" || (SU && SU.mode !== "gone" && SU.h < 600)) &&
        (pt.position.y = Math.max(pt.position.y, 6 - tc)),
      pt.lookAt(u.l),
      (pt.fov = u.fov));
  }
  (PILOT.el && PILOT.step(i),
    pt.aspect < 1 &&
      (pt.fov = Math.min(
        95,
        (2 * Math.atan(Math.tan((pt.fov * Math.PI) / 360) / Math.pow(pt.aspect, 0.7)) * 180) / Math.PI,
      )),
    (pt.fov += t * t * 7));
  let d = cr * 2.5 + e * 0.35 + t * 0.8;
  ((cr = Math.max(0, cr - i * 1.4)),
    lr || pt.position.add(ve(en(-1, 1), en(-1, 1), en(-1, 1)).multiplyScalar(d * 0.45)),
    window.__deckCam && window.__deckCam(pt, zt, dn),
    pt.updateProjectionMatrix(),
    jh.position.copy(pt.position),
    va.position.copy(pt.position));
  {
    let { ahead: u, behind: p, far: g } = Xh,
      x = bn.getPixelRatio(),
      m = (w, T, A, S, _) => {
        ((S *= 1 - e),
          (w.visible = S > 0.002),
          w.position.copy(pt.position).add(T),
          w.scale.setScalar(A),
          (w.material.uniforms.op.value = S),
          (w.material.uniforms.size.value = _ * x));
      },
      f = gt === "coast",
      M = as?.env === "coast" ? 0.5 : Kn.coast;
    (m(u, ve(-2500, 1800, -2e4), _e(1600, 8500, M * M), TR.qc * _e(0.38, 0.2, M), _e(1.1, 1.7, M)),
      u.rotation.set(0.95, 0.3, sn * 0.002),
      m(p, ve(5e3, -2500, 19e3), _e(8500, 1600, Math.sqrt(M)), TR.qc * _e(0.2, 0.38, M), _e(1.7, 1.1, M)),
      p.rotation.set(-1.1, -0.4, -sn * 0.002),
      m(g, ve(15e3, 7e3, -14e3), 1500, 0.55 * TR.qg, 1.3),
      g.rotation.set(1.2, 0.5, sn * 0.003));
  }
  ((Oi = Math.max(0, Oi - i * 1.6)),
    (Ma = Math.max(0, Ma - i * 1.8)),
    (Ae("flash").style.opacity = Oi * Oi),
    (Ae("fade").style.opacity = Ma),
    (Ff.strength = _e(0.45, 0.28, P) + Oi * 1.6 + t * 0.5 + e * 0.1),
    PILOT.hud(),
    RD.tick(i),
    BH.tick(i),
    TD.tick(i),
    window.__skip || (lv(0), fr.render()),
    window.__deckPost && window.__deckPost(bn.domElement, _t));
}
function Jf(i) {
  (Nf.update(i), Zf(Math.min(Nf.getDelta(), 0.05)), requestAnimationFrame(Jf));
}
function endLoad() {
  const el = Ae("load"),
    go = () => {
      el.style.opacity = 0;
      el.style.pointerEvents = "none";
      setTimeout(() => el.remove(), 1700);
    };
  if (window.__manual) return el.remove();
  const a = Ae("logo").getAnimations?.()[0];
  (a ? a.finished : new Promise((r) => setTimeout(r, 3700))).then(() => setTimeout(go, 1200));
}
av()
  .then(() => {
    (endLoad(),
      ac(),
      (Kn = ec()),
      lc(Kh(), !0),
      (window.__t = {
        step: Zf,
        mi,
        BAYS,
        NAV,
        CHART,
        DM,
        war,
        TR,
        state: () => ({
          gt,
          _t,
          k: TR.k,
          q: TR.q,
          sun: TR.sun && { ...TR.sun },
          fi,
          cam: pt.position.toArray().map(Math.round),
        }),
        at: (i) => {
          ((fi = i), (ls = -1));
        },
        view: (i, e, t, n, s, r) => {
          ((dn = !0), Object.assign(It, { yaw: i, pitch: e, dist: t, target: ve(n, s, r) }));
        },
        jump: nu,
        goShot: jn,
        enterFtl: Vf,
        exitFtl: iu,
        preview: Ia,
        toggleDock: Ea,
        setEnv: lc,
        world: (i) => {
          ((nc = [i]), ac());
        },
      }),
      window.__manual || Jf());
  })
  .catch((i) => {
    ((Ae("load").textContent = "Could not start: " + i.message), console.error(i));
  });
