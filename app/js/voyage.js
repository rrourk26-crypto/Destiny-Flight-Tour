var jl = {
    week: ["1 week per galaxy", 7],
    month: ["1 month per galaxy", 30],
    half: ["6 months per galaxy", 182],
    year: ["1 year per galaxy", 365],
  },
  nn = {
    get(i, e) {
      try {
        let t = localStorage.getItem("destiny." + i);
        return t === null ? e : JSON.parse(t);
      } catch {
        return e;
      }
    },
    set(i, e) {
      try {
        localStorage.setItem("destiny." + i, JSON.stringify(e));
      } catch {}
    },
  },
  _a = nn.get("pace", "month");
jl[_a] || (_a = "month");
var di = nn.get("start", 0);
di || ((di = Date.now()), nn.set("start", di));
var Oh = () => {
  let i = jl[_a][1] * 864e5;
  return { leg: i / 4, refuel: i / 120, coast: i / 4, cycle: i + (4 * i) / 120 + i / 4 };
};
function ec(i = Date.now()) {
  let e = Oh(),
    t = Math.max(0, i - di),
    n = Math.floor(t / e.cycle),
    s = t - n * e.cycle;
  for (let a = 0; a < 4; a++) {
    if (s < e.leg) {
      let o = s / e.leg;
      return {
        galaxy: n + 1,
        phase: "leg",
        leg: a,
        f: o,
        across: (a + o) / 4,
        coast: 0,
        fuel: 1 - 0.78 * o,
        left: e.leg - s,
        L: e,
      };
    }
    if (((s -= e.leg), s < e.refuel)) {
      let o = s / e.refuel;
      return {
        galaxy: n + 1,
        phase: "refuel",
        leg: a,
        f: o,
        across: (a + 1) / 4,
        coast: 0,
        fuel: 0.22 + 0.78 * o,
        left: e.refuel - s,
        L: e,
      };
    }
    s -= e.refuel;
  }
  let r = s / e.coast;
  return {
    galaxy: n + 1,
    phase: "coast",
    leg: 3,
    f: r,
    across: 1,
    coast: r,
    fuel: 1 - 0.12 * r,
    left: e.coast - s,
    L: e,
  };
}
var bf = () => _a;
function Tf(i) {
  let e = Date.now(),
    t = (e - di) / Oh().cycle;
  ((_a = i), (di = e - t * Oh().cycle), nn.set("pace", i), nn.set("start", di));
}
function Ef() {
  ((di = Date.now()), nn.set("start", di));
}
function Bh(i) {
  let e = Math.floor(i / 6e4),
    t = Math.floor(e / 1440),
    n = Math.floor((e % 1440) / 60);
  return t ? `${t}d ${n}h` : n ? `${n}h ${e % 60}m` : `${e % 60}m`;
}
function zh(i) {
  return i.phase === "leg"
    ? `Leg ${i.leg + 1} of 4`
    : i.phase === "refuel"
      ? `Recharging at star ${i.leg + 1} of 4`
      : "Coasting between galaxies";
}
var Qx = (i) => [-0.95 + 1.9 * i, 0.22 * Math.sin(i * Math.PI * 1.6) - 0.05];
function wf(cv, pts) {
  const g = cv.getContext("2d"),
    W = cv.width,
    K = ec(),
    cx = W / 2,
    cy = 250,
    S = 215;
  if (!cv.base) {
    const b = (cv.base = document.createElement("canvas"));
    b.width = W;
    b.height = 470;
    const m = b.getContext("2d");
    m.globalCompositeOperation = "lighter";
    for (let f = 0; f < pts.n; f += 2) {
      const x = pts.pos[f * 3] / 16e3,
        y = pts.pos[f * 3 + 1] / 16e3;
      Math.hypot(x, y) > 1.12 ||
        ((m.fillStyle = `rgba(${pts.col[f * 3]},${pts.col[f * 3 + 1]},${pts.col[f * 3 + 2]},.45)`),
        m.fillRect(cx + x * S, cy - y * S, 1.4, 1.4));
    }
  }
  g.clearRect(0, 0, W, cv.height);
  g.drawImage(cv.base, 0, 0);
  const at = (a) => {
      const [x, y] = Qx(a);
      return [cx + x * S, cy - y * S];
    },
    text = (s, x, y, c = "#dbe6f5", sz = 13, al = "left") => {
      g.font = sz + "px system-ui";
      g.textAlign = al;
      g.fillStyle = c;
      g.fillText(s, x, y);
    };
  const route = (a, b, c, d) => {
    g.beginPath();
    g.setLineDash(d);
    for (let k = 0; k <= 60; k++) {
      const q = at(a + ((b - a) * k) / 60);
      k ? g.lineTo(...q) : g.moveTo(...q);
    }
    g.strokeStyle = c;
    g.lineWidth = 3.5;
    g.stroke();
    g.setLineDash([]);
  };
  route(0, 1, "rgba(160,190,230,.55)", [4, 5]);
  route(0, K.across, "#7fd0ff", []);
  for (let k = 1; k <= 4; k++) {
    const [x, y] = at(k / 4);
    g.fillStyle = K.across >= k / 4 ? "#8a7a5a" : "#ffc24d";
    g.beginPath();
    g.arc(x, y, 6, 0, 7);
    g.fill();
    text("★ " + k, x, y - 11, "#dbe6f5", 13, "center");
  }
  const charging = gt === "skim",
    fuel = war.fuel(),
    [px, py] = NAV.pos(),
    sx = cx + px * S,
    sy = cy - py * S,
    [rx, ry] = at(K.across),
    [ax, ay] = at(Math.min(1, K.across + 0.01)),
    pulse = Math.sin(Date.now() / 250) * 2.5;
  g.strokeStyle = charging ? "#ffb347" : "#fff";
  g.lineWidth = 2;
  g.beginPath();
  g.arc(sx, sy, 12 + pulse, 0, 7);
  g.stroke();
  g.save();
  g.translate(sx, sy);
  g.rotate(Math.atan2(ay - ry, ax - rx));
  g.fillStyle = "#fff";
  g.beginPath();
  g.moveTo(10, 0);
  g.lineTo(-6, 6);
  g.lineTo(-3, 0);
  g.lineTo(-6, -6);
  g.fill();
  g.restore();
  text("DESTINY", sx, sy + 28, "#fff", 13, "center");
  {
    const r = NAV.range(fuel) * S;
    if (r > 0 && K.phase !== "coast") {
      g.strokeStyle = "rgba(255,179,71,.7)";
      g.lineWidth = 1.5;
      g.setLineDash([3, 5]);
      g.beginPath();
      g.arc(sx, sy, r, 0, 7);
      g.save();
      g.clip(new Path2D("M0 0H" + W + "V470H0Z"));
      g.stroke();
      g.restore();
      g.setLineDash([]);
    }
  }
  {
    const L = NAV.systems(),
      Q = NAV.state().queue,
      sd = NAV.seedWith() ? null : L.find((o) => o.seed);
    let q = [sx, sy];
    g.strokeStyle = "#6dffb0";
    g.lineWidth = 2;
    g.setLineDash([6, 4]);
    for (const id of Q) {
      const o = id === "rd" || id === "td" ? { x: NAV.point(id)[0], y: NAV.point(id)[1] } : L[id];
      if (!o) continue;
      const n = [cx + o.x * S, cy - o.y * S];
      g.beginPath();
      g.moveTo(...q);
      g.lineTo(...n);
      g.stroke();
      q = n;
    }
    g.setLineDash([]);
    Q.forEach((id, k) => {
      const o = id === "rd" || id === "td" ? { x: NAV.point(id)[0], y: NAV.point(id)[1] } : L[id];
      o && text(String(k + 1), cx + o.x * S, cy - o.y * S - 6, "#6dffb0", 15, "center");
    });
    const x = sd ? cx + sd.x * S : sx + 16,
      y = sd ? cy - sd.y * S : sy - 16;
    g.fillStyle = "#6dffb0";
    g.beginPath();
    g.arc(x, y, 5, 0, 7);
    g.fill();
    text("Seed ship", x + 9, y + 4, "#6dffb0", 13);
  }
  {
    const h = TD.here && K.phase !== "coast",
      m = WANDER.contact("td"),
      x = h ? sx - 16 : cx + m[0] * S,
      y = h ? sy - 22 : cy - m[1] * S;
    g.fillStyle = "#4d7dff";
    g.fillRect(x - 4, y - 6, 8, 12);
    g.fillRect(x - 1, y - 9, 3, 3);
    text("TARDIS", x, y + 19, "#9cbcff", 12, "center");
  }
  if (RD && RD.pos) {
    const h = RD.here && K.phase !== "coast",
      m = WANDER.contact("rd"),
      x = h ? sx - 16 : cx + m[0] * S,
      y = h ? sy + 10 : cy - m[1] * S;
    g.fillStyle = "#ff6a52";
    g.fillRect(x - 7, y - 3, 14, 6);
    g.fillRect(x - 3, y - 6, 6, 3);
    text("Red Dwarf", x, y + (h ? 36 : 17), "#ff9a86", 12, "center");
  }
  text("Tap map for star chart", W - 14, 460, "#8fa3c4", 12, "right");
  text("Galaxy " + K.galaxy, 14, 24, "#fff", 18);
  text(
    _t === "ftl" ? "In FTL" : charging ? "Recharging in a star" : zh(K),
    14,
    44,
    charging ? "#ffb347" : "#9cc4ff",
  );
  text((K.across * 100).toFixed(2) + "% across", W - 14, 24, "#fff", 18, "right");
  text(
    (K.phase === "leg" ? "Next star in " : K.phase === "refuel" ? "Leaving star in " : "Next galaxy in ") +
      Bh(K.left),
    W - 14,
    44,
    "#9cc4ff",
    13,
    "right",
  );
  g.fillStyle = "rgba(4,8,18,.92)";
  g.fillRect(0, 470, W, cv.height - 470);
  const col = charging ? "#ffb347" : fuel <= 0.25 ? "#ff5548" : "#59c3ff";
  text(
    "POWER " + Math.round(fuel * 100) + "%" + (charging && fuel < 1 ? " ▲ charging" : ""),
    14,
    494,
    col,
    18,
  );
  const n = Math.max(0, Math.round((fuel - 0.2) / 0.2));
  text(n + (n === 1 ? " jump" : " jumps") + " before recharge", W - 14, 494, "#dbe6f5", 13, "right");
  g.fillStyle = "#1a2540";
  g.fillRect(14, 504, W - 28, 14);
  g.fillStyle = col;
  g.fillRect(14, 504, (W - 28) * fuel, 14);
  const top = 532,
    h = 80,
    pt = (k) => [14 + ((W - 28) * k) / 179, top + h - h * war.hist[k][0]];
  g.strokeStyle = "rgba(150,185,235,.2)";
  g.lineWidth = 1;
  for (const v of [0, 0.5, 1]) {
    g.beginPath();
    g.moveTo(14, top + h - h * v);
    g.lineTo(W - 14, top + h - h * v);
    g.stroke();
  }
  g.lineWidth = 2.5;
  for (let k = 1; k < war.hist.length; k++) {
    g.strokeStyle = war.hist[k][1] ? "#ffb347" : "#59c3ff";
    g.beginPath();
    g.moveTo(...pt(k - 1));
    g.lineTo(...pt(k));
    g.stroke();
  }
  text("Power, last 3 minutes (orange = charging)", 14, 628, "#8fa3c4", 12);
}
var kh = (i, e, t) => new P(i, e, t),
  Bt = (i, e) => i + Math.random() * (e - i),
  ir = Nn;
