/* ---- Easter egg: Red Dwarf, orbiting a planet deep in the galaxy. Alt+X shows it (debug). ---- */
/* Red Dwarf and the TARDIS each hold their own spot in the galaxy, well away from Destiny and from
   each other, drift a little round it, and move on to a new one after a while. */
/* ship's log: what happened and when, newest first, read in the ship database */
function shipLog(text) {
  const list = nn.get("shipLog", []);
  if (list[0] && list[0].text === text && Date.now() - list[0].when < 6e4) return;
  nn.set("shipLog", [{ when: Date.now(), text }, ...list].slice(0, 200));
}
var WANDER = {
  HOLD: 20 * 6e4,
  /* sensors get a fresh, slightly rough fix this often; between fixes the map shows the old one */
  PING: 8 * 6e4,
  CATCH: 0.14,
  seen: {},
  ping(id, here) {
    const [x, y] = this.get(id, here),
      r = here ? 0 : Math.random() * 0.07,
      a = Math.random() * 6.2832,
      v = { x: x + r * Math.cos(a), y: y + r * Math.sin(a), t: Date.now() };
    this.seen[id] = v;
    nn.set(id + "Seen", v);
    return v;
  },
  contact(id) {
    const o = id === "rd" ? RD : TD,
      here = o.here || o.aboard;
    let v = this.seen[id] || (this.seen[id] = nn.get(id + "Seen", null));
    /* a fix never moves while a jump is set on it */
    if (!v || here || (Date.now() - v.t > this.PING && !this.chased(id))) v = this.ping(id, here);
    return [v.x, v.y];
  },
  age(id) {
    this.contact(id);
    const m = Math.floor((Date.now() - this.seen[id].t) / 6e4);
    return m < 1 ? "just now" : m + " min ago";
  },
  /* the end of a chase: found only if the fix was still good */
  chase(id) {
    if (NAV.gap(NAV.pos(), (id === "rd" ? RD : TD).pos()) < this.CATCH) return !0;
    this.ping(id);
    const name = id === "rd" ? "Red Dwarf" : "the TARDIS";
    shipLog("Lost " + name + ": nothing at the last known position");
    setTimeout(() => (Ae("status").textContent = "No sign of " + name + ". Sensors have a newer trace"), 1500);
    return !1;
  },
  s: {},
  chased(id) {
    const n = NAV.s,
      f = n && n.flight;
    return !!n && (n.queue.includes(id) || !!(f && (f.rd === id || (id === "rd" && f.rd === !0))));
  },
  pick(id, last) {
    const other = this.s[id === "rd" ? "td" : "rd"] || nn.get(id === "rd" ? "tdSpot" : "rdSpot", null),
      avoid = [[NAV.pos(), 0.4]];
    other && avoid.push([[other.x, other.y], 0.45]);
    last && avoid.push([last, 0.45]);
    let best = null,
      score = -1;
    for (let n = 0; n < 80 && score < 1; n++) {
      const r = 0.12 + 0.78 * Math.sqrt(Math.random()),
        a = Math.random() * 6.2832,
        c = [r * Math.cos(a), r * Math.sin(a)],
        q = Math.min(...avoid.map(([p, d]) => NAV.gap(c, p) / d));
      q > score && ((score = q), (best = c));
    }
    return best;
  },
  set(id, [x, y]) {
    const v = (this.s[id] = { x, y, t: Date.now(), p: Math.random() * 6.2832 });
    nn.set(id + "Spot", v);
    return v;
  },
  move(id) {
    const v = this.s[id];
    this.set(id, this.pick(id, v && [v.x, v.y]));
  },
  get(id, here) {
    let v = this.s[id] || (this.s[id] = nn.get(id + "Spot", null));
    /* Red Dwarf starts 60% of the way into the galaxy */
    if (!v) v = this.set(id, id === "rd" ? Qx(0.6) : this.pick(id));
    else if (Date.now() - v.t > this.HOLD && !here && !this.chased(id))
      v = this.set(id, this.pick(id, [v.x, v.y]));
    const a = (Date.now() - v.t) / 6e5 + v.p;
    return [v.x + 0.025 * Math.cos(a), v.y + 0.025 * Math.sin(a)];
  },
};
var RD = {
  m: null,
  loading: !1,
  here: !1,
  aboard: !1,
  a: Math.random() * 6.28,
  found: !1,
  told: !1,
  mode: "tour",
  shot: 0,
  t: 0,
  free: { yaw: 0.9, pitch: 0.18, dist: 1150 },
  bug: null,
  out: !1,
  docked: !0,
  path: [],
  bt: 0,
  pilot: !1,
  keys: {},
  view: 0,
  p: null,
  v: 0,
  yaw: 0,
  pitch: 0,
  roll: 0,
  cq: null,
  grid: null,
  /* her own path, in galaxy-map coordinates: starts at the 60% mark and laps the centre once per galaxy, home or away */
  pos() {
    return WANDER.get("rd", this.here || this.aboard);
  },
  /* rolled each time Destiny drops out of FTL: near her path is likely, anywhere else is a long shot */
  odds() {
    const d = NAV.gap(NAV.pos(), this.pos());
    return Math.max(0.04, 0.9 * Math.exp(-((d / 0.16) ** 2)));
  },
  meet(sought) {
    /* Destiny is leaving her behind: she moves on */
    this.here && !sought && WANDER.move("rd");
    sought = sought && WANDER.chase("rd");
    ((this.here = ec().phase !== "coast" && (!!sought || Math.random() < this.odds())),
      (this.told = !1),
      nn.set("rdHere", this.here ? 1 : 0),
      this.here && shipLog("Red Dwarf sighted alongside"),
      (this.a = Math.random() * 6.28));
  },
  async load() {
    if (this.m || this.loading) return;
    this.loading = !0;
    const D = window.RDWARF,
      buf = await new Response(
        new Blob([Uint8Array.from(atob(D.d), (c) => c.charCodeAt(0))])
          .stream()
          .pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
    const q = new Uint16Array(buf, 0, D.nv * 3),
      at_ = Math.ceil((D.nv * 6) / 4) * 4,
      P = new Float32Array(D.nv * 3),
      C = new Float32Array(D.nv * 3),
      col = new Uint8Array(buf, at_ + D.ni * 4, D.nv * 3);
    for (let i = 0; i < P.length; i++)
      ((P[i] = q[i] * D.s - (D.ext[i % 3] * D.s) / 2), (C[i] = (col[i] / 255) ** 2 * 0.42));
    const g = new at();
    (g.setAttribute("position", new yt(P, 3)),
      g.setAttribute("color", new yt(C, 3)),
      g.setIndex(
        new yt(
          (() => {
            const all = new Uint32Array(buf.slice(at_, at_ + D.ni * 4)),
              keep = [],
              toy = (i) =>
                P[i * 3] > 68 &&
                P[i * 3] < 82 &&
                P[i * 3 + 1] > 97 &&
                P[i * 3 + 1] < 110 &&
                P[i * 3 + 2] > -41 &&
                P[i * 3 + 2] < -26,
              dome = (...v) =>
                v.every(
                  (i) => Math.hypot(P[i * 3] + 27.7, P[i * 3 + 2] + 324.1) < 4.8 && P[i * 3 + 1] > 91,
                ) && v.some((i) => P[i * 3 + 1] > 91.4);
            for (let i = 0; i < all.length; i += 3)
              (toy(all[i]) && toy(all[i + 1]) && toy(all[i + 2])) ||
                dome(all[i], all[i + 1], all[i + 2]) ||
                keep.push(all[i], all[i + 1], all[i + 2]);
            return new Uint32Array(keep);
          })(),
          1,
        ),
      ),
      g.computeBoundingSphere(),
      g.setAttribute("rock", new yt(this.rockMask(q, g.index.array, D.nv), 1)));
    ((this.m = new $e(
      g,
      new qn({
        vertexColors: !0,
        metalness: 0.3,
        roughness: 0.62,
        flatShading: !0,
        emissive: new Ce(0.018, 0.004, 0.003),
        side: qt,
      }),
    )),
      (this.m.visible = !1),
      (this.m.userData.fx = !0),
      this.paint(this.m.material),
      this.bay(),
      this.m.add(obsDeck()),
      this.engines(),
      Jt.add(this.m));
  },
  /* dark, pitted regolith for the asteroid: R = colour, G = height; tiles seamlessly */
  rockTex() {
    const N = 1024,
      cv = document.createElement("canvas");
    cv.width = cv.height = N;
    const cx = cv.getContext("2d"),
      img = cx.createImageData(N, N),
      H = new Float32Array(N * N);
    let seed = 7;
    const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const [n, amp] of [
      [4, 0.32],
      [8, 0.2],
      [16, 0.12],
      [32, 0.08],
      [64, 0.05],
      [128, 0.035],
      [256, 0.025],
    ]) {
      const g = Array.from({ length: n * n }, R);
      for (let y = 0; y < N; y++) {
        const fy = (y * n) / N,
          iy = fy | 0,
          v = (fy - iy) ** 2 * (3 - 2 * (fy - iy)),
          r0 = iy * n,
          r1 = ((iy + 1) % n) * n;
        for (let x = 0; x < N; x++) {
          const fx = (x * n) / N,
            ix = fx | 0,
            u = (fx - ix) ** 2 * (3 - 2 * (fx - ix)),
            j = (ix + 1) % n,
            a = g[r0 + ix] + (g[r0 + j] - g[r0 + ix]) * u,
            b = g[r1 + ix] + (g[r1 + j] - g[r1 + ix]) * u;
          H[y * N + x] += (a + (b - a) * v) * amp;
        }
      }
    }
    const stamp = (count, r0, r1, f) => {
      for (let k = 0; k < count; k++) {
        const px = R() * N,
          py = R() * N,
          r = r0 + (r1 - r0) * R() ** 3,
          m = Math.ceil(r * 1.4),
          p = R() * 6.28;
        for (let y = -m; y <= m; y++)
          for (let x = -m; x <= m; x++) {
            const d =
                Math.hypot(x, y) /
                (r *
                  (1 +
                    0.09 * Math.sin(Math.atan2(y, x) * 2 + p * 3) +
                    0.07 * Math.sin(Math.atan2(y, x) * 3 + p) +
                    0.07 * Math.sin(Math.atan2(y, x) * 5 + p * 2))),
              i = (((py + y + N) % N) | 0) * N + (((px + x + N) % N) | 0);
            d < 1.4 && (H[i] += f(d, r));
          }
      }
    };
    stamp(
      70,
      10,
      70,
      (d, r) =>
        ((d < 1 ? (d * d - 1) * 0.8 + 0.25 * d ** 6 : 0.25 * Math.max(0, 1 - (d - 1) / 0.4) ** 2) * r) / 260,
    ); /* craters */
    stamp(260, 4, 30, (d, r) => (d < 1 ? (Math.sqrt(1 - d * d) * r) / 170 : 0)); /* boulders */
    stamp(5000, 1, 4, (d, r) => (d < 1 ? ((1 - d * d) * r) / 90 : 0)); /* grit */
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const i = y * N + x,
          h = H[i],
          slope = h - H[((y + N - 3) % N) * N + ((x + N - 3) % N)],
          c = Math.max(
            0.04,
            Math.min(
              1,
              0.3 + (h - 0.45) * 0.55 + slope * 3.2 + (R() - 0.5) * 0.16 + (R() > 0.996 ? 0.35 : 0),
            ),
          );
        img.data.set([c * 255, Math.max(0, Math.min(1, h)) * 255, 0, 255], i * 4);
      }
    cx.putImageData(img, 0, 0);
    return cv;
  },
  /* marks the asteroid: the connected lump that holds the model's lowest point */
  rockMask(q, I, n) {
    const up = new Int32Array(n),
      first = new Map(),
      find = (i) => {
        while (up[i] !== i) i = up[i] = up[up[i]];
        return i;
      };
    let low = 0;
    for (let i = 0; i < n; i++) {
      const k = q[i * 3] * 4294967296 + q[i * 3 + 1] * 65536 + q[i * 3 + 2];
      first.has(k) ? (up[i] = first.get(k)) : (first.set(k, i), (up[i] = i));
      q[i * 3 + 1] < q[low * 3 + 1] && (low = i);
    }
    for (let f = 0; f < I.length; f += 3) {
      const a = find(I[f]);
      ((up[find(I[f + 1])] = a), (up[find(I[f + 2])] = a));
    }
    const r = find(low),
      out = new Float32Array(n);
    for (let i = 0; i < n; i++) out[i] = find(i) === r ? 1 : 0;
    return out;
  },
  /* rust-red panelling and rows of lit windows, painted by the shader; also cuts the hangar mouth */
  paint(mat) {
    ((mat.flatShading = !0),
      mat.emissive.setRGB(0.004, 0.001, 0.001),
      (mat.onBeforeCompile = (sh) => {
        const tex =
          this.tex ||
          (this.tex = Object.assign(new Xn(this.rockTex()), { wrapS: 1e3, wrapT: 1e3, anisotropy: 8 }));
        sh.uniforms.rockMap = { value: tex };
        sh.vertexShader =
          "attribute float rock;varying float vRock;varying vec3 vO;\n" +
          sh.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nvO=position;vRock=rock;",
          );
        sh.fragmentShader =
          `varying vec3 vO;varying float vRock;uniform sampler2D rockMap;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
` +
          sh.fragmentShader
            .replace(
              "#include <color_fragment>",
              `#include <color_fragment>
float hz=abs(vO.z-40.);float py=abs(vO.y-9.);if(abs(vO.x)>44.&&py<6.5&&hz<7.&&py+hz<11.)discard;
vec3 nn_=abs(normalize(cross(dFdx(vO),dFdy(vO))));
vec2 uv_=nn_.x>nn_.y&&nn_.x>nn_.z?vO.zy:(nn_.y>nn_.z?vO.zx:vO.xy);
vec3 lamp=vec3(0.);float rockH=0.;
if(vRock>.5){
 vec3 bw=pow(nn_,vec3(4.));bw/=bw.x+bw.y+bw.z;vec3 t=vO/48.;
 vec2 s=texture2D(rockMap,t.zy).rg*bw.x+texture2D(rockMap,t.zx).rg*bw.y+texture2D(rockMap,t.xy).rg*bw.z;
 float fine=texture2D(rockMap,(t.zy*bw.x+t.zx*bw.y+t.xy*bw.z)*4.7).r;
 diffuseColor.rgb=vec3(.93,.97,1.)*pow(s.r,1.7)*(.55+1.3*fine)*.42;rockH=s.g;
}else if(diffuseColor.r>diffuseColor.g*2.2){
 vec2 big=uv_/vec2(17.,11.),sm=uv_/vec2(5.3,3.7);
 float tone=.55+.7*h21(floor(big))+.25*(h21(floor(sm)+7.)-.5);
 vec2 e=abs(fract(big)-.5),fw=fwidth(big);float seam=max(smoothstep(.47-fw.x,.5,e.x),smoothstep(.45-fw.y,.5,e.y))*clamp(1.-max(fw.x,fw.y)*4.,0.,1.);
 float grime=h21(floor(uv_/vec2(1.3,9.))+3.);
 vec3 rust=mix(vec3(.15,.036,.017),vec3(.21,.075,.03),h21(floor(big)+19.));
 diffuseColor.rgb=rust*tone*(1.-.6*seam)*(.85+.3*grime);
 if(nn_.z<.75){
  vec2 w=uv_/vec2(3.1,4.3),id=floor(w),f=fract(w),ww=fwidth(w);
  float block=step(.7,h21(floor(vec2(uv_.x/31.,id.y/4.))+31.)),on=step(.42,h21(id+11.));
  float sharp=step(.14,f.x)*step(f.x,.8)*step(.34,f.y)*step(f.y,.68);
  float m=mix(sharp*on,.11,clamp(max(ww.x,ww.y)*1.6-.3,0.,1.))*block;
  lamp=mix(vec3(1.,.62,.26),vec3(.95,.93,.82),h21(id+5.))*m*1.15;
  diffuseColor.rgb*=1.-.7*m;
 }
}`,
            )
            .replace(
              "#include <normal_fragment_maps>",
              `#include <normal_fragment_maps>
if(vRock>.5){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
 normal=normalize(abs(det)*normal-sign(det)*(dFdx(rockH)*r1+dFdy(rockH)*r2)*7.);}`,
            )
            .replace(
              "#include <emissivemap_fragment>",
              `#include <emissivemap_fragment>
totalEmissiveRadiance+=lamp;`,
            );
      }),
      (mat.customProgramCacheKey = () => "rd-hull-rock"),
      (mat.needsUpdate = !0));
  },
  /* matching hangars, port and starboard: small cut-cornered bays set into the middle band */
  bay() {
    const g = new ft(),
      std = (c, e) => new qn({ color: c, metalness: 0.3, roughness: 0.7, emissive: e || new Ce(0, 0, 0) }),
      wall = std(5921370, new Ce(0.055, 0.058, 0.05)),
      deck = std(3092271, new Ce(0.02, 0.02, 0.018)),
      frame = std(5379598, new Ce(0.012, 0.004, 0.002)),
      lit = std(16777215, new Ce(1.25, 1.2, 1.05)),
      warn = std(0, new Ce(0.9, 0.55, 0.06)),
      dark = std(1315860),
      box = (mat, sx, sy, sz, x, y, z, rx) => {
        const m = new $e(new oi(sx, sy, sz), mat);
        return (m.position.set(x, y, z), rx && (m.rotation.x = rx), g.add(m), m);
      };
    const S = [
      [7, 4],
      [4.5, 6.5],
      [-4.5, 6.5],
      [-7, 4],
      [-7, -4],
      [-4.5, -6.5],
      [4.5, -6.5],
      [7, -4],
    ];
    for (const d of [-1, 1]) {
      /* -1 port, 1 starboard */
      S.forEach(([z1, y1], i) => {
        const [z2, y2] = S[(i + 1) % 8],
          dz = z2 - z1,
          dy = y2 - y1,
          L = Math.hypot(dz, dy),
          rx = -Math.atan2(dy, dz),
          z = 40 + (z1 + z2) / 2,
          y = 9 + (y1 + y2) / 2,
          sg = Math.sign(-dy * (z1 + z2) + dz * (y1 + y2)) || 1,
          nz = (-dy / L) * sg,
          ny = (dz / L) * sg,
          out = (t) => [y + ny * t, z + nz * t];
        box(dy === 0 && y < 9 ? deck : wall, 38, 1.6, L + 0.7, d * 64, ...out(0.8), rx); /* bay lining */
        box(frame, 8, 2.4, L + 2.2, d * 83.5, ...out(1.2), rx); /* mouth frame */
        box(warn, 0.4, 0.4, L + 0.2, d * 87.6, ...out(0.2), rx); /* edge lights */
        for (const x of [60, 74]) box(dark, 1.2, 0.5, L, d * x, ...out(-0.1), rx);
      }); /* ribs */
      (box(wall, 2, 14, 15, d * 44, 9, 40),
        box(dark, 1, 9, 6, d * 45.2, 7, 40),
        box(lit, 0.4, 0.6, 5, d * 45.4, 13, 40)); /* back wall and door */
      for (const z of [37.5, 42.5]) box(lit, 28, 0.3, 0.8, d * 65, 15.3, z);
      for (const z of [36, 44]) box(warn, 36, 0.15, 0.25, d * 65, 2.6, z);
      for (const z of [38, 40, 42]) box(warn, 0.4, 0.15, 1, d * 81, 2.6, z);
    }
    (g.children.forEach((o) => (o.userData.fx = !0)), this.m.add(g));
  },
  /* the ten drive nozzles at the stern (model faces +z, so these point -z) */
  jet(plume) {
    return new nt({
      transparent: !0,
      depthWrite: !1,
      blending: Nn,
      side: qt,
      uniforms: { uTime: Lt.time },
      vertexShader: plume
        ? "varying vec3 p,n,v;void main(){p=position;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;gl_Position=projectionMatrix*m;}"
        : "varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: plume
        ? "varying vec3 p,n,v;uniform float uTime;void main(){float a=clamp(-p.z,0.,1.),core=pow(abs(dot(normalize(n),normalize(v))),2.);float al=core*(1.-a)*(1.-a)*(.85+.15*sin(uTime*30.+p.z*18.))*step(p.z,0.);gl_FragColor=vec4(mix(vec3(1.6,2.6,4.),vec3(.2,.45,1.6),a),al*.45);}"
        : "varying vec2 q;uniform float uTime;void main(){float r=length(q);float f=.93+.07*sin(uTime*19.+q.x*6.);gl_FragColor=vec4(mix(vec3(1.5,2.3,3.2),vec3(.12,.4,1.5),smoothstep(.15,.9,r))*f,1.-smoothstep(.9,1.,r));}",
    });
  },
  engines() {
    const ball = new Xt(1, 20, 14);
    const disc = this.jet(!1),
      tail = this.jet(!0);
    for (const [x, y, r] of [
      [-12.3, -0.9, 7.6],
      [-1.6, 27, 8.1],
      [1.5, -8.4, 7.9],
      [22.4, 8.3, 6.6],
      [5.3, 9.8, 8],
      [-22, 10.4, 6.7],
      [13.8, -3.9, 6],
      [-13.2, 21.1, 6.3],
      [13.9, 22.6, 6.5],
      [-6.9, 9.6, 6],
    ]) {
      const c = new $e(new Hs(r * 0.9, 32), disc);
      (c.position.set(x, y, -405.2), (c.rotation.y = Math.PI), this.m.add(c));
      const p = new $e(ball, tail);
      (p.position.set(x, y, -405),
        p.scale.set(r * 0.8, r * 0.8, r * 13),
        (p.frustumCulled = !1),
        this.m.add(p));
      const h = rc(new Ce(0.3, 0.7, 2), r * 3, r * 3, 0.14);
      (h.position.set(x, y, -409), this.m.add(h));
    }
    const big = rc(new Ce(0.15, 0.4, 1.4), 170, 170, 0.18);
    (big.position.set(0, 9, -418), this.m.add(big));
  },
  planet() {
    let r = 0;
    Zt.group &&
      Zt.group.traverse((o) => {
        const g = o.geometry && o.geometry.parameters;
        g && g.radius && (r = Math.max(r, g.radius * o.scale.x));
      });
    r = r ? r * Zt.group.scale.x : 2600;
    PW.updateMatrixWorld(!0);
    return { c: PW.localToWorld(pi.position.clone()), r: r * PW.scale.x };
  },
  normal() {
    return (
      _t === "cruise" &&
      gt === "cruise" &&
      !(TR.sun && TR.sun.mode !== "gone") &&
      (PW.visible || EMPTY) &&
      !DOOM.state
    );
  },
  credit() {
    if (this.found) return;
    this.found = !0;
    const s = document.createElement("span");
    s.innerHTML =
      ' · <a href="https://sketchfab.com/3d-models/red-dwarf-j-m-c-mining-ship-10000m-9da99fffc1be49d5bb9b2319323907c3" target="_blank" rel="noopener">Red Dwarf by Binkley-Spacetrucker</a> (CC BY)';
    Ae("credit").appendChild(s);
  },
  /* ---- Starbug ---- */
  HANGAR: [62, 7, 40],
  side: 1,
  inBay(q) {
    return Math.abs(q.x) > 44 && Math.abs(q.x) < 135 && q.y > 2 && q.y < 16 && q.z > 34 && q.z < 46;
  },
  async loadBug() {
    if (this.bug || this.loadingBug) return;
    this.loadingBug = !0;
    const D = window.STARBUG,
      buf = await new Response(
        new Blob([Uint8Array.from(atob(D.d), (c) => c.charCodeAt(0))])
          .stream()
          .pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
    const q = new Uint16Array(buf, 0, D.nv * 3),
      o = Math.ceil((D.nv * 6) / 4) * 4,
      col = new Uint8Array(buf, o + D.ni * 4, D.nv * 3),
      P = new Float32Array(D.nv * 3),
      C = new Float32Array(D.nv * 3);
    for (let i = 0; i < P.length; i++)
      ((P[i] = q[i] * D.s - (D.ext[i % 3] * D.s) / 2), (C[i] = (col[i] / 255) ** 2));
    const g = new at();
    (g.setAttribute("position", new yt(P, 3)),
      g.setAttribute("color", new yt(C, 3)),
      g.setIndex(new yt(new Uint32Array(buf.slice(o, o + D.ni * 4)), 1)),
      g.computeVertexNormals());
    const hull = new $e(
      g,
      new qn({
        vertexColors: !0,
        metalness: 0.3,
        roughness: 0.6,
        emissive: new Ce(0.008, 0.012, 0.006),
        side: qt,
      }),
    );
    hull.rotation.y = -Math.PI / 2;
    const inner = new ft();
    (inner.scale.setScalar(0.03), inner.add(hull), (this.flame = new ft()), inner.add(this.flame));
    const disc = this.jet(!1),
      tail = this.jet(!0),
      ball = new Xt(1, 20, 14);
    for (const x of [-66, 66]) {
      const c = new $e(new Hs(17, 32), disc);
      (c.position.set(x, 80, -189), (c.rotation.y = Math.PI), this.flame.add(c));
      const p = new $e(ball, tail);
      (p.position.set(x, 80, -188), p.scale.set(14, 14, 130), (p.frustumCulled = !1), this.flame.add(p));
      const h = rc(new Ce(0.2, 0.5, 1.5), 62, 62, 0.12);
      (h.position.set(x, 80, -200), this.flame.add(h));
    }
    const b = new ft();
    (b.add(inner), (b.visible = !1), (this.bug = b));
  },
  hangar() {
    const [x, y, z] = this.HANGAR;
    return ve(x * this.side, y, z);
  },
  patrol() {
    const t = this.bt * 0.07;
    return ve(Math.cos(t) * 240, 70 + Math.sin(t * 2) * 40, Math.sin(t) * 540);
  },
  launch() {
    if (!this.bug || !this.docked) return;
    ((this.out = !0),
      (this.docked = !1),
      (this.bt = this.side > 0 ? 0 : Math.PI / 0.07),
      (this.path = [ve(this.side * 66, 8, 40), ve(this.side * 150, 9, 40)]),
      this.cap("Starbug", "Launching from the hangar"),
      this.labels());
  },
  park() {
    const b = this.bug;
    ((this.pilot = !1),
      (this.out = !1),
      (this.docked = !0),
      (this.path = []),
      (this.keys = {}),
      b && (b.position.copy(this.hangar()), b.rotation.set(0, (this.side * Math.PI) / 2, 0)));
  },
  /* fly home around the hull and in through the hangar mouth */
  dock() {
    if (this.docked) return;
    const p = this.bug.position,
      w = [];
    ((this.pilot = !1), (this.keys = {}), (this.out = !1));
    const d = (this.side = p.x < 0 ? -1 : 1);
    if (!this.inBay(p)) {
      Math.abs(p.x) < 120 &&
        (p.y > 20 && Math.abs(p.z) < 420
          ? w.push(ve(p.x, 240, p.z), ve(d * 240, 240, p.z))
          : w.push(ve(d * 240, p.y, p.z)));
      w.push(ve(d * 175, 8, 40), ve(d * 110, 8, 40));
    }
    (w.push(ve(d * 62, 8, 40), this.hangar()),
      (this.path = w),
      this.cap("Starbug", "Returning to the hangar"),
      this.labels());
  },
  moveBug(dt) {
    const b = this.bug;
    if (!b) return;
    if (b.parent !== this.m) (this.m.add(b), this.park());
    const Q = b.quaternion.constructor,
      E = b.rotation.constructor,
      turn = (yaw, pitch) =>
        b.quaternion.slerp(new Q().setFromEuler(new E(pitch, yaw, 0, "YXZ")), Math.min(1, dt * 2.5));
    if (this.pilot) this.steer(dt);
    else if (this.docked) (b.position.copy(this.hangar()), turn((this.side * Math.PI) / 2, 0));
    else {
      const home = this.path.length,
        goal = home ? this.path[0] : ((this.bt += dt), this.patrol()),
        d = goal.clone().sub(b.position),
        L = d.length(),
        step = Math.min(
          L,
          (home ? Math.max(this.inBay(b.position) ? 14 : 30, Math.min(120, L)) : Math.max(60, L * 0.8)) * dt,
        );
      if (L > 0.01) {
        (d.divideScalar(L), b.position.addScaledVector(d, step));
        turn(
          Math.abs(d.x) + Math.abs(d.z) > 0.05 ? Math.atan2(d.x, d.z) : Math.PI / 2,
          -Math.asin(Math.max(-1, Math.min(1, d.y))) * 0.5,
        );
      }
      if (home && L < 1.5) {
        (this.path.shift(), !this.path.length && !this.out && ((this.docked = !0), this.labels()));
      }
    }
    ((b.visible = !(this.pilot && this.view === 1)),
      (this.flame.visible = !this.docked && (this.pilot || this.out || this.path.length > 1)));
  },
  take() {
    if (!this.bug) return;
    const b = this.bug;
    (this.docked && (b.position.copy(this.hangar()), b.rotation.set(0, (this.side * Math.PI) / 2, 0)),
      (this.v = this.docked ? 0 : 30),
      (this.docked = !1),
      (this.out = !0),
      (this.path = []),
      (this.pilot = !0),
      (this.view = 0),
      (this.keys = {}),
      (this.cq = null));
    const f = ve(0, 0, 1).applyQuaternion(b.quaternion);
    ((this.p = b.position.clone()),
      (this.yaw = Math.atan2(f.x, f.z)),
      (this.pitch = this.roll = 0),
      this.buildGrid(),
      this.say("You have Starbug. Arrows steer, Q and E roll, W and S speed, X stop."),
      this.labels());
  },
  release() {
    this.dock();
  },
  buildGrid() {
    if (this.grid) return;
    const G = (this.grid = new Map()),
      P = this.m.geometry.attributes.position,
      I = this.m.geometry.index,
      A = ve(0, 0, 0),
      B = ve(0, 0, 0),
      C = ve(0, 0, 0);
    for (let f = 0; f < I.count; f += 3) {
      (A.fromBufferAttribute(P, I.getX(f)),
        B.fromBufferAttribute(P, I.getX(f + 1)),
        C.fromBufferAttribute(P, I.getX(f + 2)));
      const s = Math.min(
        60,
        Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / 6)),
      );
      for (let i = 0; i <= s; i++)
        for (let j = 0; j <= s - i; j++) {
          const a = i / s,
            b = j / s,
            c = 1 - a - b,
            x = A.x * a + B.x * b + C.x * c,
            y = A.y * a + B.y * b + C.y * c,
            z = A.z * a + B.z * b + C.z * c,
            key = Math.floor(x / 8) * 4096 + Math.floor(z / 8),
            v = G.get(key);
          v ? (y < v[0] && (v[0] = y), y > v[1] && (v[1] = y)) : G.set(key, [y, y]);
        }
    }
  },
  solid(q) {
    if (this.inBay(q)) return null;
    let lo = 1e9,
      hi = -1e9;
    const x = Math.floor(q.x / 8),
      z = Math.floor(q.z / 8);
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++) {
        const v = this.grid.get((x + i) * 4096 + z + j);
        v &&
          q.y > v[0] - 7 &&
          q.y < v[1] + 7 &&
          ((lo = Math.min(lo, v[0] - 7)), (hi = Math.max(hi, v[1] + 7)));
      }
    return hi > lo ? [lo, hi] : null;
  },
  steer(dt) {
    const k = this.keys,
      on = (a, b) => (k[a] ? 1 : 0) - (k[b] ? 1 : 0),
      b = this.bug;
    this.v = k.x ? 0 : Math.max(-50, Math.min(200, this.v + on("w", "s") * dt * 80));
    ((this.yaw += on("arrowleft", "arrowright") * dt * 1.2),
      (this.pitch = Math.max(-1.4, Math.min(1.4, this.pitch + on("arrowup", "arrowdown") * dt * 0.9))),
      (this.roll += on("q", "e") * dt * 1.5));
    const c = Math.cos(this.pitch),
      f = ve(Math.sin(this.yaw) * c, Math.sin(this.pitch), Math.cos(this.yaw) * c),
      Q = b.quaternion.constructor,
      E = b.rotation.constructor;
    const q = this.p,
      n = Math.max(1, Math.ceil((Math.abs(this.v) * dt) / 4)),
      stp = f.clone().multiplyScalar((this.v * dt) / n),
      n_ = ve(0, 0, 0);
    let s = this.solid(q),
      hit = !1;
    s && ((q.y = s[1] - q.y < q.y - s[0] ? s[1] + 0.1 : s[0] - 0.1), (hit = !0));
    for (let i = 0; i < n; i++) {
      (n_.copy(q).add(stp), (s = this.solid(n_)));
      if (!s) {
        q.copy(n_);
        continue;
      }
      hit = !0;
      if (s[1] - q.y < 6 && !this.solid(n_.setY(s[1] + 0.1))) {
        q.copy(n_);
        continue;
      }
      n_.copy(q).add(stp).setY(q.y);
      if (!this.solid(n_)) {
        q.copy(n_);
        continue;
      }
      n_.copy(q).setY(q.y + stp.y);
      if (!this.solid(n_)) {
        (q.copy(n_), (this.v *= 0.9));
        continue;
      }
      this.v = 0;
      break;
    }
    ((this.bump = Math.max(0, (this.bump || 0) - dt)),
      hit && this.bump <= 0 && ((this.bump = 2.5), this.say("Hull contact")));
    (q.length() > 2500 && q.setLength(2500),
      b.position.copy(q),
      b.quaternion.setFromEuler(new E(-this.pitch, this.yaw, this.roll, "YXZ")),
      this.inBay(q) &&
        Math.abs(q.x) < 115 &&
        Math.sign(q.x) * f.x * this.v < -1 &&
        (this.say("Docking"), this.dock()));
  },
  /* ---- cameras (positions are in Red Dwarf's own space: +z bow, -z engines) ---- */
  SHOTS: [
    ["Red Dwarf", "Jupiter Mining Corporation", [950, 150, -200], [900, 110, 300], [0, 0, 0], [0, 0, 0], 18],
    ["Hangar bay", "Starbug's berth", [180, 28, 18], [135, 13, 45], [62, 8, 40], [62, 7, 40], 14],
    [
      "Ramscoop",
      "Gathering hydrogen as she coasts",
      [300, 110, 760],
      [-260, 60, 640],
      [0, 0, 370],
      [0, 0, 350],
      14,
    ],
    [
      "Drive section",
      "Ten engines at the stern",
      [280, 100, -900],
      [-240, 50, -800],
      [0, 0, -390],
      [0, 0, -390],
      14,
    ],
    ["Dorsal run", "Along the upper deck", [70, 200, -480], [70, 190, 260], [0, 80, -230], [0, 80, 480], 18],
    [
      "Port flank",
      "Five miles of red steel",
      [-210, 30, 330],
      [-210, 30, -300],
      [-60, 0, 240],
      [-60, 0, -390],
      18,
    ],
    [
      "Underside",
      "Below the mining bays",
      [260, -300, 280],
      [-240, -300, -220],
      [0, -40, 40],
      [0, -40, -40],
      15,
    ],
    [
      "Observation deck",
      "Under glass, near the stern",
      [-6, 103, -346],
      [-48, 101, -344],
      [-27.7, 92, -324],
      [-27.7, 92, -324],
      14,
    ],
    ["Starbug", "Out on patrol", null, null, null, null, 14],
  ],
  nextShot() {
    do this.shot = (this.shot + 1) % this.SHOTS.length;
    while (this.SHOTS[this.shot][0] === "Starbug" && (this.docked || this.pilot));
    ((this.t = 0), (this.mode = "tour"));
    const S = this.SHOTS[this.shot];
    (this.cap(S[0], S[1]), this.labels());
  },
  cap(n, s) {
    cs({ n, s, rd: !0 });
  },
  camera(dt) {
    const m = this.m,
      W = (v) => m.localToWorld(v);
    m.updateMatrixWorld(!0);
    let pos,
      look,
      fov = 50;
    if (this.pilot && this.view === 0 && this.inBay(this.p)) {
      ((pos = W(ve(Math.sign(this.p.x) * 155, 16, 53))), (look = W(this.p.clone())), (this.cq = null));
    } else if (this.pilot && this.view < 2) {
      const b = this.bug,
        Q = b.quaternion.constructor,
        E = b.rotation.constructor,
        aim = new Q().setFromEuler(new E(-this.pitch, this.yaw, 0, "YXZ"));
      this.cq ? this.cq.slerp(aim, 1 - Math.exp(-dt * 3)) : (this.cq = aim);
      if (this.view === 0) {
        const back = ve(0, 0, -1).applyQuaternion(this.cq).multiplyScalar(38);
        ((pos = W(
          this.p
            .clone()
            .add(back)
            .add(ve(0, 12, 0)),
        )),
          (look = W(this.p.clone().add(ve(0, -3, 0)))));
      } else {
        const f = ve(0, 0, 1).applyQuaternion(b.quaternion);
        ((pos = W(this.p.clone().addScaledVector(f, 9))),
          (look = W(this.p.clone().addScaledVector(f, 80))),
          (fov = 70));
      }
    } else if (this.mode === "free") {
      const F = this.free,
        c = Math.cos(F.pitch);
      ((pos = W(ve(Math.sin(F.yaw) * c, Math.sin(F.pitch), Math.cos(F.yaw) * c).multiplyScalar(F.dist))),
        (look = W(ve(0, 0, 0))));
    } else {
      let S = this.SHOTS[this.shot];
      this.t += dt;
      if (this.t > S[6]) {
        this.nextShot();
        S = this.SHOTS[this.shot];
      }
      if (!S[2]) {
        if (this.docked) {
          this.nextShot();
          return;
        }
        const b = this.bug;
        ((pos = W(b.position.clone().add(ve(44, 14, -56).applyQuaternion(b.quaternion)))),
          (look = W(b.position.clone())));
      } else {
        let u = this.t / S[6];
        u = u * u * (3 - 2 * u);
        const M = S[0] === "Hangar bay" ? this.side : 1,
          L = (a, b) => {
            const v = ve(...a).lerp(ve(...b), u);
            v.x *= M;
            return v;
          };
        ((pos = W(L(S[2], S[3]))), (look = W(L(S[4], S[5]))));
      }
    }
    (pt.position.copy(pos),
      pt.up.set(0, 1, 0),
      pt.lookAt(look),
      pt.aspect < 1 && (fov = Math.min(80, fov * 1.45)),
      (pt.fov = fov),
      pt.updateProjectionMatrix(),
      jh.position.copy(pt.position),
      va.position.copy(pt.position));
  },
  /* ---- screen controls ---- */
  build() {
    if (this.ui) return;
    const st = document.createElement("style");
    st.textContent =
      "body.on-rd #ui,body.on-rd #pilot,body.on-rd #dmg,body.on-rd #ftlCount,body.on-rd .fx-hud,body.on-rd #trip,body.rd-fly #cap{display:none!important}#rdui{position:fixed;left:0;right:0;bottom:calc(5vh + 14px);z-index:5;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;user-select:none;-webkit-user-select:none}#rdui [hidden]{display:none!important}#rdui button{pointer-events:auto;touch-action:none;min-width:40px;min-height:36px;padding:4px 9px;font-size:12px;-webkit-touch-callout:none}#rdui span{font-size:12px;text-shadow:0 1px 6px #000;text-align:center;padding:0 12px}#rdui .pads{align-self:stretch;display:flex;justify-content:space-between;align-items:flex-end;padding:0 10px}#rdui .dpad{display:grid;grid-template-columns:repeat(3,42px);gap:4px}#rdui .dpad button{min-width:0;padding:0}#rdui .spd{display:flex;flex-direction:column;gap:4px;margin-left:auto}#rdui .row{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;padding:0 8px}#rdinfo{position:fixed;z-index:5;left:50%;transform:translateX(-50%);top:110px;white-space:nowrap;pointer-events:none;margin-top:env(safe-area-inset-top,0px);font:11px ui-monospace,monospace;letter-spacing:1px;color:#ffd9d2;text-shadow:0 1px 4px #000}@media(max-width:699px){#rdinfo{top:162px}}#rdgo{position:fixed;z-index:5;right:14px;bottom:calc(5vh + 118px)}";
    document.head.appendChild(st);
    const h = (k, t) => '<button data-k="' + k + '">' + t + "</button>",
      a = (k, t) => '<button data-a="' + k + '">' + t + "</button>",
      e = (this.ui = document.createElement("div"));
    e.id = "rdui";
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
      a("launch", "Launch Starbug") +
      a("fly", "Fly Starbug") +
      a("view", "View") +
      a("back", "Back to Destiny") +
      "</div>";
    (document.body.appendChild(e),
      (this.info = document.createElement("div")),
      (this.info.id = "rdinfo"),
      document.body.appendChild(this.info));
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
    this.ui && ((this.ui.querySelector("span").textContent = t), (this.said = 4));
  },
  labels() {
    if (!this.ui) return;
    const q = (x) => this.ui.querySelector('[data-a="' + x + '"]');
    ((this.ui.querySelector(".pads").hidden = !this.pilot),
      (q("view").hidden = !this.pilot),
      (q("view").textContent = "View: " + ["3rd person", "1st person", "tour camera"][this.view]),
      (q("launch").hidden = this.pilot),
      (q("launch").textContent = this.docked ? "Launch Starbug" : "Dock Starbug"),
      (q("fly").textContent = this.pilot ? "Dock Starbug" : "Fly Starbug"),
      (q("free").textContent = this.mode === "free" ? "Free camera ✓" : "Free camera"),
      (q("tour").textContent = this.mode === "tour" ? "Tour ✓" : "Tour"),
      document.body.classList.toggle("rd-fly", this.pilot));
  },
  act(x) {
    if (x === "back") return this.leave();
    if (x === "tour")
      return ((this.mode = "tour"), (this.t = 0), this.pilot && (this.view = 2), this.labels());
    if (x === "next") return (this.pilot && (this.view = 2), this.nextShot());
    if (x === "free") return ((this.mode = "free"), this.pilot && (this.view = 2), this.labels());
    if (x === "launch") return this.docked ? this.launch() : this.dock();
    if (x === "fly") return this.pilot ? this.release() : this.take();
    if (x === "view") return ((this.view = (this.view + 1) % 3), (this.cq = null), this.labels());
  },
  enter() {
    TD && TD.aboard && TD.leave();
    if (!this.normal())
      return void (Ae("status").textContent = "Red Dwarf can only be visited during sublight cruise");
    (this.load(), this.loadBug(), this.build());
    shipLog("Visited Red Dwarf");
    (PILOT.el && !PILOT.el.hidden && PILOT.act("off"), war.on && war.clear());
    ((this.aboard = !0),
      (this.mode = "tour"),
      (this.shot = 0),
      (this.t = 0),
      (this.keys = {}),
      (this.statusWas = Ae("status").textContent),
      document.body.classList.add("on-rd"),
      (this.ui.hidden = !1),
      (this.info.hidden = !1),
      this.labels(),
      this.credit(),
      this.cap("Red Dwarf", "Jupiter Mining Corporation · coasting"));
  },
  leave() {
    (this.bug && this.park(),
      (this.aboard = !1),
      (this.keys = {}),
      document.body.classList.remove("on-rd", "rd-fly"),
      (this.ui.hidden = !0),
      (this.info.hidden = !0),
      (Ae("status").textContent = "Sublight cruise"),
      jn(zi, !1));
  },
  toggle() {
    this.aboard ? this.leave() : this.enter();
  },
  tick(dt) {
    if (this.aboard && !this.normal()) this.leave();
    const want = this.aboard || (this.here && this.normal());
    if ((this.go && (this.go.hidden = !(want && this.found && !this.aboard)), !want)) {
      this.m && (this.m.visible = !1);
      return;
    }
    if (!this.m) return void this.load();
    this.aboard && !this.bug && this.loadBug();
    const m = this.m;
    if (EMPTY) {
      this.a += dt * 0.012;
      const d = Math.sin(this.a * 0.5);
      ((m.visible = !0),
        m.scale.setScalar(1.1),
        m.position.set(-950 + d * 120, 170, -1900 + d * 500),
        m.lookAt(m.position.x, m.position.y, m.position.z + 1),
        m.updateMatrixWorld(!0));
    } else {
      /* flat orbit: she never jumps, just coasts, level and bow first */
      const { c, r } = this.planet(),
        R = r + 900 * PW.scale.x,
        h = Math.max(0.2 * R, Math.min(0.8 * R, -c.y)),
        w_ = Math.sqrt(R * R - h * h);
      this.a += dt * 0.012;
      const at_ = (a) => ve(c.x + Math.cos(a) * w_, c.y + h, c.z + Math.sin(a) * w_);
      ((m.visible = !0),
        m.scale.setScalar(1.1 * PW.scale.x),
        m.position.copy(at_(this.a)),
        m.lookAt(at_(this.a + 0.001).setY(m.position.y)),
        m.updateMatrixWorld(!0));
    }
    this.moveBug(dt);
    if (this.aboard) {
      (this.camera(dt), (Ae("status").textContent = "RED DWARF · COASTING"));
      if (this.said > 0 && (this.said -= dt) <= 0) this.ui.querySelector("span").textContent = "";
      this.info.textContent = this.pilot
        ? "SPEED " +
          Math.round(this.v * 1.1) +
          " m/s  ·  RED DWARF " +
          Math.round(this.p.length() * 1.1) +
          " m"
        : "";
    } else if (!this.told && !dn) {
      ((this.told = !0),
        this.credit(),
        this.ui || (this.build(), (this.ui.hidden = !0), (this.info.hidden = !0)));
      if (!this.go) {
        const g = (this.go = document.createElement("button"));
        ((g.id = "rdgo"),
          (g.textContent = "Visit Red Dwarf"),
          (g.onclick = () => this.enter()),
          document.body.appendChild(g));
      }
      ((this.go.hidden = !1), cs({ n: "Red Dwarf", s: "Jupiter Mining Corporation \u00b7 on sensors" }));
    }
  },
};
/* while aboard, Destiny's hotkeys are ignored */
for (const [type, down] of [
  ["keydown", !0],
  ["keyup", !1],
])
  addEventListener(
    type,
    (e) => {
      if (down && e.altKey && e.code === "KeyT") return;
      if (down && e.altKey && e.code === "KeyX")
        return (e.preventDefault(), e.stopImmediatePropagation(), void RD.toggle());
      if (!RD.aboard || e.ctrlKey || e.metaKey || /^(F\d+|Tab)$/.test(e.key)) return;
      e.stopImmediatePropagation();
      const k = e.key.toLowerCase();
      /^(arrow(up|down|left|right)|[wsqex ])$/.test(k) && (e.preventDefault(), (RD.keys[k] = down));
      down && k === "n" && RD.act("next");
      down && k === "escape" && RD.leave();
    },
    !0,
  );
