/* ---- The TARDIS: drifts round the galaxy like Red Dwarf. Alt+T or "Visit TARDIS". ---- */
var TD = {
  g: null,
  loading: !1,
  here: !1,
  away: null,
  aboard: !1,
  told: !1,
  found: !1,
  anchor: ve(0, 0, 0),
  p: ve(0, 0, 0),
  phase: "space",
  pt: 0,
  mode: "tour",
  shot: 0,
  t: 0,
  clock: 0,
  spin: 0,
  pilot: !1,
  view: 0,
  keys: {},
  v: 0,
  yaw: 0,
  pitch: 0,
  flow: 1,
  dist: 0,
  alpha: 1,
  leaving: 0,
  lean: 0,
  depth: 0,
  hit: 0,
  kx: 0,
  ky: 0,
  kr: 0,
  ox: 0,
  oy: 0,
  free: { yaw: 0.6, pitch: 0.15, dist: 45 },
  vs: null,
  flashA: 0,
  snd: null,
  loop: null,
  pos() {
    return WANDER.get("td", this.here || this.aboard);
  },
  odds() {
    return Math.max(0.05, 0.9 * Math.exp(-((NAV.gap(NAV.pos(), this.pos()) / 0.16) ** 2)));
  },
  meet(sought) {
    this.here && !sought && WANDER.move("td");
    sought = sought && WANDER.chase("td");
    ((this.here = ec().phase !== "coast" && (!!sought || Math.random() < this.odds())),
      (this.told = !1),
      nn.set("tdHere", this.here ? 1 : 0),
      this.here && shipLog("TARDIS sighted nearby"));
  },
  async load() {
    if (this.g || this.loading) return;
    this.loading = !0;
    const D = window.TARDIS,
      tex = async (src, srgb) => {
        const im = new Image();
        im.src = src;
        await im.decode();
        const t = new Xn(im);
        srgb && (t.colorSpace = Nt);
        t.anisotropy = 8;
        return t;
      };
    const T = {};
    for (const k in D.tex) T[k] = await tex(D.tex[k], !0);
    const glow = await tex(D.glow, !0),
      nm = await tex(D.normal, !1),
      g = new ft(),
      body = (this.body = new ft());
    this.mats = [];
    for (const part of D.parts) {
      const a = new Float32Array(Uint8Array.from(atob(part.d), (c) => c.charCodeAt(0)).buffer),
        n = a.length / 8,
        P = new Float32Array(n * 3),
        N = new Float32Array(n * 3),
        U = new Float32Array(n * 2);
      for (let i = 0; i < n; i++)
        (P.set(a.subarray(i * 8, i * 8 + 3), i * 3),
          N.set(a.subarray(i * 8 + 3, i * 8 + 6), i * 3),
          U.set(a.subarray(i * 8 + 6, i * 8 + 8), i * 2));
      const geo = new at();
      (geo.setAttribute("position", new yt(P, 3)),
        geo.setAttribute("normal", new yt(N, 3)),
        geo.setAttribute("uv", new yt(U, 2)));
      const atlas = part.tex === "79797c43.png",
        o = { metalness: 0.15, roughness: 0.65, side: qt };
      part.tex && part.tex !== "null" ? (o.map = T[part.tex]) : (o.color = new Ce(0.75, 0.82, 1));
      const m = new qn(o);
      atlas
        ? ((m.emissiveMap = glow), (m.emissive = new Ce(1, 1, 1)), (m.normalMap = nm))
        : ((m.emissive = new Ce(0.035, 0.045, 0.08)),
          (part.tex && part.tex !== "null") || m.emissive.setRGB(0.5, 0.6, 0.9));
      const mesh = new $e(geo, m);
      ((mesh.userData.fx = !0), body.add(mesh), this.mats.push(m));
      const front = new $e(geo, new qn({ colorWrite: !1, side: qt, transparent: !0 }));
      ((front.renderOrder = 1),
        (front.visible = !1),
        (front.userData.fx = !0),
        body.add(front),
        (this.skin || (this.skin = [])).push([front, mesh]));
    }
    ((this.lamp = rc(new Ce(0.75, 0.85, 1), 5, 5, 0.5)),
      this.lamp.position.set(0, 5.6, 0),
      body.add(this.lamp),
      g.add(body),
      (g.visible = !1),
      (this.g = g),
      Jt.add(g));
  },
  /* dematerialise and rematerialise: 1 is solid, 0 is gone */
  fade(o) {
    this.alpha = o;
    const see = o < 0.999;
    this.mats &&
      this.mats.forEach((m) => {
        (m.transparent !== see && ((m.transparent = see), (m.needsUpdate = !0)), (m.opacity = o));
      });
    this.skin &&
      this.skin.forEach(([front, solid]) => {
        ((front.visible = see && o > 0.004), (solid.visible = o > 0.004), (solid.renderOrder = see ? 2 : 0));
      });
  },
  /* the vortex itself: its own scene, a long twisting tunnel with lightning */
  makeVortex() {
    const vs = (this.vs = new Bs()),
      RINGS = 160,
      SEG = 96,
      L = 1500,
      P = [],
      I = [];
    for (let i = 0; i <= RINGS; i++)
      for (let j = 0; j <= SEG; j++) {
        const a = (j / SEG) * 6.2831853;
        const u = i / RINGS;
        P.push(Math.cos(a), Math.sin(a), u < 0.2 ? -500 * (1 - u / 0.2) : L * ((u - 0.2) / 0.8) ** 1.5);
        if (i < RINGS && j < SEG) {
          const k = i * (SEG + 1) + j;
          I.push(k, k + 1, k + SEG + 1, k + 1, k + SEG + 2, k + SEG + 1);
        }
      }
    const g = new at();
    (g.setAttribute("position", new yt(new Float32Array(P), 3)), g.setIndex(new yt(new Uint16Array(I), 1)));
    const U = (this.U = { uTime: { value: 0 }, uDist: { value: 0 } });
    const tube = new $e(
      g,
      new nt({
        side: qt,
        uniforms: U,
        vertexShader: `uniform float uTime,uDist;varying vec2 vD;varying float vZ;
void main(){float z=position.z,a=atan(position.y,position.x);vD=position.xy;vZ=z;
 float k=smoothstep(30.,600.,z),R=34.+5.*sin(z*.045-uTime*2.+a*3.)+3.*sin(z*.017+uTime*1.3-a*2.);
 vec3 p=vec3(position.x*R,position.y*R,z);p.x+=sin(z*.0065+uTime*.7)*90.*k;p.y+=cos(z*.0049+uTime*.53)*70.*k;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
        fragmentShader: `uniform float uTime,uDist;varying vec2 vD;varying float vZ;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.55;for(int i=0;i<5;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}
vec3 pal(float t,vec3 a,vec3 b,vec3 c){float k=mod(t,3.);return k<1.?mix(a,b,smoothstep(.55,1.,k)):k<2.?mix(b,c,smoothstep(1.55,2.,k)):mix(c,a,smoothstep(2.55,3.,k));}
void main(){float z=vZ+uDist,a=atan(vD.y,vD.x)+z*.011+uTime*.25;vec3 q=vec3(cos(a)*2.6,sin(a)*2.6,z*.02);
 float w=fbm(q*.8+vec3(0,0,uTime*.15)),s=fbm(q+w*2.2),f=fbm(q*2.3-w);
 float t=uTime/14.;
 vec3 dark=pal(t,vec3(.05,.01,.16),vec3(.01,.03,.14),vec3(.01,.07,.05));
 vec3 mid=pal(t,vec3(.42,.07,.62),vec3(.05,.2,.7),vec3(.08,.38,.2));
 vec3 hot=pal(t,vec3(1.,.45,.85),vec3(.45,.8,1.),vec3(.85,.95,.35));
 vec3 c=mix(dark,mid,smoothstep(.32,.68,s));c=mix(c,hot,smoothstep(.56,.82,f*s*1.5));
 c+=hot*pow(max(0.,1.-abs(s-.5)*9.),3.)*.35;
 c=mix(c,hot*1.5+.25,smoothstep(260.,1150.,vZ));
 gl_FragColor=vec4(c*.72,1.);}`,
      }),
    );
    ((tube.frustumCulled = !1), vs.add(tube));
    const end = new $e(
      new Hs(260, 48),
      new nt({
        uniforms: U,
        side: qt,
        vertexShader:
          "varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "varying vec2 q;void main(){gl_FragColor=vec4(mix(vec3(2.,1.7,2.1),vec3(.7,.35,.9),smoothstep(.0,.8,length(q))),1.);}",
      }),
    );
    ((end.position.z = 1420), (end.frustumCulled = !1), vs.add(end));
    const rear = end.clone();
    ((rear.position.z = -505), vs.add(rear));
    this.bolts = [];
    for (let i = 0; i < 5; i++) {
      const bg = new at(),
        N = 28,
        pos = new Float32Array(N * 12),
        ix = [];
      for (let j = 0; j < N - 1; j++)
        for (const o of [0, 6]) {
          const k = j * 4 + (o ? 2 : 0);
          ix.push(k, k + 1, k + 4, k + 1, k + 5, k + 4);
        }
      (bg.setAttribute("position", new yt(pos, 3)), bg.setIndex(new yt(new Uint16Array(ix), 1)));
      const b = new $e(
        bg,
        new nt({
          transparent: !0,
          depthWrite: !1,
          side: qt,
          blending: Nn,
          vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader: "void main(){gl_FragColor=vec4(1.6,1.7,2.6,.9);}",
        }),
      );
      ((b.frustumCulled = !1),
        (b.visible = !1),
        vs.add(b),
        this.bolts.push({ m: b, life: 0, wait: Math.random() * 2 }));
    }
    Jt.traverse((o) => {
      if (o.isHemisphereLight || o.isAmbientLight) {
        const l = o.clone();
        ((l.intensity = Math.max(l.intensity, 0.5)), vs.add(l));
      }
    });
    const key = eu.clone();
    (key.color.setRGB(0.8, 0.75, 1),
      (key.intensity = 2.2),
      key.position.set(-30, 40, -60),
      (key.castShadow = !1),
      vs.add(key));
    const back = key.clone();
    (back.color.setRGB(0.9, 0.5, 1), (back.intensity = 2.5), back.position.set(20, -10, 80), vs.add(back));
  },
  bolt(b) {
    const P = b.m.geometry.attributes.position,
      N = 28,
      a0 = Math.random() * 6.28,
      a1 = a0 + (Math.random() - 0.5) * 3,
      z0 = 25 + Math.random() * 220,
      z1 = z0 + (Math.random() - 0.5) * 120;
    let jx = 0,
      jy = 0;
    for (let j = 0; j < N; j++) {
      const u = j / (N - 1),
        a = a0 + (a1 - a0) * u,
        r = 31 - 18 * Math.sin(u * 3.1416) * Math.random() ** 0.2;
      ((jx = jx * 0.6 + (Math.random() - 0.5) * 4), (jy = jy * 0.6 + (Math.random() - 0.5) * 4));
      const x = Math.cos(a) * r + jx,
        y = Math.sin(a) * r + jy,
        z = z0 + (z1 - z0) * u,
        w = 0.28 * Math.sin(u * 3.1416) + 0.03;
      (P.setXYZ(j * 4, x - w, y, z),
        P.setXYZ(j * 4 + 1, x + w, y, z),
        P.setXYZ(j * 4 + 2, x, y - w, z),
        P.setXYZ(j * 4 + 3, x, y + w, z));
    }
    ((P.needsUpdate = !0), (b.life = 0.16 + Math.random() * 0.2), (b.m.visible = !0));
  },
  /* ---- sound: plays going in, loops while travelling, fades away coming out ---- */
  makeLoop() {
    const src = hs.buf.tardis;
    if (!src) return null;
    if (this.loop) return this.loop;
    const sr = src.sampleRate,
      A = Math.floor(4.5 * sr),
      B = Math.floor(13.5 * sr),
      X = Math.floor(1.5 * sr),
      out = hs.a.createBuffer(1, src.length, sr),
      o = out.getChannelData(0),
      s = src.getChannelData(0);
    o.set(s);
    for (let i = 0; i < X; i++) {
      const k = (i / X) * 1.5708;
      o[B - X + i] = s[B - X + i] * Math.cos(k) + s[A - X + i] * Math.sin(k);
    }
    return (this.loop = { buf: out, a: A / sr, b: B / sr });
  },
  sound() {
    if (this.snd || !hs.a) return;
    const L = this.makeLoop();
    if (!L) return;
    const c = hs.a,
      n = c.createBufferSource(),
      g = c.createGain(),
      t = c.currentTime;
    ((n.buffer = L.buf),
      (n.loop = !0),
      (n.loopStart = L.a),
      (n.loopEnd = L.b),
      g.gain.setValueAtTime(0, t),
      g.gain.linearRampToValueAtTime(0.95, t + 0.6),
      n.connect(g).connect(hs.out),
      n.start(),
      (this.snd = { n, g }));
  },
  hush(sec, hold = 0) {
    const s = this.snd;
    if (!s) return;
    this.snd = null;
    const t = hs.a.currentTime,
      v = s.g.gain.value;
    (s.g.gain.cancelScheduledValues(t),
      s.g.gain.setValueAtTime(v, t),
      s.g.gain.setValueAtTime(v, t + hold),
      s.g.gain.linearRampToValueAtTime(0, t + hold + sec),
      s.n.stop(t + hold + sec + 0.05));
  },
  /* ---- going in and coming out ---- */
  fwd() {
    const c = Math.cos(this.pitch);
    return ve(Math.sin(this.yaw) * c, Math.sin(this.pitch), Math.cos(this.yaw) * c);
  },
  goIn() {
    if (!this.aboard || this.phase !== "space" || !this.g) return;
    ((this.phase = "in"),
      (this.pt = 0),
      (this.from = this.p.clone()),
      this.sound(),
      this.cap("TARDIS", "Dematerialising"),
      this.labels());
  },
  inside() {
    (this.vs || this.makeVortex(),
      (this.phase = "vortex"),
      (this.pt = 0),
      this.resetRide(),
      (this.base = null),
      (this.leaving = 0),
      (this.fl.style.background = "#000"),
      (this.flashA = 1),
      (this.vp = ve(0, 0, 0)),
      (this.v = this.flow = 1),
      this.vs.add(this.g),
      this.g.position.set(0, 0, 0),
      this.g.scale.setScalar(1),
      (fr.passes[0].scene = this.vs),
      (aoPass.enabled = !1),
      this.fade(0),
      this.cap("Time vortex", "Travelling"),
      this.labels());
  },
  toSpace() {
    (this.resetRide(), (fr.passes[0].scene = Jt), Jt.add(this.g));
  },
  comeOut() {
    this.phase !== "vortex" ||
      this.leaving ||
      ((this.leaving = 0.001), this.cap("Normal space", "Leaving the vortex"), this.labels());
  },
  /* the vortex always lets her out somewhere else: a new place on the map, and new surroundings */
  elsewhere() {
    WANDER.move("td");
    ((this.here = !1), nn.set("tdHere", 0), (this.told = !0));
  },
  newSky() {
    this.away ||
      (this.away = {
        hue: os.hue.value,
        pos: pi.position.clone(),
        key: Zt.key,
        group: Zt.group,
        empty: EMPTY,
        ship: zt.visible,
      });
    os.hue.value = (os.hue.value + 0.2 + Math.random() * 0.6) % 1;
    pi.position.set((Math.random() < 0.5 ? -1 : 1) * en(6e3, 11e3), en(-5e3, 3e3), en(-15e3, -9e3));
    ac();
    EMPTY = !1;
    Zt.group && Zt.group.position.copy(pi.position);
    this.p.set(0, 0, 0);
  },
  homeSky() {
    const a = this.away;
    if (!a) return;
    Zt.group && PW.remove(Zt.group);
    a.group && PW.add(a.group);
    ((Zt.group = a.group), (Zt.key = a.key), (os.hue.value = a.hue), (EMPTY = a.empty));
    (pi.position.copy(a.pos), (zt.visible = a.ship), (this.away = null));
  },
  whereNow() {
    const [x, y] = this.pos();
    let best = null,
      d = 1e9;
    for (const o of NAV.systems()) {
      const q = Math.hypot(o.x - x, o.y - y);
      q < d && ((d = q), (best = o));
    }
    return best ? "Somewhere else, near " + best.name : "Somewhere else";
  },
  arrive() {
    (this.elsewhere(), this.newSky());
    (this.toSpace(),
      this.hush(4.5, 2),
      (this.phase = "out"),
      (this.pt = 0),
      (this.leaving = 0),
      this.fade(0),
      (this.flashA = 1),
      (this.from = this.p.clone()),
      this.cap("TARDIS", this.whereNow()),
      shipLog("TARDIS left the vortex. " + this.whereNow()),
      this.labels());
  },
  /* ---- what happens each frame ---- */
  SHOTS: [
    ["TARDIS", "Police public call box", 14],
    ["Pull to open", "The front doors", 10],
    ["The lamp", "Up on the roof", 9],
    ["Adrift", "A small blue box in a very big sky", 13],
    ["Into the vortex", "Hold on", 30],
  ],
  nextShot() {
    if (this.phase === "vortex" && this.mode === "tour") return this.comeOut();
    ((this.shot = (this.shot + 1) % this.SHOTS.length), (this.t = 0), (this.mode = "tour"));
    const S = this.SHOTS[this.shot];
    (this.cap(S[0], S[1]), this.shot === 4 && this.goIn(), this.labels());
  },
  cap(n, s) {
    cs({ n, s, rd: !0 });
  },
  move(dt) {
    const k = this.keys,
      on = (a, b) => (k[a] ? 1 : 0) - (k[b] ? 1 : 0);
    this.clock += dt;
    const T_ = this.clock,
      g = this.g,
      b = this.body;
    this.spin +=
      dt * (this.phase === "vortex" ? 1.5 : this.phase === "in" || this.phase === "out" ? 0.8 : 0.35) +
      on("q", "e") * dt * 2.5;
    if (this.phase === "vortex") {
      this.pt += dt;
      if (this.pilot) {
        this.flow = k.x ? 0 : Math.max(0.2, Math.min(3, this.flow + on("w", "s") * dt * 1.2));
        ((this.vp.x += on("arrowleft", "arrowright") * dt * 18),
          (this.vp.y += on("arrowup", "arrowdown") * dt * 18));
        const l = Math.hypot(this.vp.x, this.vp.y);
        l > 20 && (this.vp.multiplyScalar(20 / l), this.say("Vortex wall"));
      } else
        ((this.flow = 1),
          this.vp.set(Math.sin(T_ * 0.7) * 6 + Math.sin(T_ * 1.9) * 2, Math.cos(T_ * 0.53) * 5, 0));
      this.ride(dt, k);
      if (this.leaving) {
        this.leaving += dt;
        const u = Math.min(1, this.leaving / 1.8);
        (this.fade(1 - u),
          (this.fl.style.background = "#000"),
          (this.zt = 99),
          (this.flashA = Math.max(this.flashA, u * u)),
          u >= 1 && this.arrive());
      } else this.fade(Math.min(1, this.pt / 1.8));
      this.U.uTime.value = T_;
      for (const o of this.bolts)
        o.life > 0
          ? (o.life -= dt) <= 0 && ((o.m.visible = !1), (o.wait = 0.2 + Math.random() * 1.6))
          : (o.wait -= dt) < 0 && this.bolt(o);
      !this.pilot && this.mode === "tour" && this.pt > 26 && this.comeOut();
    } else {
      if (this.phase === "in" || this.phase === "out") {
        this.pt += dt / 5;
        const u = Math.min(1, this.pt),
          into = this.phase === "in";
        this.p.copy(this.from);
        /* the slow pulsing fade: gone a little more on every wheeze */
        (this.fade(
          Math.max(
            0,
            Math.min(1, (into ? 1 - u : u) + 0.3 * Math.sin(u * Math.PI) * Math.sin(u * Math.PI * 10)),
          ),
        ),
          u >= 1 &&
            (into
              ? this.inside()
              : ((this.phase = "space"),
                this.fade(1),
                (this.v = this.pilot ? 8 : 0),
                this.mode === "tour" && ((this.shot = 4), this.nextShot()),
                this.labels())));
      } else if (this.pilot) {
        ((this.v = k.x ? 0 : Math.max(-20, Math.min(90, this.v + on("w", "s") * dt * 35))),
          (this.yaw += on("arrowleft", "arrowright") * dt * 1.3),
          (this.pitch = Math.max(-1.3, Math.min(1.3, this.pitch + on("arrowup", "arrowdown") * dt))),
          this.p.addScaledVector(this.fwd(), this.v * dt));
      } else ((this.p.x += Math.sin(T_ * 0.21) * dt * 1.5), (this.p.y += Math.cos(T_ * 0.17) * dt));
      this.p.length() > 1500 && this.p.setLength(1500);
      g.position.copy(this.anchor).add(this.p);
      if (this.planetR) {
        const d = g.position.clone().sub(this.planetC),
          m = this.planetR + 25;
        d.length() < m &&
          (d.setLength(m),
          g.position.copy(this.planetC).add(d),
          this.p.copy(g.position).sub(this.anchor),
          (this.v *= 0.9),
          this.say("Too close to the planet"));
      }
      (b.rotation.set(Math.sin(T_ * 0.6) * 0.18, this.spin, Math.cos(T_ * 0.47) * 0.14),
        this.tilt(
          dt,
          this.pilot && this.phase === "space"
            ? Math.max(-0.25, Math.min(0.6, (this.v / 90) * 0.6 + (k.w ? 0.2 : 0)))
            : 0,
          ve(Math.sin(this.yaw), 0, Math.cos(this.yaw)),
        ));
    }
    const busy = this.phase !== "space";
    this.lamp.material.opacity =
      (busy ? 0.25 + 0.75 * Math.abs(Math.sin(T_ * 3.1)) : 0.35 + 0.1 * Math.sin(T_ * 2)) *
      (this.phase === "vortex" ? this.alpha : busy ? Math.min(1, this.alpha * 1.6) : 1);
    g.visible = !(this.pilot && this.view === 1);
  },
  /* ---- the ride: surges away and back, tumbling, spinning fast then slow, struck by lightning ---- */
  resetRide() {
    ((this.depth = this.hit = this.zl = this.kx = this.ky = this.kr = this.ox = this.oy = this.steady = 0),
      (this.zt = 2.5),
      (this.tq = null),
      this.glow(0),
      this.zap && this.zap.forEach((z) => (z.visible = !1)),
      this.sparks && this.sparks.forEach((p) => ((p.s.visible = !1), (p.life = 0))));
  },
  glow(h) {
    this.mats && this.mats.forEach((m) => (m.emissiveIntensity = 1 + h * 5));
  },
  ribbon(m, a, b, w, jit) {
    const P = m.geometry.attributes.position,
      N = 28;
    let jx = 0,
      jy = 0;
    for (let j = 0; j < N; j++) {
      const u = j / (N - 1),
        e = Math.sin(u * 3.1416);
      ((jx = jx * 0.55 + (Math.random() - 0.5) * jit), (jy = jy * 0.55 + (Math.random() - 0.5) * jit));
      const x = a.x + (b.x - a.x) * u + jx * e,
        y = a.y + (b.y - a.y) * u + jy * e,
        z = a.z + (b.z - a.z) * u,
        v = w * (1 - 0.6 * u);
      (P.setXYZ(j * 4, x - v, y, z),
        P.setXYZ(j * 4 + 1, x + v, y, z),
        P.setXYZ(j * 4 + 2, x, y - v, z),
        P.setXYZ(j * 4 + 3, x, y + v, z));
    }
    P.needsUpdate = !0;
  },
  makeStrike() {
    const like = this.bolts[0].m;
    this.zap = [0, 1, 2].map(() => {
      const m = new $e(like.geometry.clone(), like.material);
      return ((m.frustumCulled = !1), (m.visible = !1), this.vs.add(m), m);
    });
    this.sparks = Array.from({ length: 18 }, () => {
      const s = rc(new Ce(1.6, 1.8, 3), 1.4, 1.4, 1);
      return ((s.visible = !1), this.vs.add(s), { s, v: ve(0, 0, 0), life: 0 });
    });
  },
  strike() {
    const g = this.g.position,
      a = Math.random() * 6.28;
    ((this.src = ve(Math.cos(a) * 32, Math.sin(a) * 32, g.z + (Math.random() - 0.3) * 50)),
      (this.spot = ve((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 3)));
    ((this.zl = 0.42),
      (this.hit = 1),
      (this.fl.style.background = "#d9ccff"),
      (this.zt = 2.5 + Math.random() * 4),
      (this.kx = -Math.cos(a) * (10 + Math.random() * 8)),
      (this.ky = -Math.sin(a) * (10 + Math.random() * 8)),
      (this.kr = (Math.random() < 0.5 ? -1 : 1) * (7 + Math.random() * 5)),
      (this.flashA = Math.max(this.flashA, 0.28)));
    for (const p of this.sparks)
      (p.s.position.copy(g).add(this.spot),
        p.v
          .set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
          .normalize()
          .multiplyScalar(10 + Math.random() * 26),
        (p.life = 0.4 + Math.random() * 0.6),
        (p.s.visible = !0));
    this.crack();
  },
  crack() {
    if (!hs.a || !hs.noise) return;
    const c = hs.a,
      t = c.currentTime,
      n = c.createBufferSource(),
      f = c.createBiquadFilter(),
      g = c.createGain();
    ((n.buffer = hs.noise),
      (f.type = "lowpass"),
      f.frequency.setValueAtTime(9e3, t),
      f.frequency.exponentialRampToValueAtTime(90, t + 1.1),
      g.gain.setValueAtTime(0.9, t),
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.09),
      g.gain.setValueAtTime(0.55, t + 0.13),
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.3),
      n.connect(f).connect(g).connect(hs.out),
      n.start(t, Math.random() * 0.5),
      n.stop(t + 1.35));
  },
  ride(dt, k) {
    const t = this.pt,
      g = this.g,
      b = this.body,
      Q = b.quaternion.constructor;
    this.zap || this.makeStrike();
    /* speed builds, rushes, eases off: fast carries her away from the camera, slow lets her drift back */
    const sp = Math.max(0.2, 1.2 + Math.sin(t * 0.75 - 0.6) + 0.2 * Math.sin(t * 2.1));
    this.rate = sp * this.flow;
    this.depth += ((Math.min(2.6, this.rate) - 0.8) * 30 - this.depth) * Math.min(1, dt * 1.8);
    ((this.hit = Math.max(0, this.hit - dt * 1.6)),
      (this.kx *= Math.exp(-dt * 2.2)),
      (this.ky *= Math.exp(-dt * 2.2)),
      (this.kr *= Math.exp(-dt * 1.4)));
    /* the knock from a strike pushes her off line, then she settles back */
    ((this.ox = this.ox * Math.exp(-dt * 2.5) + this.kx * dt),
      (this.oy = this.oy * Math.exp(-dt * 2.5) + this.ky * dt));
    const shake = this.hit * this.hit * 1.3,
      m = Math.min(1, dt * 5);
    (this.base || (this.base = ve(0, 0, 0)),
      this.base.lerp(this.vp, m),
      g.position.set(
        this.base.x + this.ox + (Math.random() - 0.5) * shake,
        this.base.y + this.oy + (Math.random() - 0.5) * shake,
        this.depth,
      ));
    /* tumble end over end; holding forward steadies her into the leaning spin */
    this.tq || (this.tq = b.quaternion.clone());
    const axis = ve(Math.sin(t * 0.43) + 0.35, 0.55 * Math.cos(t * 0.31), Math.cos(t * 0.57)).normalize();
    this.tq
      .premultiply(new Q().setFromAxisAngle(axis, dt * (0.25 + sp * sp * 0.55 + Math.abs(this.kr) * 0.5)))
      .normalize();
    this.spin += dt * (0.3 + sp * sp * 1.5 + this.kr - 1.5);
    b.quaternion.copy(this.tq).multiply(new Q().setFromAxisAngle(ve(0, 1, 0), this.spin));
    this.steady += ((this.pilot && k.w ? 1 : 0) - this.steady) * Math.min(1, dt * 2);
    if (this.steady > 0.01) {
      const up = new Q()
        .setFromAxisAngle(ve(1, 0, 0), 0.6)
        .multiply(new Q().setFromAxisAngle(ve(0, 1, 0), this.spin * 1.6));
      b.quaternion.slerp(up, this.steady * 0.85);
    }
    ((this.dist += dt * 95 * this.rate), (this.U.uDist.value = this.dist % 2e4));
    /* lightning */
    (this.zt -= dt) < 0 && this.strike();
    if (this.zl > 0) {
      this.zl -= dt;
      const hit = g.position.clone().add(this.spot),
        on = this.zl > 0 && Math.random() < 0.85;
      this.zap.forEach((z) => (z.visible = on));
      if (on) {
        (this.ribbon(this.zap[0], this.src, hit, 0.75, 7),
          this.ribbon(this.zap[1], this.src.clone().lerp(hit, 0.45), hit, 0.3, 6));
        const out = hit
          .clone()
          .add(ve((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 8));
        this.ribbon(this.zap[2], hit, out, 0.22, 4);
      }
    }
    for (const p of this.sparks)
      p.life > 0 &&
        ((p.life -= dt) <= 0
          ? (p.s.visible = !1)
          : (p.v.multiplyScalar(Math.exp(-dt * 2)),
            p.s.position.addScaledVector(p.v, dt),
            p.s.scale.setScalar(0.3 + p.life * 1.6)));
    this.glow(this.hit);
  },
  /* lean the top toward the way she is heading; the extra spin follows the lean */
  tilt(dt, want, f) {
    ((this.lean += (want - this.lean) * Math.min(1, dt * 3)), (this.spin += Math.max(0, this.lean) * dt * 2));
    const q = this.body.quaternion,
      Q = q.constructor;
    q.premultiply(new Q().setFromAxisAngle(ve(f.z, 0, -f.x), this.lean));
  },
  camera(dt) {
    const g = this.g.position,
      Y = ve(0, 1, 0);
    let pos,
      look,
      fov = 50,
      f = this.phase === "vortex" ? ve(0, 0, 1) : this.fwd();
    this.t += dt;
    if (this.pilot && this.view === 0)
      ((pos = g
        .clone()
        .addScaledVector(f, -38)
        .add(ve(0, 11, 0))),
        (look = g.clone().addScaledVector(f, 18)),
        this.phase === "vortex" &&
          (pos.set(g.x * 0.55, g.y * 0.55 + 7, -34), look.set(g.x * 0.8, g.y * 0.8, 20)));
    else if (this.pilot && this.view === 1)
      ((pos = g.clone().addScaledVector(f, 3)), (look = g.clone().addScaledVector(f, 60)), (fov = 75));
    else if (this.phase === "in" || this.phase === "out")
      ((pos = ve(Math.sin(this.yaw + 0.5) * 36, 6, Math.cos(this.yaw + 0.5) * 36).add(g)),
        (look = g.clone()));
    else if (this.mode === "free") {
      const F = this.free,
        c = Math.cos(F.pitch),
        d = this.phase === "vortex" ? Math.min(F.dist, 30) : F.dist;
      ((pos = ve(Math.sin(F.yaw) * c, Math.sin(F.pitch), Math.cos(F.yaw) * c).multiplyScalar(d)),
        this.phase === "vortex"
          ? ((pos.x += g.x), (pos.y += g.y), (look = ve(g.x, g.y, 8)))
          : (pos.add(g), (look = g.clone())));
    } else if (this.phase === "vortex") {
      const u = this.pt,
        k = u < 9 ? 0 : u < 17 ? 1 : 2;
      if (k === 0)
        ((pos = ve(Math.sin(u * 0.3) * 6, 6 + Math.sin(u * 0.4) * 2, -32)),
          (look = ve(g.x * 0.6, g.y * 0.6, 20)));
      else if (k === 1) ((pos = ve(24, 7, -22)), (look = ve(g.x, g.y, g.z * 0.7 + 6)));
      else ((pos = ve(-10, -8, -28)), (look = ve(g.x * 0.8, g.y * 0.8, g.z * 0.6 + 8)), (fov = 56));
    } else {
      const S = this.SHOTS[this.shot];
      if (this.t > S[2]) {
        this.nextShot();
        return this.camera(0);
      }
      const u = this.t / S[2],
        at_ = (a, r, y) => ve(Math.sin(a) * r, y, Math.cos(a) * r).add(g);
      look = g.clone();
      if (this.shot === 0) pos = at_(u * 2.4 + 0.5, 32 - u * 6, 5);
      else if (this.shot === 1) {
        const a = this.spin + (u - 0.5) * 0.6;
        ((pos = at_(a, 19 - u * 5, 1)), (look.y += 0.8));
      } else if (this.shot === 2) ((pos = at_(u * 1.5 + 2, 13, 11)), (look.y += 5));
      else {
        const a = 0.9 + u * 0.5;
        ((pos = at_(a, 70 + u * 60, 18 + u * 14)), (look.y += 2));
      }
    }
    this.phase === "vortex" &&
      this.hit > 0 &&
      ((pos.x += (Math.random() - 0.5) * this.hit * this.hit * 0.7),
      (pos.y += (Math.random() - 0.5) * this.hit * this.hit * 0.7));
    (pt.position.copy(pos),
      pt.up.copy(Y),
      pt.lookAt(look),
      pt.aspect < 1 && (fov = Math.min(80, fov * 1.45)),
      (pt.fov = fov),
      pt.updateProjectionMatrix(),
      jh.position.copy(pos),
      va.position.copy(pos));
  },
  /* where she sits relative to Destiny's current world */
  place() {
    if (EMPTY) (this.anchor.set(160, 60, -420), (this.planetR = 0));
    else {
      const { c, r } = RD.planet(),
        R = r + 420 * PW.scale.x,
        h = Math.max(0.2 * R, Math.min(0.8 * R, -c.y)),
        w = Math.sqrt(R * R - h * h),
        a = this.clock * 0.006 + 2.2;
      (this.anchor.set(c.x + Math.cos(a) * w, c.y + h, c.z + Math.sin(a) * w),
        (this.planetC = c),
        (this.planetR = r));
    }
  },
  /* ---- screen controls ---- */
  build() {
    if (this.ui) return;
    const st = document.createElement("style");
    st.textContent =
      "body.on-td #ui,body.on-td #pilot,body.on-td #dmg,body.on-td #ftlCount,body.on-td .fx-hud,body.on-td #trip,body.td-fly #cap{display:none!important}#tdui{position:fixed;left:0;right:0;bottom:calc(5vh + 14px);z-index:5;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;user-select:none;-webkit-user-select:none}#tdui [hidden],#tdui[hidden]{display:none!important}#tdui button{pointer-events:auto;touch-action:none;min-width:40px;min-height:36px;padding:4px 9px;font-size:12px;-webkit-touch-callout:none}#tdui span{font-size:12px;text-shadow:0 1px 6px #000;text-align:center;padding:0 12px}#tdui .pads{align-self:stretch;display:flex;justify-content:space-between;align-items:flex-end;padding:0 10px}#tdui .dpad{display:grid;grid-template-columns:repeat(3,42px);gap:4px}#tdui .dpad button{min-width:0;padding:0}#tdui .spd{display:flex;flex-direction:column;gap:4px;margin-left:auto}#tdui .row{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;padding:0 8px}#tdinfo{position:fixed;z-index:5;left:50%;transform:translateX(-50%);top:110px;white-space:nowrap;pointer-events:none;font:11px ui-monospace,monospace;letter-spacing:1px;color:#cfe0ff;text-shadow:0 1px 4px #000}@media(max-width:699px){#tdinfo{top:162px}}#tdgo{position:fixed;z-index:5;right:14px;bottom:calc(5vh + 160px)}#tdflash{position:fixed;inset:0;pointer-events:none;background:#d9ccff;opacity:0;z-index:1}";
    document.head.appendChild(st);
    const h = (k, t) => '<button data-k="' + k + '">' + t + "</button>",
      a = (k, t) => '<button data-a="' + k + '">' + t + "</button>",
      e = (this.ui = document.createElement("div"));
    ((e.id = "tdui"), (e.hidden = !0));
    e.innerHTML =
      '<span></span><div class="pads"><div class="dpad">' +
      h("q", "⟲") +
      h("arrowup", "▲") +
      h("e", "⟳") +
      h("arrowleft", "◀") +
      h("x", "■") +
      h("arrowright", "▶") +
      "<i></i>" +
      h("arrowdown", "▼") +
      '<i></i></div><div class="spd">' +
      h("w", "Faster") +
      h("s", "Slower") +
      '</div></div><div class="row">' +
      a("tour", "Tour") +
      a("next", "Next shot") +
      a("free", "Free camera") +
      a("vortex", "Enter vortex") +
      a("fly", "Fly TARDIS") +
      a("view", "View") +
      a("back", "Back to Destiny") +
      "</div>";
    (document.body.appendChild(e),
      (this.info = document.createElement("div")),
      (this.info.id = "tdinfo"),
      (this.info.hidden = !0),
      document.body.appendChild(this.info),
      (this.fl = document.createElement("div")),
      (this.fl.id = "tdflash"),
      document.body.appendChild(this.fl));
    e.addEventListener("click", (v) => {
      const x = v.target.dataset.a;
      x && this.act(x);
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
  },
  say(t) {
    this.ui && ((this.ui.querySelector("span").textContent = t), (this.said = 3));
  },
  labels() {
    if (!this.ui) return;
    const q = (x) => this.ui.querySelector('[data-a="' + x + '"]');
    ((this.ui.querySelector(".pads").hidden = !this.pilot),
      (q("view").hidden = !this.pilot),
      (q("view").textContent = "View: " + (this.view ? "1st person" : "3rd person")),
      (q("vortex").textContent = this.phase === "vortex" ? "Leave vortex" : "Enter vortex"),
      (q("vortex").disabled = this.phase === "in" || this.phase === "out"),
      (q("fly").textContent = this.pilot ? "Stop flying" : "Fly TARDIS"),
      (q("free").textContent = this.mode === "free" && !this.pilot ? "Free camera ✓" : "Free camera"),
      (q("tour").textContent = this.mode === "tour" && !this.pilot ? "Tour ✓" : "Tour"),
      document.body.classList.toggle("td-fly", this.pilot));
  },
  act(x) {
    if (x === "back") return this.leave();
    if (x === "vortex")
      return this.phase === "vortex"
        ? (this.mode === "tour" && !this.pilot && (this.shot = 4), this.comeOut())
        : this.goIn();
    if (x === "tour")
      return (
        (this.pilot = !1),
        (this.keys = {}),
        (this.mode = "tour"),
        (this.t = 0),
        this.phase === "space" && this.shot === 4 && (this.shot = 0),
        this.labels()
      );
    if (x === "next") {
      ((this.pilot = !1), (this.keys = {}));
      return this.phase === "in" || this.phase === "out" ? void 0 : this.nextShot();
    }
    if (x === "free") return ((this.pilot = !1), (this.keys = {}), (this.mode = "free"), this.labels());
    if (x === "fly") {
      ((this.pilot = !this.pilot), (this.keys = {}), (this.view = 0), (this.v = 0), (this.t = 0));
      (this.pilot
        ? this.say("You have the TARDIS. Arrows steer, Q and E spin, W and S speed, X stop.")
        : (this.mode = "tour"),
        this.phase === "space" && this.shot === 4 && (this.shot = 0));
      return this.labels();
    }
    if (x === "view") return ((this.view ^= 1), this.labels());
  },
  enter() {
    if (!RD.normal())
      return void (Ae("status").textContent = "The TARDIS can only be visited during sublight cruise");
    (RD.aboard && RD.leave(), this.load(), this.build());
    shipLog("Visited the TARDIS");
    (PILOT.el && !PILOT.el.hidden && PILOT.act("off"), war.on && war.clear());
    ((this.aboard = !0),
      (aoPass.enabled = !1),
      (this.mode = "tour"),
      (this.shot = 0),
      (this.t = 0),
      (this.keys = {}),
      (this.pilot = !1),
      (this.phase = "space"),
      (this.lean = 0),
      this.p.set(0, 0, 0),
      (this.yaw = -0.5),
      (this.pitch = 0),
      document.body.classList.add("on-td"),
      (this.ui.hidden = !1),
      (this.info.hidden = !1),
      this.labels(),
      this.credit(),
      this.cap("TARDIS", "Police public call box"));
  },
  leave() {
    (this.phase === "in" || this.phase === "vortex") && this.elsewhere();
    this.homeSky();
    (this.hush(1.8),
      this.phase === "vortex" && this.toSpace(),
      (this.phase = "space"),
      (this.leaving = 0),
      this.fade(1),
      (this.aboard = !1),
      (this.pilot = !1),
      (this.keys = {}),
      (aoPass.enabled = !0),
      (this.flashA = 0),
      (this.fl.style.opacity = 0),
      document.body.classList.remove("on-td", "td-fly"),
      (this.ui.hidden = !0),
      (this.info.hidden = !0),
      (Ae("status").textContent = "Sublight cruise"),
      jn(zi, !1));
  },
  toggle() {
    this.aboard ? this.leave() : this.enter();
  },
  credit() {
    if (this.found) return;
    this.found = !0;
    const s = document.createElement("span");
    s.textContent = " · TARDIS from Doctor Who: The Adventure Games (BBC)";
    Ae("credit").appendChild(s);
  },
  tick(dt) {
    if (this.aboard && !RD.normal()) this.leave();
    const want = this.aboard || (this.here && RD.normal() && !RD.aboard);
    if ((this.go && (this.go.hidden = !(want && this.found && !this.aboard)), !want)) {
      this.g && (this.g.visible = !1);
      return;
    }
    if (!this.g) return void this.load();
    (this.phase !== "vortex" && this.place(), this.move(dt));
    /* Destiny is not here while the TARDIS is somewhere else */
    this.away && (zt.visible = un.visible = Bi.visible = ar.visible = !1);
    if (this.aboard) {
      this.phase !== "space" && this.phase !== "out" && this.sound();
      (this.camera(dt),
        (this.flashA = Math.max(0, this.flashA - dt * 1.4)),
        (this.fl.style.opacity = this.flashA));
      Ae("status").textContent =
        this.phase === "vortex"
          ? "TARDIS · IN THE TIME VORTEX"
          : this.phase === "in"
            ? "TARDIS · DEMATERIALISING"
            : this.phase === "out"
              ? "TARDIS · MATERIALISING"
              : "TARDIS · NORMAL SPACE";
      if (this.said > 0 && (this.said -= dt) <= 0) this.ui.querySelector("span").textContent = "";
      this.info.textContent = this.pilot
        ? this.phase === "vortex"
          ? "VORTEX FLOW " + this.flow.toFixed(1) + "x"
          : "SPEED " + Math.round(this.v) + " m/s"
        : "";
    } else if (!this.told && !dn) {
      ((this.told = !0), this.credit(), this.build());
      if (!this.go) {
        const b = (this.go = document.createElement("button"));
        ((b.id = "tdgo"),
          (b.textContent = "Visit TARDIS"),
          (b.onclick = () => this.enter()),
          document.body.appendChild(b));
      }
      ((this.go.hidden = !1), cs({ n: "TARDIS", s: "A police box \u00b7 on sensors" }));
    }
  },
};
