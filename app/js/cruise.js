var TR = { k: 0, boost: 0, q: 1, qc: 0, qg: 1, sun: null, cam: null, lp: null, ll: null, lf: 45, amt: 1 };
var EMPTY = nn.get("emptySpace", !1),
  EMPTY_CHANCE = 0.1,
  SUNFAR = 15e4,
  SUNIN = 28,
  SUNOUT = 26,
  PW = new ft();
Jt.add(PW);
PW.add(pi);
var camBlend = (d) => {
  (TR.lp && (TR.cam = { t: 0, d, p: TR.lp.clone(), l: TR.ll.clone(), fov: TR.lf }), (Ma = 0));
};
var toward = (v, to, step) => (v < to ? Math.min(to, v + step) : Math.max(to, v - step));
var mixPose = (a, b, w) => {
  let ra = a.p.length(),
    rb = b.p.length(),
    da = a.p.clone().divideScalar(ra || 1),
    db = b.p.clone().divideScalar(rb || 1),
    dot = gi(da.dot(db), -1, 1),
    th = Math.acos(dot),
    d;
  if (th < 1e-3) d = db;
  else {
    let ax = da.clone().cross(db);
    ax.lengthSq() < 1e-6 && ax.set(0, 1, 0);
    d = da.clone().applyAxisAngle(ax.normalize(), th * w);
  }
  return { p: d.multiplyScalar(_e(ra, rb, w)), l: a.l.clone().lerp(b.l, w), fov: _e(a.fov, b.fov, w) };
};
var sunStart = (mode) => {
  let o = TR.sun,
    near = gt === "skim" || mode === "out";
  TR.sun = {
    mode,
    u: 0,
    h0: o ? o.h : mode === "in" ? SUNFAR : tc,
    phi0: o ? o.phi : mode === "in" ? 0.14 : Math.PI / 2,
    h: 0,
    phi: 0,
    pitch: mode === "out" && !o ? zt.rotation.x : 0,
    dip: mode === "out" ? (o ? o.dip : cv(fi).dip) : 0,
    amt0: o ? TR.amt : mode === "in" ? 0 : 1,
  };
  ((TR.sun.h = TR.sun.h0), (TR.sun.phi = TR.sun.phi0));
};
var sunProx = (h) => gi(Math.log(SUNFAR / Math.max(h, 420)) / Math.log(SUNFAR / 420), 0, 1);
var sunStep = (i) => {
  let S = TR.sun;
  S.mode !== "gone" && (S.u = Math.min(1, S.u + i / (S.mode === "in" ? SUNIN : SUNOUT)));
  let u = S.u,
    e = xa(u),
    to = S.mode === "in" ? 420 : SUNFAR;
  S.h = Math.exp(_e(Math.log(S.h0), Math.log(to), e));
  S.phi = S.mode === "in" ? _e(S.phi0, Math.PI / 2, xa((u - 0.3) / 0.7)) : _e(S.phi0, 2.97, xa(u / 0.7));
  TR.amt = S.mode === "in" ? _e(S.amt0, 1, xa((u - 0.8) / 0.2)) : _e(S.amt0, 0, xa(u / 0.2));
};
var sunPlace = (shrink) => {
  let S = TR.sun,
    D = 9e3 + S.h,
    k = Math.min(1, 22e3 / D) * shrink,
    d = D * Math.min(1, 22e3 / D),
    c = ve(0, -Math.sin(S.phi) * d, -Math.cos(S.phi) * d);
  (On.group.position.copy(c), On.group.scale.setScalar(Math.max(k, 1e-4)), On.centre.value.copy(c));
  On.flames.rotation.x = Math.PI / 2 - S.phi;
  let near = gi((1500 - S.h) / 1e3, 0, 1);
  On.flames.visible = near > 0;
  On.flames.children.forEach((f) => (f.material.opacity *= near));
  eu.position
    .copy(c)
    .normalize()
    .multiplyScalar(500)
    .add(ve(80, 0, 60));
};
var sunReset = () => {
  ((On.group.position.x = On.group.position.z = 0),
    On.group.scale.setScalar(1),
    (On.centre.value.x = On.centre.value.z = 0),
    (On.flames.rotation.x = 0),
    eu.position.set(80, -500, 60));
};
