var BAYS = [];
function cutMoulded(hull, ix, sh) {
  const lo = [1e9, 1e9, 1e9],
    hi = [-1e9, -1e9, -1e9];
  for (let k = 0; k < sh.count; k++)
    [sh.getX(k), sh.getY(k), sh.getZ(k)].forEach((v, a) => {
      lo[a] = Math.min(lo[a], v);
      hi[a] = Math.max(hi[a], v);
    });
  const mid = lo.map((v, a) => (v + hi[a]) / 2),
    E = 0.08,
    cell = new Map(),
    key = (x, y, z) => Math.floor(x / E) + "," + Math.floor(y / E) + "," + Math.floor(z / E);
  for (let k = 0; k < sh.count; k++) {
    const q = [sh.getX(k) - mid[0], sh.getY(k) - mid[1], sh.getZ(k) - mid[2]],
      id = key(...q);
    (cell.get(id) || cell.set(id, []).get(id)).push(q);
  }
  const on = new Int8Array(hull.count);
  const test = (v) => {
    if (on[v]) return on[v] > 0;
    let hit = !1;
    for (const c of [
      [0, 13.78, 5.8],
      [-17.42, 18.33, 65.73],
    ]) {
      const rx = -hull.getX(v) - c[0],
        ry = hull.getZ(v) - c[1],
        rz = hull.getY(v) + 95.5 - c[2];
      if (Math.abs(rx) > 8 || Math.abs(rz) > 8 || Math.abs(ry) > 3) continue;
      const x = -rz,
        y = ry,
        z = rx;
      for (let i = -1; i < 2 && !hit; i++)
        for (let j = -1; j < 2 && !hit; j++)
          for (let l = -1; l < 2 && !hit; l++) {
            const b = cell.get(key(x + i * E, y + j * E, z + l * E));
            b && b.some((q) => Math.hypot(q[0] - x, q[1] - y, q[2] - z) < E) && (hit = !0);
          }
    }
    on[v] = hit ? 1 : -1;
    return hit;
  };
  const out = [];
  for (let f = 0; f < ix.length; f += 3)
    (test(ix[f]) && test(ix[f + 1]) && test(ix[f + 2])) || out.push(ix[f], ix[f + 1], ix[f + 2]);
  window.__cut = (ix.length - out.length) / 3;
  return out;
}
var FX = {
  shield: null,
  hits: [],
  em: [],
  pool: [],
  t: 0,
  C: [0, 10, 0],
  R: [158, 62, 200],
  init() {
    const u = {
      h: { value: Array.from({ length: 10 }, () => new rt(0, 0, 0, 9)) },
      C: { value: ve(...this.C) },
      R: { value: ve(...this.R) },
    };
    const m = new $e(
      new Xt(1, 96, 64),
      new nt({
        uniforms: u,
        transparent: !0,
        depthWrite: !1,
        blending: Nn,
        side: qt,
        vertexShader:
          "uniform vec3 C,R;varying vec3 p,n,v;void main(){p=C+position*R;n=normalize(mat3(modelMatrix)*(position/R));vec4 w=modelMatrix*vec4(position,1.);v=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
        fragmentShader:
          "uniform vec4 h[10];varying vec3 p,n,v;void main(){float a=0.,g=0.;for(int k=0;k<10;k++){float age=h[k].w;if(age<1.2){float d=distance(p,h[k].xyz),f=1.-age/1.2;float x=(d-age*75.)/3.5,y=(d-age*45.)/2.5;a+=(exp(-x*x)+.5*exp(-y*y))*f*f*smoothstep(95.,20.,d);g+=exp(-d/11.)*max(1.-age*2.2,0.);a+=f*.05*exp(-d/50.);}}float cell=.65+.35*sin(p.x*.55)*sin(p.z*.32+p.x*.3)*sin(p.z*.32-p.x*.3);float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);float al=(a*cell*(.7+rim)+g*1.1)*.65;gl_FragColor=vec4(mix(vec3(.2,.5,1.),vec3(.85,.95,1.),clamp(g,0.,1.))*1.8,clamp(al,0.,.9));}",
      }),
    );
    m.scale.set(...this.R);
    m.position.set(...this.C);
    m.userData.fx = !0;
    m.visible = !1;
    m.frustumCulled = !1;
    zt.add(m);
    this.shield = m;
  },
  aim(from) {
    const p = DM.spot();
    if (!(DM.shield >= 3)) return p;
    const C = this.C,
      R = this.R,
      o = [(from.x - C[0]) / R[0], (from.y - C[1]) / R[1], (from.z - C[2]) / R[2]],
      e = [(p.x - C[0]) / R[0], (p.y - C[1]) / R[1], (p.z - C[2]) / R[2]],
      d = e.map((v, k) => v - o[k]);
    const a = d[0] * d[0] + d[1] * d[1] + d[2] * d[2],
      b = 2 * (o[0] * d[0] + o[1] * d[1] + o[2] * d[2]),
      c = o[0] * o[0] + o[1] * o[1] + o[2] * o[2] - 1;
    if (c > 0) {
      const q = b * b - 4 * a * c;
      if (q > 0) {
        const t = (-b - Math.sqrt(q)) / (2 * a);
        if (t > 0 && t < 1) return from.clone().lerp(p, t);
      }
    }
    const l = Math.hypot(...e) || 1;
    return ve(C[0] + (e[0] / l) * R[0], C[1] + (e[1] / l) * R[1], C[2] + (e[2] / l) * R[2]);
  },
  ripple(p) {
    this.shield || this.init();
    const h = this.shield.material.uniforms.h.value;
    let k = 0;
    for (let i = 1; i < h.length; i++) h[i].w > h[k].w && (k = i);
    h[k].set(p.x, p.y, p.z, 0);
  },
  sprite() {
    let s = this.pool.find((s) => !s.userData.used);
    if (!s) {
      s = rc(new Ce(1, 1, 1), 1, 1, 1);
      s.userData.fx = !0;
      zt.add(s);
      this.pool.push(s);
    }
    s.userData.used = !0;
    s.visible = !0;
    return s;
  },
  put(x, y, z, size, r, g, b, op, tall) {
    const s = this.sprite();
    s.position.set(x, y, z);
    s.scale.set(size, size * (tall || 1), 1);
    s.material.color.setRGB(r, g, b);
    s.material.opacity = op;
  },
  tick(dt) {
    this.shield || this.init();
    this.t += dt;
    const t = this.t;
    let live = !1;
    for (const h of this.shield.material.uniforms.h.value) h.w < 1.2 && ((h.w += dt), (live = !0));
    this.shield.visible = live && DOOM.state !== 2;
    for (const s of this.pool) ((s.visible = !1), (s.userData.used = !1));
    if (DOOM.state === 2 || DM.shield === null) return void (this.em.length = 0);
    const hull = DM.hull,
      want = hull < 70 ? Math.min(12, Math.ceil((70 - hull) / 5)) : 0;
    while (this.em.length < want) {
      const p = DM.spot();
      this.em.push({
        p,
        gas: this.em.length % 3 === 1,
        o: Math.random() * 9,
        dir: ve(Math.random() - 0.5, 0.9, Math.random() - 0.5).normalize(),
      });
    }
    this.em.length > want && (this.em.length = want);
    for (const e of this.em) {
      const p = e.p,
        T = t + e.o;
      if (e.gas) {
        for (let k = 0; k < 9; k++) {
          const q = (T * 0.9 + k / 9) % 1,
            L = q * 34,
            j = Math.sin(T * 7 + k * 5) * q * 3;
          this.put(
            p.x + e.dir.x * L + j,
            p.y + e.dir.y * L,
            p.z + e.dir.z * L - q * q * 14,
            2 + q * 11,
            0.55,
            0.7,
            0.9,
            0.38 * (1 - q),
          );
        }
      } else {
        this.put(
          p.x,
          p.y + 1.5,
          p.z,
          13 + Math.sin(T * 23) * 2,
          2.6,
          0.8,
          0.15,
          0.5 + 0.2 * Math.sin(T * 31),
        );
        for (let k = 0; k < 6; k++) {
          const q = (T * 1.3 + k / 6) % 1;
          this.put(
            p.x + Math.sin(T * 5 + k * 2.4) * 2.2 * (1 - q),
            p.y + 1 + q * 11,
            p.z + Math.cos(T * 4 + k * 3.1) * 2.2 * (1 - q),
            6 * (1 - q) + 1.5,
            3.5,
            1.4 * (1 - q) + 0.25,
            0.15,
            0.85 * (1 - q),
            1.3,
          );
        }
      }
    }
  },
};
var SH = {
  fly: { value: 0 },
  engine(g) {
    if (this.eg) return this.eg;
    const T = window.NEWFX.THR,
      bin = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer,
      q = new Int16Array(bin(T.p)),
      P = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) P[i] = q[i] / 8e3;
    const e = new g.constructor(),
      At = g.attributes.position.constructor;
    e.setAttribute("position", new At(P, 3));
    e.setIndex(new yt(new Uint16Array(bin(T.i)), 1));
    e.computeVertexNormals();
    return (this.eg = e);
  },
  deco(g) {
    const d = new ft(),
      P = g.attributes.position,
      I = g.index ? g.index.array : null,
      N = I ? I.length : P.count,
      glass = [],
      nor = [],
      A = ve(0, 0, 0),
      B = ve(0, 0, 0),
      C = ve(0, 0, 0),
      n = ve(0, 0, 0),
      m = ve(0, 0, 0);
    for (let f = 0; f < N; f += 3) {
      A.fromBufferAttribute(P, I ? I[f] : f);
      B.fromBufferAttribute(P, I ? I[f + 1] : f + 1);
      C.fromBufferAttribute(P, I ? I[f + 2] : f + 2);
      n.copy(C).sub(B).cross(m.copy(A).sub(B)).normalize();
      m.copy(A)
        .add(B)
        .add(C)
        .multiplyScalar(1 / 3);
      if (
        n.x * 0.85 + n.y * 0.53 > 0.995 &&
        m.x > 5.45 &&
        m.x < 6.35 &&
        Math.abs(m.z) < 1.8 &&
        m.y > -0.87 &&
        m.y < 0.25
      )
        for (const v of [A, B, C])
          (glass.push(v.x + n.x * 0.025, v.y + n.y * 0.025, v.z), nor.push(n.x, n.y, n.z));
    }
    const gg = new g.constructor(),
      At = P.constructor;
    const F = (a) => new At(new Float32Array(a), 3);
    gg.setAttribute("position", F(glass));
    gg.setAttribute("normal", F(nor));
    d.add(
      new $e(
        gg,
        new nt({
          side: qt,
          uniforms: { uTime: Lt.time },
          vertexShader:
            "varying vec3 o,n,v;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
          fragmentShader: `varying vec3 o,n,v;uniform float uTime;
void main(){vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);float fr=pow(1.-abs(dot(N,V)),3.);
float h=clamp((o.y+.8)/.98,0.,1.),z=o.z;
vec3 c=mix(vec3(.012,.05,.085),vec3(.03,.12,.2),h);
c+=vec3(.5,.26,.08)*pow(1.-h,3.)*.55;
c+=vec3(.2,.9,1.)*step(.86,fract(z*2.3))*step(abs(h-.2),.05)*.5;
c+=mix(vec3(.05,.09,.16),vec3(.35,.55,.85),smoothstep(-.4,.9,R.y))*(.3+fr);
float s=o.z*.55+h*.9;c+=vec3(.55,.75,1.)*(smoothstep(.09,0.,abs(fract(s*.62)-.35))*.22+smoothstep(.03,0.,abs(fract(s*.62)-.52))*.18);
c+=vec3(1.,.95,.85)*pow(max(dot(R,normalize(vec3(.4,.6,-.3))),0.),60.)*1.6;
float edge=smoothstep(1.62,1.72,abs(o.z));c=mix(c,vec3(.02),edge);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
        }),
      ),
    );
    {
      const tubes = [
          [-0.24, 2.41, 0.42, -2.33],
          [-0.53, 3.32, 0.42, -3.02],
          [-0.82, 4.33, 0.23, -3.6],
          [-0.98, 4.85, 0.23, -3.84],
        ],
        v = [],
        nm = [];
      for (let f = 0; f < N; f += 3) {
        const t = [0, 1, 2].map((k) => ve(0, 0, 0).fromBufferAttribute(P, I ? I[f + k] : f + k));
        m.copy(t[0])
          .add(t[1])
          .add(t[2])
          .multiplyScalar(1 / 3);
        n.copy(t[2]).sub(t[1]).cross(B.copy(t[0]).sub(t[1])).normalize();
        for (const [y, z, r, cx] of tubes) {
          const Z = m.z < 0 ? -z : z;
          if (
            m.x < cx - 4.6 ||
            m.x > cx + 0.02 ||
            m.x < -6.45 ||
            !t.every((q) => Math.hypot(q.y - y, q.z - Z) < r + 0.035)
          )
            continue;
          const cap = n.x > 0.95 && m.x > cx - 0.06;
          if (!cap && !t.every((q) => Math.hypot(q.y - y, q.z - Z) > r - 0.06)) continue;
          for (const q of t) {
            const ry = q.y - y,
              rz = q.z - Z,
              l = Math.hypot(ry, rz) || 1;
            v.push(
              q.x + (cap ? 0.025 : 0),
              q.y + (cap ? 0 : (ry / l) * 0.02),
              q.z + (cap ? 0 : (rz / l) * 0.02),
            );
            nm.push(n.x, n.y, n.z);
          }
          break;
        }
      }
      const bg = new g.constructor();
      bg.setAttribute("position", F(v));
      bg.setAttribute("normal", F(nm));
      d.add(new $e(bg, new qn({ color: 328966, metalness: 0.35, roughness: 0.55, side: qt })));
      d.userData.black = v.length / 9;
    }
    const jet = (plume) =>
      new nt({
        transparent: !0,
        depthWrite: !1,
        blending: Nn,
        side: qt,
        uniforms: { uTime: Lt.time, fly: this.fly },
        vertexShader: plume
          ? "varying vec3 p,n,v;void main(){p=position;n=normalize(normalMatrix*normal/vec3(length(modelMatrix[0].xyz),1.,1.));vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;gl_Position=projectionMatrix*m;}"
          : "varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: plume
          ? "varying vec3 p,n,v;uniform float uTime,fly;void main(){float a=clamp(-p.x,0.,1.),core=pow(abs(dot(normalize(n),normalize(v))),2.);float al=core*(1.-a)*(1.-a)*(.85+.15*sin(uTime*40.+p.x*18.))*fly*step(p.x,0.);gl_FragColor=vec4(mix(vec3(1.6,2.6,4.),vec3(.2,.45,1.6),a),al);}"
          : "varying vec2 q;uniform float uTime;void main(){float r=length(q);float f=.93+.07*sin(uTime*23.+q.x*6.);vec3 c=mix(vec3(3.2,4.2,5.),vec3(.25,.7,2.6),smoothstep(.15,.8,r))*f;c*=1.-.45*smoothstep(.05,0.,abs(r-.55));gl_FragColor=vec4(c,1.-smoothstep(.93,1.,r));}",
      });
    const disc = jet(!1),
      tail = jet(!0),
      ball = new Xt(1, 20, 14);
    for (const [x, y, z, r] of [
      [-7.28, -0.78, 0, 1.27],
      [-7.21, -0.24, 2.41, 0.42],
      [-7.21, -0.24, -2.41, 0.42],
      [-7.21, -0.53, 3.32, 0.42],
      [-7.21, -0.53, -3.32, 0.42],
      [-6.77, -0.82, 4.33, 0.23],
      [-6.77, -0.82, -4.33, 0.23],
      [-6.7, -0.98, 4.85, 0.23],
      [-6.7, -0.98, -4.85, 0.23],
    ]) {
      const e = new $e(
          SH.engine(g),
          SH.metal || (SH.metal = new qn({ color: 9080729, metalness: 0.75, roughness: 0.42, side: qt })),
        ),
        x0 = x - r * 1.6;
      e.position.set(x0, y, z);
      e.scale.setScalar(r);
      e.castShadow = !0;
      d.add(e);
      const c = new $e(new Hs(r * 0.86, 32), disc);
      c.position.set(x0 + r * 0.3, y, z);
      c.rotation.y = -Math.PI / 2;
      c.userData.eng = [1, 1, 1];
      d.add(c);
      const p = new $e(ball, tail);
      p.position.set(x0 + r * 0.15, y, z);
      p.scale.set(r * 7, r * 0.85, r * 0.85);
      p.frustumCulled = !1;
      p.userData.eng = [r * 7, r * 0.85, r * 0.85];
      d.add(p);
      const halo = rc(new Ce(0.35, 0.8, 2.2), r * 4.2, r * 4.2, 0.55);
      halo.position.set(x0 - r * 0.2, y, z);
      halo.userData.eng = [r * 4.2, r * 4.2, 1];
      d.add(halo);
    }
    return d;
  },
};
