var ROCKDATA = {
  m: [
    [ASSET[31], ASSET[32], ASSET[33], ASSET[34]],
    [ASSET[35], ASSET[36], ASSET[37], ASSET[38]],
    [ASSET[39], ASSET[40], ASSET[41], ASSET[42]],
    [ASSET[43], ASSET[44], ASSET[45], ASSET[46]],
    [ASSET[47], ASSET[48], ASSET[49], ASSET[50]],
    [ASSET[51], ASSET[52], ASSET[53], ASSET[54]],
    [ASSET[55], ASSET[56], ASSET[57], ASSET[58]],
    [ASSET[59], ASSET[60], ASSET[61], ASSET[62]],
    [ASSET[63], ASSET[64], ASSET[65], ASSET[66]],
    [ASSET[67], ASSET[68], ASSET[69], ASSET[70]],
  ],
  map: ASSET[71],
  nrm: ASSET[72],
};
var ROCK = {
  geo: null,
  field: null,
  chunks: null,
  crack: null,
  prev: "cruise",
  on: Math.random() < 0.1,
  u: { time: { value: 0 }, op: { value: 1 } },
  init() {
    const L = new Yr(),
      map = L.load(ROCKDATA.map),
      nrm = L.load(ROCKDATA.nrm);
    map.colorSpace = Nt;
    map.flipY = nrm.flipY = !1;
    const arr = (s, T) => new T(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer);
    this.geo = ROCKDATA.m.map(([p, n, t, i]) => {
      const g = new at();
      g.setAttribute("position", new yt(arr(p, Float32Array), 3));
      g.setAttribute("normal", new yt(arr(n, Float32Array), 3));
      g.setAttribute("uv", new yt(arr(t, Float32Array), 2));
      g.setIndex(new yt(arr(i, Uint16Array), 1));
      return g;
    });
    this.mat = new qn({ map, normalMap: nrm, roughness: 0.95, metalness: 0 });
    this.hot = this.mat.clone();
    this.hot.emissive = new Ce(1, 0.3, 0.05);
    this.hot.emissiveIntensity = 0.9;
  },
  rock(mat) {
    const m = new $e(this.geo[(Math.random() * this.geo.length) | 0], mat);
    m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    m.userData.fx = !0;
    m.userData.w = (Math.random() - 0.5) * 0.8;
    return m;
  },
  /* a fresh roll: maybe a field, and never the same one twice */
  roll() {
    this.on = Math.random() < EMPTY_CHANCE;
    this.field && (Jt.remove(this.field), (this.field = null));
  },
  /* a belt drifting past, clear of the ship */
  belt() {
    this.field = new ft();
    for (let k = 0, n = (30 + Math.random() * 80) | 0; k < n; k++) {
      const m = this.rock(this.mat),
        a = Math.random() * 6.28,
        r = 130 + Math.random() * 420;
      m.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.35, Math.random() * 1400 - 700);
      m.scale.setScalar(k % 12 ? 2 + Math.random() * 7 : 14 + Math.random() * 16);
      this.field.add(m);
    }
    Jt.add(this.field);
  },
  /* glowing fractures laid over a planet */
  skin() {
    const c = new $e(
      new Xt(1, 96, 64),
      new nt({
        transparent: !0,
        depthWrite: !1,
        uniforms: { time: this.u.time, op: this.u.op, pull: { value: ve(0, 0, -1) } },
        vertexShader:
          "varying vec3 o,n;void main(){o=position;n=normalize(mat3(modelMatrix)*position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `uniform float time,op;uniform vec3 pull;varying vec3 o,n;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float v(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+1.),f.x),f.y),f.z);}
void main(){vec3 p=o*3.5;p+=vec3(v(p*3.),v(p*3.+5.),v(p*3.+9.))*.5;
float side=smoothstep(-.4,1.,dot(n,pull)),d=abs(v(p)-.5),d2=abs(v(p*2.7+3.)-.5),w=.012+.05*side*side;
float core=max(1.-smoothstep(0.,w,d),(1.-smoothstep(0.,w*.6,d2))*side),edge=1.-smoothstep(w,w*3.5,d);
float melt=smoothstep(.55,1.,side+v(p*2.)*.4-.2),beat=.8+.2*sin(time*2.+v(p)*12.);
vec3 col=mix(vec3(.04,.01,0.),mix(vec3(2.2,.45,.05),vec3(5.,2.6,.7),core*side)*beat,max(core,melt*.8));
gl_FragColor=vec4(col,max(max(core,melt*.8),edge*.75)*op);}`,
      }),
    );
    c.userData.fx = !0;
    Jt.add(c);
    return c;
  },
  planet() {
    const root = Zt.key === "original" ? pi : Zt.group;
    if (!root || !PW.visible || !root.visible) return null;
    let max = 0;
    const list = [];
    root.traverse((m) => {
      const r = m.isMesh && m.geometry.parameters && m.geometry.parameters.radius;
      r && m.geometry.type === "SphereGeometry" && (list.push([m, r]), (max = Math.max(max, r)));
    });
    const hit = list.filter((x) => x[1] > max * 0.9).sort((a, b) => a[1] - b[1])[0];
    if (!hit) return null;
    root.updateWorldMatrix(!0, !0);
    return { p: hit[0].getWorldPosition(ve(0, 0, 0)), r: hit[1] * hit[0].getWorldScale(ve(0, 0, 0)).x };
  },
  /* the planet is torn apart and its pieces spiral into the hole */
  tear(dt) {
    const P = BH.g && BH.g.visible && !EMPTY && this.planet();
    if (!P) {
      this.crack && ((this.crack.visible = !1), (this.chunks.visible = !1));
      return;
    }
    if (!this.crack) {
      this.crack = this.skin();
      this.chunks = new ft();
      for (let k = 0; k < 170; k++) {
        const m = this.rock(k % 3 ? this.hot : this.mat);
        m.userData.t = Math.random();
        m.userData.o = ve(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
        m.userData.s = k % 17 ? 0.008 + Math.random() * 0.025 : 0.06 + Math.random() * 0.08;
        this.chunks.add(m);
      }
      Jt.add(this.chunks);
    }
    const to = BH.g.position,
      dir = to.clone().sub(P.p).normalize(),
      side = ve(0, 1, 0).cross(dir).normalize(),
      up = dir.clone().cross(side),
      len = Math.min(to.distanceTo(P.p), P.r * 9);
    this.crack.visible = this.chunks.visible = !0;
    this.crack.position.copy(P.p);
    this.crack.scale.setScalar(P.r * 1.008);
    this.crack.material.uniforms.pull.value.copy(dir);
    for (const m of this.chunks.children) {
      const u = m.userData;
      u.t = (u.t + dt * (0.018 + u.t * 0.05)) % 1;
      const t = u.t,
        a = t * 9 + u.o.x * 6,
        wide = P.r * (0.75 * (1 - t) + 0.06);
      m.position
        .copy(P.p)
        .addScaledVector(dir, P.r * 0.9 + t * t * len)
        .addScaledVector(side, Math.cos(a) * wide * (0.4 + Math.abs(u.o.y)))
        .addScaledVector(up, Math.sin(a) * wide * (0.4 + Math.abs(u.o.z)));
      m.scale.setScalar(P.r * u.s * Math.min(1, t * 8) * (1 - t * t * 0.85));
      m.rotation.x += dt * u.w;
      m.rotation.y += dt * u.w;
    }
  },
  tick(dt) {
    this.geo || this.init();
    this.u.time.value += dt;
    const f = Lt.ftl.value;
    this.u.op.value = Math.max(0, 1 - f * 2);
    const solar = gt === "skim" || TOSTAR !== null || !!TR.sun;
    ((this.prev === "ftl" && _t === "cruise") || (this.solar && !solar)) && this.roll();
    this.prev = _t;
    this.solar = solar;
    solar && (this.on = !1);
    const show = this.on && !solar && !EMPTY && f < 0.3 && gt === "cruise" && !DOOM.state;
    show && !this.field && this.belt();
    if (this.field && (this.field.visible = show))
      for (const m of this.field.children) {
        m.position.z += dt * 14;
        m.position.z > 700 && (m.position.z -= 1400);
        m.rotation.x += dt * m.userData.w;
        m.rotation.y += dt * m.userData.w * 0.6;
      }
    this.tear(dt);
  },
};
setTimeout(() => {
  const b = document.createElement("button");
  b.id = "bRock";
  b.textContent = "Asteroid field";
  b.onclick = () => (ROCK.on = !ROCK.on);
  (
    [...document.querySelectorAll("#ui .grp")]
      .find((g) => g.firstChild.textContent.startsWith("Dev"))
      ?.querySelector(".pan") || Ae("ui")
  ).appendChild(b);
}, 0);