function Af(i, e, t) {
  let n = new Yr(),
    s = {};
  for (let c in i) {
    let h = n.load(i[c]);
    ((h.colorSpace = Nt), (h.flipY = !1), (h.anisotropy = 8), (s[c] = h));
  }
  let r = (c, h, d, u) => {
      if (!s[c]) {
        const q = (s[c] = n.load(window.NEWTEX[c]));
        ((q.colorSpace = Nt), (q.flipY = !1), (q.anisotropy = 8));
      }
      let p = new $e(
        new Xt(h, 96, 64),
        new nt({
          uniforms: {
            map: { value: s[c] },
            sd: { value: e },
            atm: { value: new Ce(d) },
            amt: { value: u },
            city: { value: /^(earth|grass[135]|jungle[24]|methane3|snowy2)$/.test(c) ? 1 : 0 },
          },
          vertexShader:
            "varying vec2 u;varying vec3 nw,vp;void main(){u=uv;nw=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vp=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
          fragmentShader: `varying vec2 u;varying vec3 nw,vp;uniform sampler2D map;uniform vec3 sd,atm;uniform float amt,city;
    float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+1.),f.x),f.y);}
    void main(){vec3 c=texture2D(map,u).rgb;float l=smoothstep(-.15,.85,dot(nw,sd));float rim=pow(1.-max(dot(nw,normalize(vp)),0.),3.);
      float day=smoothstep(-.08,.75,dot(nw,sd));vec3 col=c*(day*.95+.0012)+atm*rim*(day+.006)*amt;
      if(city>0.){float land=step(c.b,max(c.r,c.g)*1.05)*step(dot(c,vec3(.33)),.55)*step(abs(u.y-.5),.36);float night=1.-smoothstep(-.2,.25,dot(nw,sd));
        float town=smoothstep(.68,.86,cn(u*vec2(44.,22.))*.65+cn(u*vec2(130.,65.))*.35);vec2 g=u*vec2(900.,450.);float dots=step(.62,ch(floor(g)))*smoothstep(.62,.15,length(fract(g)-.5));
        col+=vec3(1.,.66,.28)*night*land*town*(dots*2.+.06);}
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
        }),
      );
      p.userData.spin = Bt(0.004, 0.012);
      const kind = c.replace(/\d+$/, ""),
        CL = {
          earth: [0.75, 1, 16777215],
          grass: [0.8, 1, 16777215],
          jungle: [0.85, 1, 15794160],
          snowy: [0.6, 1.4, 16777215],
          methane: [0.55, 1.8, 16772300],
          martian: [0.3, 2.6, 16764080],
          gas: [0.45, 6, 16777215],
        }[kind];
      if (CL) {
        const q = new $e(
          new Xt(h * 1.012, 96, 64),
          new nt({
            transparent: !0,
            depthWrite: !1,
            uniforms: {
              sd: { value: e },
              tint: { value: new Ce(CL[2]) },
              amt: { value: CL[0] },
              st: { value: CL[1] },
              seed: { value: Math.random() * 40 },
            },
            vertexShader:
              "varying vec3 o,nw;void main(){o=normalize(position);nw=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
            fragmentShader: `varying vec3 o,nw;uniform vec3 sd,tint;uniform float amt,st,seed;
float H(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float N(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(H(i),H(i+vec3(1,0,0)),f.x),mix(H(i+vec3(0,1,0)),H(i+vec3(1,1,0)),f.x),f.y),mix(mix(H(i+vec3(0,0,1)),H(i+vec3(1,0,1)),f.x),mix(H(i+vec3(0,1,1)),H(i+vec3(1,1,1)),f.x),f.y),f.z);}
float F(vec3 p){float a=.5,s=0.;for(int k=0;k<5;k++){s+=a*N(p);p*=2.13;a*=.5;}return s;}
void main(){vec3 p=o*vec3(3.2,3.2*st,3.2)+seed;vec3 w=vec3(F(p+1.7),F(p+9.2),F(p+5.1));float f=F(p*1.3+w*1.8);float al=smoothstep(.47,.72,f)*amt;float l=smoothstep(-.15,.85,dot(nw,sd));
float day=smoothstep(-.08,.75,dot(nw,sd));gl_FragColor=vec4(tint*(day*.95+.001),al);
#include <colorspace_fragment>
}`,
          }),
        );
        q.userData.spin = Bt(0.01, 0.022) * (Math.random() < 0.5 ? -0.6 : 1);
        p.add(q);
      }
      if (/^gas(2|5|9|11|13|17)$/.test(c)) {
        const d = new Wr(h * 1.3, h * 2.25, 180, 1),
          P_ = d.attributes.position,
          U = d.attributes.uv;
        for (let m = 0; m < P_.count; m++) {
          const f = Math.hypot(P_.getX(m), P_.getY(m));
          U.setXY(m, (f - h * 1.3) / (h * 0.95), 0.5);
        }
        const g = s.saturn_ring;
        g.flipY = !0;
        const x = new $e(
          d,
          new ln({
            map: g,
            transparent: !0,
            opacity: 0.8,
            side: qt,
            depthWrite: !1,
            color: new Ce((window.GLOW || {})[c] || 14207150).lerp(new Ce(16777215), 0.45),
          }),
        );
        x.rotation.set(-1.3, 0.3, 0);
        const holder = new ft();
        holder.add(x);
        p.userData.ring = holder;
      }
      return p;
    },
    a = () => {
      let c = new ft(),
        h = r("saturn", 2100, 16769712, 0.4);
      c.add(h);
      let d = new Wr(2600, 4900, 180, 1),
        u = d.attributes.position,
        p = d.attributes.uv;
      for (let m = 0; m < u.count; m++) {
        let f = Math.hypot(u.getX(m), u.getY(m));
        p.setXY(m, (f - 2600) / 2300, 0.5);
      }
      let g = s.saturn_ring;
      g.flipY = !0;
      let x = new $e(
        d,
        new ln({ map: g, transparent: !0, opacity: 0.85, side: qt, depthWrite: !1, color: 14207150 }),
      );
      return ((x.rotation.x = -1.35), (x.rotation.y = 0.25), c.add(x), (c.userData.body = h), c);
    },
    o = (c, h) => {
      let d = new ft();
      d.add(c);
      c.userData.ring && d.add(c.userData.ring);
      for (let [u, p, g, x, m] of h) {
        let f = r(u, p, 8952251, 0.25);
        (f.position.set(g, x, m), d.add(f));
      }
      return d;
    },
    l = {
      earth: ["Blue world", () => o(r("earth", 2300, 5217791, 1.1), [["moon", 520, 4200, 1400, 900]])],
      jupiter: [
        "Gas giant",
        () =>
          o(r("jupiter", 3100, 16767152, 0.45), [
            ["moon", 260, 4700, 500, 1500],
            ["mercury", 190, -4600, -600, 1800],
          ]),
      ],
      saturn: ["Ringed giant", a],
      mars: ["Red world", () => o(r("mars", 1700, 16751210, 0.6), [["moon", 150, 3e3, 900, 700]])],
      neptune: ["Ice giant", () => o(r("neptune", 2400, 6990079, 0.8), [["pluto", 260, 4100, -900, 600]])],
      venus: ["Clouded furnace world", () => o(r("venus", 1900, 16760944, 0.9), [])],
      uranus: ["Pale giant", () => o(r("uranus", 2400, 12449023, 0.7), [["mercury", 230, 4200, 1200, 400]])],
      mercury: [
        "Airless rock",
        () => o(r("mercury", 1300, 10066329, 0.1), [["pluto", 320, 2900, 1200, -500]]),
      ],
    };
  const K = {
    barren: ["Barren world", 1500, 12159050, 0.45],
    gas: ["Gas giant", 2900, 11065599, 0.55],
    grass: ["Grassland world", 2300, 7385343, 1],
    jungle: ["Jungle world", 2200, 8380576, 0.95],
    martian: ["Red desert world", 1700, 16747880, 0.6],
    methane: ["Methane world", 2100, 16765040, 0.85],
    snowy: ["Snow world", 2000, 13625599, 0.8],
  };
  for (const k in window.NEWTEX) {
    const [, t, v] = k.match(/^([a-z]+)(\d+)$/),
      [label, R, A, amt] = K[t],
      tint = A;
    l[k] = [
      label,
      () =>
        o(
          r(k, R, window.GLOW[k], amt),
          +v % 2 ? [["moon", t === "gas" ? 260 : 230, R + 2e3, 1100, 900]] : [],
        ),
    ];
  }
  return {
    T: s,
    names: Object.keys(l),
    label: (c) => l[c][0],
    make: (c) => l[c][1](),
    spin(c, h) {
      c.traverse((d) => {
        d.userData.spin && (d.rotation.y += d.userData.spin * h);
      });
    },
  };
}
async function Rf(i) {
  let e = Uint8Array.from(atob(i.d), (o) => o.charCodeAt(0)),
    t = await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),
    n = new Int16Array(t, 0, i.n * 3),
    s = new Uint8Array(t, i.n * 6, i.n * 3),
    r = new at();
  return (
    r.setAttribute(
      "position",
      new yt(
        new Float32Array(n).map((o) => o / 16e3),
        3,
      ),
    ),
    r.setAttribute("color", new yt(s, 3, !0)),
    {
      make: () => {
        let o = new Ai(
          r,
          new nt({
            uniforms: { op: { value: 1 }, size: { value: 2 } },
            transparent: !0,
            depthWrite: !1,
            blending: ir,
            vertexColors: !0,
            vertexShader:
              "uniform float size;varying vec3 c;void main(){c=color;gl_PointSize=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
            fragmentShader:
              "uniform float op;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c,smoothstep(.5,.1,d)*op);}",
          }),
        );
        return ((o.frustumCulled = !1), o);
      },
      pts: { n: i.n, pos: n, col: s },
    }
  );
}
function jx() {
  let i = document.createElement("canvas");
  i.width = i.height = 32;
  let e = i.getContext("2d"),
    t = e.createRadialGradient(16, 16, 0, 16, 16, 16);
  return (
    t.addColorStop(0, "#fff"),
    t.addColorStop(0.45, "rgba(255,255,255,.7)"),
    t.addColorStop(1, "rgba(255,255,255,0)"),
    (e.fillStyle = t),
    e.fillRect(0, 0, 32, 32),
    new Xn(i)
  );
}
function Cf(i, e, t) {
  let r = new ft(),
    a = { value: new P(0, -9034, 0) };
  r.position.y = -9034;
  let o = new $e(
    new Xt(9e3, 256, 160),
    new nt({
      uniforms: { time: e, map: { value: i } },
      vertexShader:
        "varying vec3 o,vp,n0;void main(){o=normalize(position);n0=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vp=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
      fragmentShader: `varying vec3 o,vp,n0;uniform float time;uniform sampler2D map;${t}
    void main(){float a=-time*.011,c=cos(a),s=sin(a);vec3 d=vec3(o.x,c*o.y-s*o.z,s*o.y+c*o.z);
      vec2 uv=vec2(atan(d.z,d.y)/6.2832,acos(clamp(d.x,-1.,1.))/3.1416);
      vec3 t=texture2D(map,uv*vec2(5.,3.)).rgb;
      float flow=fbm(d*55.+vec3(time*.04));
      float cell=fbm(d*260.+flow*2.+vec3(0.,time*.12,0.));
      float fine=n(d*1100.+time*.5)*.6+n(d*3400.)*.4;
      float h=clamp(cell*1.5+fine*.35-.55+(flow-.5)*.9,0.,1.);
      vec3 col=mix(vec3(.16,.012,0.),vec3(.8,.12,.003),smoothstep(.05,.5,h));
      col=mix(col,vec3(1.55,.56,.05),smoothstep(.62,1.,h));
      col*=.65+t.r*.6;
      col*=1.-smoothstep(.62,.75,fbm(d*30.+9.))*.65;
      float rim=pow(1.-max(dot(n0,normalize(vp)),0.),4.);
      col+=vec3(1.1,.28,.03)*rim;
      gl_FragColor=vec4(col*.78,1.);}`,
    }),
  );
  r.add(o);
  let l = new $e(
    new Xt(9e3 * 1.07, 128, 96),
    new nt({
      transparent: !0,
      depthWrite: !1,
      blending: ir,
      side: Et,
      uniforms: { centre: a },
      vertexShader:
        "varying vec3 wp;varying float sk;void main(){sk=length(modelMatrix[0].xyz);vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
      fragmentShader: `varying vec3 wp;varying float sk;uniform vec3 centre;void main(){vec3 d=normalize(wp-cameraPosition),o=cameraPosition-centre;
      float t=max(-dot(o,d),0.),h=max(length(o+d*t)-9000.*sk,0.)/sk;
      gl_FragColor=vec4(mix(vec3(.8,.09,.008),vec3(1.,.36,.06),exp(-h/20.)),exp(-h/38.)*.85+exp(-h/500.)*.09);}`,
    }),
  );
  r.add(l);
  let c = new ft();
  r.add(c);
  let h = new ln({
    color: new Ce(1.5, 0.34, 0.03),
    transparent: !0,
    opacity: 0.55,
    blending: ir,
    depthWrite: !1,
  });
  for (let S = 0; S < 34; S++) {
    let _ = Bt(70, 420),
      b = new $e(new Ws(_, Bt(2, 9), 8, 60, Math.PI), h),
      N = Bt(0, Math.PI * 2),
      R = Bt(0.07, 0.3) * (S % 2 ? 1 : -1),
      L = kh(Math.sin(R), Math.cos(R) * Math.cos(N), Math.cos(R) * Math.sin(N));
    (b.position.copy(L).multiplyScalar(9e3 - _ * 0.25),
      b.quaternion.setFromUnitVectors(kh(0, 1, 0), L),
      b.rotateY(Bt(0, 6)),
      c.add(b));
  }
  let d = 2400,
    u = new Float32Array(d * 3),
    p = [];
  for (let S = 0; S < d; S++)
    p.push([Math.random(), S % 6, Bt(-1, 1), Bt(0, 1), Bt(0.6, 1.4), ((S / 6) | 0) % 4 === 0]);
  let g = new at();
  g.setAttribute("position", new yt(u, 3));
  let x = new Ai(
    g,
    new wi({
      map: jx(),
      color: new Ce(1.7, 0.7, 0.12),
      size: 2.6,
      transparent: !0,
      opacity: 0.9,
      blending: ir,
      depthWrite: !1,
    }),
  );
  x.frustumCulled = !1;
  let m = document.createElement("canvas");
  ((m.width = 64), (m.height = 128));
  let f = m.getContext("2d");
  for (let S = 0; S < 26; S++) {
    let _ = 32 + Bt(-13, 13),
      b = Bt(45, 112),
      N = Bt(3, 10),
      R = f.createRadialGradient(0, 0, 0, 0, 0, 1);
    (R.addColorStop(0, "rgba(255,215,130,.3)"),
      R.addColorStop(1, "rgba(255,90,0,0)"),
      f.save(),
      f.translate(_, b),
      f.scale(N, N * Bt(1.5, 3.5)),
      (f.fillStyle = R),
      f.fillRect(-1, -1, 2, 2),
      f.restore());
  }
  let M = new Xn(m),
    w = new ft(),
    T = [];
  for (let S = 0; S < 110; S++) {
    let _ = new Ji(
      new Ti({ map: M, color: 16747040, transparent: !0, blending: ir, depthWrite: !1, opacity: 0 }),
    );
    _.center.set(0.5, 0.12);
    let b = {
      s: _,
      x: Bt(100, 1100) * (S % 2 ? 1 : -1) * (S < 20 ? 0.25 : 1),
      z: Bt(-1400, 900),
      h: Bt(14, S < 20 ? 26 : 110),
      p: Bt(0, 6),
    };
    (T.push(b), w.add(_));
  }
  let A = new $e(
    new Xt(1, 72, 48),
    new nt({
      uniforms: { time: e, amt: { value: 1 } },
      transparent: !0,
      depthWrite: !1,
      blending: ir,
      vertexShader:
        "varying vec3 o,vn,vv;void main(){o=position;vec4 mv=modelViewMatrix*vec4(position,1.);vn=normalMatrix*normal;vv=-mv.xyz;gl_Position=projectionMatrix*mv;}",
      fragmentShader: `varying vec3 o,vn,vv;uniform float time,amt;${t}
    void main(){float f=abs(dot(normalize(vn),normalize(vv)));float s=fbm(o*7.+vec3(0.,time*.8,-time*2.));
      float low=smoothstep(.5,-.8,o.y);gl_FragColor=vec4(1.,.45,.1,pow(1.-f,2.5)*smoothstep(0.,.5,f)*(.2+low)*smoothstep(.35,.8,s)*1.4*amt);}`,
    }),
  );
  return (
    A.scale.set(175, 62, 235),
    (A.position.z = 10),
    {
      centre: a,
      group: r,
      plasma: x,
      flames: w,
      shield: A,
      R: 9e3,
      LOW: 34,
      update(S, _, b, N, R) {
        ((r.position.y = -9e3 - b), (a.value.y = -9e3 - b), (c.rotation.x += S * 0.011));
        for (let L of T) {
          ((L.z += S * 9e3 * 0.011), L.z > 900 && (L.z -= 2300));
          let F = 1 + 0.3 * Math.sin(_ * 3 + L.p);
          (L.s.position.set(L.x, -b - (L.x * L.x + L.z * L.z) / (2 * 9e3), L.z),
            L.s.scale.set(L.h * 0.6, L.h * F, 1),
            (L.s.material.opacity = 0.7 * Math.min(1, (900 - L.z) / 250, (L.z + 1400) / 250)));
        }
        ((x.visible = R > 0.02), (x.material.opacity = 0.9 * R));
        for (let L = 0; L < d; L++) {
          let F = p[L],
            D = N[F[1]],
            O = (F[0] + _ * 0.9 * F[4]) % 1;
          F[5]
            ? ((u[L * 3] = D.x + F[2] * 1.2),
              (u[L * 3 + 1] = D.y + (D.top - D.y) * O),
              (u[L * 3 + 2] = D.z + 1.5 + (D.topz - D.z) * O))
            : ((u[L * 3] = D.x + F[2] * (2 + O * 16)),
              (u[L * 3 + 1] = -b + Math.sin(O * Math.PI) * (3 + F[3] * 13)),
              (u[L * 3 + 2] = D.z + O * (50 + F[3] * 70)));
        }
        g.attributes.position.needsUpdate = !0;
      },
    }
  );
}
function Pf(i, e) {
  let t = new ft(),
    n = [],
    r = i.clone();
  r.side = qt;
  r.flatShading = !0;
  const glow = new ln({ color: new Ce(0.15, 0.3, 0.6) }),
    hot = new ln({ color: new Ce(2.4, 0.95, 0.2) }),
    L = e - 1;
  for (let [px, py, pz] of [
    [-58, 0.3, 135],
    [58, 0.3, 135],
    [-64.3, 0.3, 135],
    [64.3, 0.3, 135],
    [-70.6, 0.3, 135],
    [70.6, 0.3, 135],
  ]) {
    const c = 1;
    let h = new ft();
    h.position.set(px, py, pz);
    h.scale.setScalar(0.25);
    t.add(h);
    h.rotation.y = Math.PI / 2;
    const W = 20.6,
      T = 4;
    const u = (g, m, x, y, z) => {
        const w = new $e(g, m);
        w.position.set(x, y, z);
        w.castShadow = w.receiveShadow = !0;
        h.add(w);
        return w;
      },
      box = (a, b, d, x, y, z, m = r) => u(new oi(a, b, d), m, x, y, z);
    const beam = (x, y1, z1, y2, z2, th, wd, m = r) => {
      const b = box(th, Math.hypot(y2 - y1, z2 - z1), wd, x, (y1 + y2) / 2, (z1 + z2) / 2, m);
      b.rotation.x = Math.atan2(z2 - z1, y2 - y1);
      return b;
    };
    const core = new oi(5, L, W),
      q = core.attributes.position;
    for (let f = 0; f < q.count; f++) q.getY(f) < 0 && q.setZ(f, (q.getZ(f) * T) / W);
    core.computeVertexNormals();
    u(core, r, 0, -L / 2, 0);
    box(9, 2, W + 1, 0, -1, 0);
    box(8, 2, T + 1, 0, -L + 1, 0);
    for (const s of [-1, 1]) {
      beam(c * 3.6, -2, s * W * 0.47, -L + 2, s * T * 0.45, 2.6, 1.3);
      for (let p = 0; p < 5; p++) {
        const a = (p + 0.08) / 5,
          b = (p + 0.92) / 5,
          Z = (f) => s * (W / 2 + (T / 2 - W / 2) * f + 1.2);
        beam(0, -L * a, Z(a), -L * b, Z(b), 8, 3);
      }
    }
    beam(c * 3.6, -3, -W * 0.43, -3, W * 0.43, 2.6, 1.2);
    for (const [y, z] of [
      [-L * 0.22, -3.4],
      [-L * 0.22, 3.4],
      [-L * 0.46, 0],
    ])
      for (const f of [c, -c]) {
        const d = u(new Hs(2.7, 28), glow, f * 2.7, y, z);
        d.rotation.y = (f * Math.PI) / 2;
        u(new Ws(2.85, 0.5, 8, 28), r, f * 2.8, y, z).rotation.y = Math.PI / 2;
      }
    box(0.5, 0.5, T, c * 2.6, -L + 2.5, 0, hot);
    n.push({ pivot: h, L, x: 0, y: 0, z: 0, top: 0, topz: 0 });
  }
  let a = new P();
  return {
    group: t,
    mouths: n,
    set(o) {
      const p = this.o ?? o;
      this.o = o;
      ((p < 0.02 && o >= 0.02) || (p > 0.98 && o <= 0.98)) && hs.play("scoop", 0.8, 7, 1.8);
      t.visible = o > 0.01;
      for (let l of n) l.pivot.scale.y = 0.25 * Math.max(o, 0.02);
    },
    charge(v) {
      glow.color.setRGB(0.15 + 2 * v, 0.3 + 3.6 * v, 0.6 + 6 * v);
    },
    track() {
      t.updateWorldMatrix(!0, !0);
      for (let o of n)
        (o.pivot.localToWorld(a.set(0, -o.L, 0)),
          (o.x = a.x),
          (o.y = a.y),
          (o.z = a.z),
          o.pivot.getWorldPosition(a),
          (o.top = a.y),
          (o.topz = a.z));
      return n;
    },
  };
}
async function loadPlants(root) {
  const Geo = Object.getPrototypeOf(Xt),
    Attr = Object.getPrototypeOf(new Xt(1).attributes.position.constructor);
  const un = async (s, T) =>
    new T(
      await new Response(
        new Blob([Uint8Array.from(atob(s), (c) => c.charCodeAt(0))])
          .stream()
          .pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer(),
    );
  const tx = {};
  for (const d of window.PLANTS) {
    const g = new Geo();
    g.setAttribute("position", new Attr(await un(d.p, Float32Array), 3));
    g.setAttribute("uv", new Attr(await un(d.u, Float32Array), 2));
    g.setIndex(new Attr(await un(d.i, Uint32Array), 1));
    g.computeVertexNormals();
    const o = { color: new Ce(...d.col), roughness: 0.85, metalness: 0, side: qt };
    if (d.t) {
      const im = new Image();
      im.src = d.t;
      await im.decode();
      const t = (tx[d.mat] = new Xn(im));
      t.colorSpace = Nt;
      t.flipY = !1;
      t.wrapS = t.wrapT = 1000;
    }
    {
      const t = tx[d.mat];
      Object.assign(o, {
        map: t,
        emissiveMap: t,
        emissive: new Ce(0.22, 0.22, 0.2),
        alphaTest: d.cut ? 0.5 : 0,
      });
    }
    const mt = new qn(o);
    for (const [x, z, a, s] of d.m) {
      const m = new $e(g, mt);
      m.position.set(x, 0.2 - (root.userData.drop || 0), z);
      m.rotation.y = a;
      m.scale.setScalar(s);
      m.castShadow = !0;
      m.receiveShadow = !root.userData.drop;
      (window.PM = window.PM || []).push(m);
      root.add(m);
    }
  }
} /* Red Dwarf's observation deck: a clear glass dome over a lit floor, rail and a few crew */
function obsDeck() {
  const g = new ft(),
    R = 4.6,
    H = 3.8,
    std = (c, e, m = 0.6) =>
      new qn({ color: c, metalness: m, roughness: 0.45, emissive: e || new Ce(0, 0, 0) }),
    frame = std(7300955),
    floor = std(3814450, new Ce(0.09, 0.06, 0.035), 0.2),
    lamp = std(0, new Ce(1.6, 1.05, 0.55)),
    desk = std(2764089),
    screen = std(0, new Ce(0.25, 0.8, 1.2)),
    crew = std(1843250, new Ce(0.012, 0.014, 0.022), 0.1),
    skin = std(12159080, new Ce(0.05, 0.03, 0.02), 0),
    add = (geo, mat, x, y, z) => {
      const o = new $e(geo, mat);
      return (o.position.set(x, y, z), g.add(o), o);
    },
    line = (pts, r, mat) => add(new Xr(new Vs(pts), pts.length * 5, r, 8), mat, 0, 0, 0),
    ring = (r, y, w, mat) =>
      line(
        Array.from({ length: 49 }, (_, k) =>
          kh(Math.cos((k / 48) * Math.PI * 2) * r, y, Math.sin((k / 48) * Math.PI * 2) * r),
        ),
        w,
        mat,
      );
  add(new Hs(R, 48), floor, 0, 0.08, 0).rotation.x = -Math.PI / 2;
  (ring(R, 0.12, 0.2, frame), ring(R * 0.93, 0.16, 0.04, lamp), ring(R * 0.7, 1, 0.05, frame));
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    add(new oi(0.08, 0.9, 0.08), frame, Math.cos(a) * R * 0.7, 0.55, Math.sin(a) * R * 0.7);
  }
  (add(new oi(1.3, 0.6, 0.7), desk, 0, 0.38, 0), add(new oi(1.1, 0.06, 0.5), screen, 0, 0.71, 0));
  for (const [x, z] of [
    [-1.9, 0.9],
    [1.7, 1.5],
    [1.2, -2],
    [-0.9, -1.4],
  ])
    (add(new oi(0.34, 0.95, 0.24), crew, x, 0.55, z), add(new Xt(0.19, 12, 10), skin, x, 1.22, z));
  const glass = add(
    new Xt(R, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
    new qn({
      color: 10471656,
      emissive: new Ce(0.02, 0.05, 0.08),
      metalness: 0.1,
      roughness: 0.03,
      transparent: !0,
      opacity: 0.2,
      envMapIntensity: 3,
      depthWrite: !1,
    }),
    0,
    0,
    0,
  );
  glass.scale.y = H / R;
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    line(
      Array.from({ length: 9 }, (_, j) => {
        const t = ((j / 8) * Math.PI) / 2;
        return kh(Math.cos(t) * Math.cos(a) * R, Math.sin(t) * H, Math.cos(t) * Math.sin(a) * R);
      }),
      0.07,
      frame,
    );
  }
  ring(R * Math.cos(0.75), H * Math.sin(0.75), 0.07, frame);
  return (g.children.forEach((o) => (o.userData.fx = !0)), g.position.set(-27.7, 91.15, -324.1), g);
}
function If(i) {
  let e = new ft(),
    t = 10.7,
    n = 7.2,
    s = document.createElement("canvas");
  s.width = s.height = 256;
  let r = s.getContext("2d"),
    a = r.createRadialGradient(128, 128, 8, 128, 128, 128);
  (a.addColorStop(0, "#ffd9a0"),
    a.addColorStop(0.45, "#8a5a2c"),
    a.addColorStop(1, "#1c130c"),
    (r.fillStyle = a),
    r.fillRect(0, 0, 256, 256),
    (r.strokeStyle = "rgba(20,12,6,.8)"),
    (r.lineWidth = 3));
  for (let f of [30, 62, 96]) (r.beginPath(), r.arc(128, 128, f, 0, 7), r.stroke());
  for (let f = 0; f < 12; f++)
    (r.beginPath(),
      r.moveTo(128, 128),
      r.lineTo(128 + 128 * Math.cos((f * Math.PI) / 6), 128 + 128 * Math.sin((f * Math.PI) / 6)),
      r.stroke());
  let o = new Xn(s);
  o.colorSpace = Nt;
  let l = new $e(new Hs(t, 48), new ln({ map: o }));
  ((l.rotation.x = -Math.PI / 2), (l.position.y = 0.15 - 1.6), e.add(l));
  e.userData.drop = 1.6;
  loadPlants(e);
  let g = new $e(
    new Xt(t, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2),
    new qn({
      color: 10471656,
      metalness: 0.1,
      roughness: 0.03,
      transparent: !0,
      opacity: 0.16,
      envMapIntensity: 3,
      depthWrite: !1,
    }),
  );
  ((g.scale.y = n / t), e.add(g));
  let x = (f, M) => {
      let w = new $e(new Xr(new Vs(f), 48, M, 8), i);
      ((w.castShadow = w.receiveShadow = !0), e.add(w));
    },
    m = (f, M) => kh(Math.cos(M) * Math.cos(f) * t, Math.sin(M) * n, Math.cos(M) * Math.sin(f) * t);
  for (let f = 0; f < 12; f++)
    x(
      Array.from({ length: 9 }, (M, w) => m((f * Math.PI) / 6, (w / 8) * Math.PI * 0.47)),
      0.22,
    );
  for (let [f, M] of [
    [0, 0.6],
    [0.55, 0.2],
    [1.05, 0.2],
    [1.48, 0.3],
  ])
    x(
      Array.from({ length: 49 }, (w, T) => m((T / 48) * Math.PI * 2, f)),
      M,
    );
  return e;
}
var Ae = (i) => document.getElementById(i),
  ve = (i, e, t) => new P(i, e, t),
  en = (i, e) => i + Math.random() * (e - i),
  _e = kl.lerp,
  gi = kl.clamp;
async function Gh(i) {
  let e = Uint8Array.from(atob(i.d), (o) => o.charCodeAt(0)),
    t = await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),
    n = new Uint16Array(t, 0, i.nv * 3),
    s = Math.ceil((i.nv * 6) / 4) * 4,
    r = new Float32Array(i.nv * 3);
  for (let o = 0; o < r.length; o++) r[o] = n[o] * i.s + i.min[o % 3];
  let a = new at();
  return (
    a.setAttribute("position", new yt(r, 3)),
    a.setIndex(new yt(new Uint32Array(t.slice(s, s + i.ni * 4)), 1)),
    a
  );
}
function ev() {
  let e = document.createElement("canvas");
  e.width = e.height = 1024;
  let t = e.getContext("2d"),
    n = 7,
    s = () => (n = (n * 16807) % 2147483647) / 2147483647;
  ((t.fillStyle = "#8a857c"),
    t.fillRect(0, 0, 1024, 1024),
    (function a(o, l, c, h, d) {
      if (d > 0 && (c > 190 || h > 190 || s() < 0.75) && (c > 24 || h > 24)) {
        if (c > h) {
          let g = Math.round(c * (0.3 + s() * 0.4));
          (a(o, l, g, h, d - 1), a(o + g, l, c - g, h, d - 1));
        } else {
          let g = Math.round(h * (0.3 + s() * 0.4));
          (a(o, l, c, g, d - 1), a(o, l + g, c, h - g, d - 1));
        }
        return;
      }
      let u = (95 + s() * 85) | 0,
        p = (s() * 16) | 0;
      if (
        ((t.fillStyle = `rgb(${u + p},${(u + p * 0.55) | 0},${u})`),
        t.fillRect(o, l, c, h),
        (t.fillStyle = "rgba(15,12,10,.8)"),
        t.fillRect(o, l, c, 2),
        t.fillRect(o, l, 2, h),
        (t.fillStyle = "rgba(255,245,225,.22)"),
        t.fillRect(o + 2, l + 2, c - 2, 1),
        t.fillRect(o + 2, l + 2, 1, h - 2),
        s() < 0.3)
      ) {
        t.fillStyle = "rgba(20,18,16,.55)";
        for (let g = 7; g < h - 6; g += 6) t.fillRect(o + 6, l + g, c * 0.5, 2);
      }
      if (s() < 0.45) {
        t.fillStyle = "rgba(25,22,20,.75)";
        for (let g = 7; g < c - 4; g += 11)
          (t.fillRect(o + g, l + 6, 2, 2), t.fillRect(o + g, l + h - 7, 2, 2));
      }
    })(0, 0, 1024, 1024, 11));
  for (let a = 0; a < 260; a++) {
    let o = s() * 1024,
      l = s() * 1024,
      c = 10 + s() * 70,
      h = t.createRadialGradient(o, l, 0, o, l, c);
    (h.addColorStop(0, s() < 0.75 ? "rgba(20,14,8,.3)" : "rgba(120,70,35,.22)"),
      h.addColorStop(1, "rgba(20,14,8,0)"),
      (t.fillStyle = h),
      t.fillRect(o - c, l - c, c * 2, c * 2));
  }
  for (let a = 0; a < 9e3; a++)
    ((t.fillStyle = s() < 0.5 ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.14)"),
      t.fillRect(s() * 1024, s() * 1024, s() * 2 + 1, s() < 0.04 ? s() * 30 : 2));
  let r = new Xn(e);
  return ((r.wrapS = r.wrapT = Is), (r.colorSpace = Nt), (r.anisotropy = 8), r);
}