addEventListener("blur", () => (RD.keys = {}));
/* drag to look, wheel or pinch to zoom in the free camera */
{
  const P = new Map();
  let gap = 0;
  const on = (e) => RD.aboard && e.target === bn.domElement,
    zoom = (f) => (RD.free.dist = Math.max(140, Math.min(2600, RD.free.dist * f)));
  addEventListener(
    "pointerdown",
    (e) => {
      on(e) &&
        (P.set(e.pointerId, [e.clientX, e.clientY]),
        (gap = 0),
        RD.mode !== "free" && !RD.pilot && ((RD.mode = "free"), RD.labels()));
    },
    !0,
  );
  addEventListener(
    "pointermove",
    (e) => {
      const a = P.get(e.pointerId);
      if (!a || !RD.aboard) return;
      const dx = e.clientX - a[0],
        dy = e.clientY - a[1];
      ((a[0] = e.clientX), (a[1] = e.clientY));
      if (P.size > 1) {
        const [u, v] = [...P.values()],
          d = Math.hypot(u[0] - v[0], u[1] - v[1]);
        (gap && d && zoom(gap / d), (gap = d));
      } else
        ((RD.free.yaw -= dx * 0.006),
          (RD.free.pitch = Math.max(-1.45, Math.min(1.45, RD.free.pitch + dy * 0.005))));
    },
    !0,
  );
  for (const n of ["pointerup", "pointercancel"])
    addEventListener(
      n,
      (e) => {
        (P.delete(e.pointerId), (gap = 0));
      },
      !0,
    );
  addEventListener(
    "wheel",
    (e) => {
      on(e) && zoom(Math.exp(e.deltaY * 0.001));
    },
    { capture: !0, passive: !0 },
  );
}
Ae("bRD").onclick = () => RD.toggle();
