/* random black holes. She holds her distance: the hole is kept a fixed, safe way off, so Destiny is never drawn in */
var BH = {
  s: nn.get("blackHole", null),
  g: null,
  loading: !1,
  prev: null,
  u: { time: { value: 0 }, op: { value: 1 } },
  FAR: 18e3,
  CHANCE: 0.1,
  get here() {
    return !!this.s;
  },
  roll(force) {
    const a = Math.random() * 6.283,
      y = -0.08 + Math.random() * 0.32,
      w = Math.sqrt(1 - y * y);
    this.s =
      force || Math.random() < this.CHANCE
        ? {
            d: [Math.cos(a) * w, y, Math.sin(a) * w],
            r: 3200 + Math.random() * 1600,
            tx: -0.3 + Math.random() * 0.6,
            tz: -0.4 + Math.random() * 0.8,
          }
        : null;
    nn.set("blackHole", this.s);
    this.s && shipLog("Black hole sighted. Holding a safe distance");
    return this.s;
  },
  tell() {
    EMPTY || dn || cs({ n: "Black hole", s: "Destiny is holding a safe distance" });
  },
  /* Dev button: put one straight ahead of the camera, or clear it */
  toggle() {
    if (this.s) {
      ((this.s = null), nn.set("blackHole", null));
      return;
    }
    const s = this.roll(!0),
      f = ve(0, 0, -1).applyQuaternion(pt.quaternion);
    f.y = Math.max(-0.1, Math.min(0.25, f.y + 0.06));
    f.normalize();
    s.d = [f.x, f.y, f.z];
    nn.set("blackHole", s);
    this.tell();
  },
  async load() {
    if (this.g || this.loading) return;
    this.loading = !0;
    const D = window.NEWFX.BH,
      buf = await new Response(
        new Blob([Uint8Array.from(atob(D.d), (c) => c.charCodeAt(0))])
          .stream()
          .pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
    const im = new Image();
    im.src = D.t;
    await im.decode();
    const tex = Object.assign(new Xn(im), { wrapS: 1e3, wrapT: 1e3, colorSpace: Nt });
    const pos = (o, n) => {
      const q = new Int16Array(buf, o, n * 3),
        P = new Float32Array(n * 3);
      for (let i = 0; i < P.length; i++) P[i] = q[i] * D.s;
      return new yt(P, 3);
    };
    const g = new ft(),
      tilt = new ft();
    g.add(tilt);
    this.layers = [];
    D.parts.forEach((e, k) => {
      const geo = new at();
      geo.setAttribute("position", pos(e.p, e.nv));
      geo.setIndex(new yt(new Uint16Array(buf.slice(e.i, e.i + e.ni * 2)), 1));
      let mat;
      if (e.k === 0) mat = new ln({ color: 0, side: qt, fog: !1 });
      else if (e.k === 1) mat = new ln({ color: new Ce(0.85, 0.68, 0.45) });
      else {
        const q = new Uint16Array(buf, e.u, e.nv * 2),
          uv = new Float32Array(e.nv * 2),
          [u0, v0, du, dv] = e.uv;
        for (let i = 0; i < q.length; i += 2)
          ((uv[i] = u0 + (q[i] / 65535) * du), (uv[i + 1] = v0 + (q[i + 1] / 65535) * dv));
        geo.setAttribute("uv", new yt(uv, 2));
        mat = new nt({
          transparent: !0,
          depthWrite: !1,
          blending: Nn,
          side: qt,
          uniforms: {
            map: { value: tex },
            time: this.u.time,
            op: this.u.op,
            speed: { value: 0.05 / (1 + k * 0.12) },
          },
          vertexShader:
            "varying vec2 q;varying vec3 o;void main(){q=uv;o=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader:
            "uniform sampler2D map;uniform float time,op,speed;varying vec2 q;varying vec3 o;void main(){float r=length(o.xz),flat_=1.-smoothstep(.02,.16,abs(o.y)/max(r,.01)),band=smoothstep(5.6,7.4,r)*(1.-smoothstep(17.,21.5,r));float t=texture2D(map,vec2(q.x+time*speed,.45+q.y*.4)).r;vec3 hot=mix(vec3(1.,.72,.38),vec3(.42,.13,.03),smoothstep(6.,17.,r));gl_FragColor=vec4(hot*t*t*.24*flat_*band*op,1.);}",
        });
      }
      const m = new $e(geo, mat);
      m.frustumCulled = !1;
      tilt.add(m);
    });
    const geo = new at();
    geo.setAttribute("position", pos(D.pts.p, D.pts.n));
    const c = new Uint8Array(buf, D.pts.c, D.pts.n * 3),
      C = new Float32Array(D.pts.n * 3);
    for (let i = 0; i < C.length; i++) C[i] = c[i] / 255;
    geo.setAttribute("col", new yt(C, 3));
    this.dust = new Ai(
      geo,
      new nt({
        transparent: !0,
        depthWrite: !1,
        blending: Nn,
        uniforms: { op: this.u.op },
        vertexShader:
          "attribute vec3 col;varying vec3 c;void main(){c=col*smoothstep(6.,8.,length(position.xz));gl_PointSize=1.6;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: "uniform float op;varying vec3 c;void main(){gl_FragColor=vec4(c*.3*op,1.);}",
      }),
    );
    this.dust.frustumCulled = !1;
    tilt.add(this.dust);
    ((g.visible = !1), (g.userData.fx = !0), (this.tilt = tilt), (this.g = g), Jt.add(g));
    const cr_ = document.createElement("span");
    cr_.innerHTML =
      ' \u00b7 <a href="https://sketchfab.com/3d-models/theia-prime-f-the-black-hole-ebe9353f4766419e8b52ff0243e749a2" target="_blank" rel="noopener">Black hole by ADITYA 3D</a> (CC BY)';
    Ae("credit").appendChild(cr_);
  },
  tick(dt) {
    if (this.prev === "ftl" && _t === "cruise" && this.roll()) this.tell();
    this.prev = _t;
    const s = this.s,
      f = Lt.ftl.value,
      show = s && !EMPTY && f < 0.5 && gt !== "skim" && !(TR.sun && TR.sun.mode !== "gone") && !DOOM.state;
    if (!show) {
      this.g && (this.g.visible = !1);
      return;
    }
    if (!this.g) return void this.load();
    ((this.u.time.value += dt),
      (this.u.op.value = 1 - f * 2),
      (this.g.visible = !0),
      this.g.position.copy(pt.position).add(ve(...s.d).multiplyScalar(this.FAR)),
      this.g.scale.setScalar(s.r / 21),
      this.tilt.rotation.set(s.tx, 0, s.tz),
      (this.dust.rotation.y += dt * 0.05));
  },
};
{
  const b = document.createElement("button");
  b.id = "bBH";
  b.textContent = "Black hole";
  b.onclick = () => BH.toggle();
  (
    [...document.querySelectorAll("#ui .grp")]
      .find((g) => g.firstChild.textContent.startsWith("Dev"))
      ?.querySelector(".pan") || Ae("ui")
  ).appendChild(b);
}
