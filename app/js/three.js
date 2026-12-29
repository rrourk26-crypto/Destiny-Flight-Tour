/* three.js r-2026, Copyright 2010-2026 Three.js Authors, SPDX-License-Identifier: MIT */
var nd = 0,
  Kc = 1,
  id = 2;
var ji = 1,
  sd = 2,
  Zs = 3,
  Li = 0,
  Et = 1,
  qt = 2,
  li = 0,
  Js = 1,
  Nn = 2,
  Qc = 3,
  jc = 4,
  rd = 5;
var es = 100,
  ad = 101,
  od = 102,
  ld = 103,
  cd = 104,
  hd = 200,
  ud = 201,
  dd = 202,
  fd = 203,
  eh = 204,
  th = 205,
  pd = 206,
  md = 207,
  gd = 208,
  _d = 209,
  xd = 210,
  vd = 211,
  yd = 212,
  Md = 213,
  Sd = 214,
  go = 0,
  _o = 1,
  xo = 2,
  Ps = 3,
  vo = 4,
  yo = 5,
  Mo = 6,
  So = 7,
  nh = 0,
  bd = 1,
  Td = 2,
  Yn = 0,
  Kr = 1,
  Qr = 2,
  jr = 3,
  ts = 4,
  ea = 5,
  ta = 6,
  na = 7;
var ih = 300,
  ci = 301,
  Di = 302,
  ia = 303,
  sa = 304,
  Is = 1e3,
  Gn = 1001,
  bo = 1002,
  mt = 1003,
  tl = 1004;
var sh = 1005;
var jt = 1006,
  Ed = 1007;
var ns = 1008;
var tn = 1009,
  rh = 1010,
  ah = 1011,
  $s = 1012,
  nl = 1013,
  Un = 1014,
  Mn = 1015,
  Rt = 1016,
  il = 1017,
  sl = 1018,
  is = 1020,
  oh = 35902,
  lh = 35899,
  ch = 1021,
  hh = 1022,
  Fn = 1023,
  Vn = 1026,
  Zn = 1027,
  uh = 1028,
  rl = 1029,
  Ni = 1030,
  al = 1031;
var ol = 1033,
  ra = 33776,
  aa = 33777,
  oa = 33778,
  la = 33779,
  ll = 35840,
  cl = 35841,
  hl = 35842,
  ul = 35843,
  dl = 36196,
  fl = 37492,
  pl = 37496,
  ml = 37488,
  gl = 37489,
  ca = 37490,
  _l = 37491,
  xl = 37808,
  vl = 37809,
  yl = 37810,
  Ml = 37811,
  Sl = 37812,
  bl = 37813,
  Tl = 37814,
  El = 37815,
  wl = 37816,
  Al = 37817,
  Rl = 37818,
  Cl = 37819,
  Pl = 37820,
  Il = 37821,
  Ll = 36492,
  Dl = 36494,
  Nl = 36495,
  Ul = 36283,
  Fl = 36284,
  ha = 36285,
  Ol = 36286;
var Rr = 2300,
  To = 2301,
  fo = 2302,
  Vc = 2303,
  Wc = 2400,
  Xc = 2401,
  qc = 2402;
var wd = 3200;
var Bl = 0,
  Ad = 1,
  hi = "",
  Nt = "srgb",
  Cr = "srgb-linear",
  Pr = "linear",
  Qe = "srgb";
var po = 7680;
var Rd = 519,
  Cd = 512,
  Pd = 513,
  Id = 514,
  dh = 515,
  Ld = 516,
  Dd = 517,
  fh = 518,
  ph = 519,
  mh = 35044;
var gh = "300 es",
  xn = 2e3,
  Ls = 2001;
function tp(i) {
  for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return !0;
  return !1;
}
var np = {
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  Float32Array,
  Float64Array,
};
typeof Float16Array < "u" && (np.Float16Array = Float16Array);
function ip(i) {
  return ArrayBuffer.isView(i) && !(i instanceof DataView);
}
function Ds(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Nd() {
  let i = Ds("canvas");
  return ((i.style.display = "block"), i);
}
var gu = {},
  Ns = null;
function Ir(...i) {
  let e = "THREE." + i.shift();
  Ns ? Ns("log", e, ...i) : console.log(e, ...i);
}
function Ud(i) {
  let e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    let t = i[1];
    t && t.isStackTrace
      ? (i[0] += " " + t.getLocation())
      : (i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.');
  }
  return i;
}
function Pe(...i) {
  i = Ud(i);
  let e = "THREE." + i.shift();
  if (Ns) Ns("warn", e, ...i);
  else {
    let t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function Le(...i) {
  i = Ud(i);
  let e = "THREE." + i.shift();
  if (Ns) Ns("error", e, ...i);
  else {
    let t = i[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
  }
}
function Hn(...i) {
  let e = i.join(" ");
  e in gu || ((gu[e] = !0), Pe(...i));
}
function Fd(i, e, t) {
  return new Promise(function (n, s) {
    function r() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
var Od = { [go]: go, [xo]: Mo, [vo]: vo, [Ps]: yo, [_o]: _o, [Mo]: xo, [So]: So, [yo]: Ps },
  Wn = class {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      (n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t));
    }
    hasEventListener(e, t) {
      let n = this._listeners;
      return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      let n = this._listeners;
      if (n === void 0) return;
      let s = n[e];
      if (s !== void 0) {
        let r = s.indexOf(t);
        r !== -1 && s.splice(r, 1);
      }
    }
    dispatchEvent(e) {
      let t = this._listeners;
      if (t === void 0) return;
      let n = t[e.type];
      if (n !== void 0) {
        e.target = this;
        let s = n.slice(0);
        for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
        e.target = null;
      }
    }
  },
  Ht = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "0a",
    "0b",
    "0c",
    "0d",
    "0e",
    "0f",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "1a",
    "1b",
    "1c",
    "1d",
    "1e",
    "1f",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "2a",
    "2b",
    "2c",
    "2d",
    "2e",
    "2f",
    "30",
    "31",
    "32",
    "33",
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "3a",
    "3b",
    "3c",
    "3d",
    "3e",
    "3f",
    "40",
    "41",
    "42",
    "43",
    "44",
    "45",
    "46",
    "47",
    "48",
    "49",
    "4a",
    "4b",
    "4c",
    "4d",
    "4e",
    "4f",
    "50",
    "51",
    "52",
    "53",
    "54",
    "55",
    "56",
    "57",
    "58",
    "59",
    "5a",
    "5b",
    "5c",
    "5d",
    "5e",
    "5f",
    "60",
    "61",
    "62",
    "63",
    "64",
    "65",
    "66",
    "67",
    "68",
    "69",
    "6a",
    "6b",
    "6c",
    "6d",
    "6e",
    "6f",
    "70",
    "71",
    "72",
    "73",
    "74",
    "75",
    "76",
    "77",
    "78",
    "79",
    "7a",
    "7b",
    "7c",
    "7d",
    "7e",
    "7f",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "88",
    "89",
    "8a",
    "8b",
    "8c",
    "8d",
    "8e",
    "8f",
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "9a",
    "9b",
    "9c",
    "9d",
    "9e",
    "9f",
    "a0",
    "a1",
    "a2",
    "a3",
    "a4",
    "a5",
    "a6",
    "a7",
    "a8",
    "a9",
    "aa",
    "ab",
    "ac",
    "ad",
    "ae",
    "af",
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "ba",
    "bb",
    "bc",
    "bd",
    "be",
    "bf",
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
    "ca",
    "cb",
    "cc",
    "cd",
    "ce",
    "cf",
    "d0",
    "d1",
    "d2",
    "d3",
    "d4",
    "d5",
    "d6",
    "d7",
    "d8",
    "d9",
    "da",
    "db",
    "dc",
    "dd",
    "de",
    "df",
    "e0",
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "ea",
    "eb",
    "ec",
    "ed",
    "ee",
    "ef",
    "f0",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "fa",
    "fb",
    "fc",
    "fd",
    "fe",
    "ff",
  ],
  _u = 1234567,
  Tr = Math.PI / 180,
  Us = 180 / Math.PI;
function Ui() {
  let i = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0;
  return (
    Ht[i & 255] +
    Ht[(i >> 8) & 255] +
    Ht[(i >> 16) & 255] +
    Ht[(i >> 24) & 255] +
    "-" +
    Ht[e & 255] +
    Ht[(e >> 8) & 255] +
    "-" +
    Ht[((e >> 16) & 15) | 64] +
    Ht[(e >> 24) & 255] +
    "-" +
    Ht[(t & 63) | 128] +
    Ht[(t >> 8) & 255] +
    "-" +
    Ht[(t >> 16) & 255] +
    Ht[(t >> 24) & 255] +
    Ht[n & 255] +
    Ht[(n >> 8) & 255] +
    Ht[(n >> 16) & 255] +
    Ht[(n >> 24) & 255]
  ).toLowerCase();
}
function Ve(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function _h(i, e) {
  return ((i % e) + e) % e;
}
function sp(i, e, t, n, s) {
  return n + ((i - e) * (s - n)) / (t - e);
}
function rp(i, e, t) {
  return i !== e ? (t - i) / (e - i) : 0;
}
function Er(i, e, t) {
  return (1 - t) * i + t * e;
}
function ap(i, e, t, n) {
  return Er(i, e, 1 - Math.exp(-t * n));
}
function op(i, e = 1) {
  return e - Math.abs(_h(i, e * 2) - e);
}
function lp(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : ((i = (i - e) / (t - e)), i * i * (3 - 2 * i));
}
function cp(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : ((i = (i - e) / (t - e)), i * i * i * (i * (i * 6 - 15) + 10));
}
function hp(i, e) {
  return i + Math.floor(Math.random() * (e - i + 1));
}
function up(i, e) {
  return i + Math.random() * (e - i);
}
function dp(i) {
  return i * (0.5 - Math.random());
}
function fp(i) {
  i !== void 0 && (_u = i);
  let e = (_u += 1831565813);
  return (
    (e = Math.imul(e ^ (e >>> 15), e | 1)),
    (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  );
}
function pp(i) {
  return i * Tr;
}
function mp(i) {
  return i * Us;
}
function gp(i) {
  return i > 0 && Number.isInteger(i) && 2 ** Math.round(Math.log2(i)) === i;
}
function _p(i) {
  return Math.pow(2, Math.ceil(Math.log2(i)));
}
function ua(i) {
  return Math.pow(2, Math.floor(Math.log2(i)));
}
function xp(i, e, t, n, s) {
  let r = Math.cos,
    a = Math.sin,
    o = r(t / 2),
    l = a(t / 2),
    c = r((e + n) / 2),
    h = a((e + n) / 2),
    d = r((e - n) / 2),
    u = a((e - n) / 2),
    p = r((n - e) / 2),
    g = a((n - e) / 2);
  switch (s) {
    case "XYX":
      i.set(o * h, l * d, l * u, o * c);
      break;
    case "YZY":
      i.set(l * u, o * h, l * d, o * c);
      break;
    case "ZXZ":
      i.set(l * d, l * u, o * h, o * c);
      break;
    case "XZX":
      i.set(o * h, l * g, l * p, o * c);
      break;
    case "YXY":
      i.set(l * p, o * h, l * g, o * c);
      break;
    case "ZYZ":
      i.set(l * g, l * p, o * h, o * c);
      break;
    default:
      Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function zl(i) {
  switch (i.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function xh(i, e) {
  if (e.constructor === Float32Array || (typeof Float16Array < "u" && e.constructor === Float16Array))
    return i;
  let t = zl(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(i / t, -1);
}
function vh(i, e) {
  if (e.constructor === Float32Array || (typeof Float16Array < "u" && e.constructor === Float16Array))
    return i;
  let t = zl(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(i * t);
}
var kl = {
    DEG2RAD: Tr,
    RAD2DEG: Us,
    generateUUID: Ui,
    clamp: Ve,
    euclideanModulo: _h,
    mapLinear: sp,
    inverseLerp: rp,
    lerp: Er,
    damp: ap,
    pingpong: op,
    smoothstep: lp,
    smootherstep: cp,
    randInt: hp,
    randFloat: up,
    randFloatSpread: dp,
    seededRandom: fp,
    degToRad: pp,
    radToDeg: mp,
    isPowerOfTwo: gp,
    ceilPowerOfTwo: _p,
    floorPowerOfTwo: ua,
    setQuaternionFromProperEuler: xp,
    normalize: vh,
    denormalize: xh,
  },
  ce = class {
    static {
      this.prototype.isVector2 = !0;
    }
    constructor(e = 0, t = 0) {
      ((this.x = e), (this.y = t));
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return ((this.x = e), (this.y = t), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), this);
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      let t = this.x,
        n = this.y,
        s = e.elements;
      return ((this.x = s[0] * t + s[3] * n + s[6]), (this.y = s[1] * t + s[4] * n + s[7]), this);
    }
    min(e) {
      return ((this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), this);
    }
    max(e) {
      return ((this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), this);
    }
    clamp(e, t) {
      return ((this.x = Ve(this.x, e.x, t.x)), (this.y = Ve(this.y, e.y, t.y)), this);
    }
    clampScalar(e, t) {
      return ((this.x = Ve(this.x, e, t)), (this.y = Ve(this.y, e, t)), this);
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Ve(n, e, t));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let n = this.dot(e) / t;
      return Math.acos(Ve(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x,
        n = this.y - e.y;
      return t * t + n * n;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return ((this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), this);
    }
    lerpVectors(e, t, n) {
      return ((this.x = e.x + (t.x - e.x) * n), (this.y = e.y + (t.y - e.y) * n), this);
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), this);
    }
    rotateAround(e, t) {
      let n = Math.cos(t),
        s = Math.sin(t),
        r = this.x - e.x,
        a = this.y - e.y;
      return ((this.x = r * n - a * s + e.x), (this.y = r * s + a * n + e.y), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y);
    }
  },
  vn = class {
    constructor(e = 0, t = 0, n = 0, s = 1) {
      ((this.isQuaternion = !0), (this._x = e), (this._y = t), (this._z = n), (this._w = s));
    }
    static slerpFlat(e, t, n, s, r, a, o) {
      let l = n[s + 0],
        c = n[s + 1],
        h = n[s + 2],
        d = n[s + 3],
        u = r[a + 0],
        p = r[a + 1],
        g = r[a + 2],
        x = r[a + 3];
      if (d !== x || l !== u || c !== p || h !== g) {
        let m = l * u + c * p + h * g + d * x;
        m < 0 && ((u = -u), (p = -p), (g = -g), (x = -x), (m = -m));
        let f = 1 - o;
        if (m < 0.9995) {
          let M = Math.acos(m),
            w = Math.sin(M);
          ((f = Math.sin(f * M) / w),
            (o = Math.sin(o * M) / w),
            (l = l * f + u * o),
            (c = c * f + p * o),
            (h = h * f + g * o),
            (d = d * f + x * o));
        } else {
          ((l = l * f + u * o), (c = c * f + p * o), (h = h * f + g * o), (d = d * f + x * o));
          let M = 1 / Math.sqrt(l * l + c * c + h * h + d * d);
          ((l *= M), (c *= M), (h *= M), (d *= M));
        }
      }
      ((e[t] = l), (e[t + 1] = c), (e[t + 2] = h), (e[t + 3] = d));
    }
    static multiplyQuaternionsFlat(e, t, n, s, r, a) {
      let o = n[s],
        l = n[s + 1],
        c = n[s + 2],
        h = n[s + 3],
        d = r[a],
        u = r[a + 1],
        p = r[a + 2],
        g = r[a + 3];
      return (
        (e[t] = o * g + h * d + l * p - c * u),
        (e[t + 1] = l * g + h * u + c * d - o * p),
        (e[t + 2] = c * g + h * p + o * u - l * d),
        (e[t + 3] = h * g - o * d - l * u - c * p),
        e
      );
    }
    get x() {
      return this._x;
    }
    set x(e) {
      ((this._x = e), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(e) {
      ((this._y = e), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(e) {
      ((this._z = e), this._onChangeCallback());
    }
    get w() {
      return this._w;
    }
    set w(e) {
      ((this._w = e), this._onChangeCallback());
    }
    set(e, t, n, s) {
      return ((this._x = e), (this._y = t), (this._z = n), (this._w = s), this._onChangeCallback(), this);
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(e) {
      return (
        (this._x = e.x),
        (this._y = e.y),
        (this._z = e.z),
        (this._w = e.w),
        this._onChangeCallback(),
        this
      );
    }
    setFromEuler(e, t = !0) {
      let n = e._x,
        s = e._y,
        r = e._z,
        a = e._order,
        o = Math.cos,
        l = Math.sin,
        c = o(n / 2),
        h = o(s / 2),
        d = o(r / 2),
        u = l(n / 2),
        p = l(s / 2),
        g = l(r / 2);
      switch (a) {
        case "XYZ":
          ((this._x = u * h * d + c * p * g),
            (this._y = c * p * d - u * h * g),
            (this._z = c * h * g + u * p * d),
            (this._w = c * h * d - u * p * g));
          break;
        case "YXZ":
          ((this._x = u * h * d + c * p * g),
            (this._y = c * p * d - u * h * g),
            (this._z = c * h * g - u * p * d),
            (this._w = c * h * d + u * p * g));
          break;
        case "ZXY":
          ((this._x = u * h * d - c * p * g),
            (this._y = c * p * d + u * h * g),
            (this._z = c * h * g + u * p * d),
            (this._w = c * h * d - u * p * g));
          break;
        case "ZYX":
          ((this._x = u * h * d - c * p * g),
            (this._y = c * p * d + u * h * g),
            (this._z = c * h * g - u * p * d),
            (this._w = c * h * d + u * p * g));
          break;
        case "YZX":
          ((this._x = u * h * d + c * p * g),
            (this._y = c * p * d + u * h * g),
            (this._z = c * h * g - u * p * d),
            (this._w = c * h * d - u * p * g));
          break;
        case "XZY":
          ((this._x = u * h * d - c * p * g),
            (this._y = c * p * d - u * h * g),
            (this._z = c * h * g + u * p * d),
            (this._w = c * h * d + u * p * g));
          break;
        default:
          Pe("Quaternion: .setFromEuler() encountered an unknown order: " + a);
      }
      return (t === !0 && this._onChangeCallback(), this);
    }
    setFromAxisAngle(e, t) {
      let n = t / 2,
        s = Math.sin(n);
      return (
        (this._x = e.x * s),
        (this._y = e.y * s),
        (this._z = e.z * s),
        (this._w = Math.cos(n)),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(e) {
      let t = e.elements,
        n = t[0],
        s = t[4],
        r = t[8],
        a = t[1],
        o = t[5],
        l = t[9],
        c = t[2],
        h = t[6],
        d = t[10],
        u = n + o + d;
      if (u > 0) {
        let p = 0.5 / Math.sqrt(u + 1);
        ((this._w = 0.25 / p), (this._x = (h - l) * p), (this._y = (r - c) * p), (this._z = (a - s) * p));
      } else if (n > o && n > d) {
        let p = 2 * Math.sqrt(1 + n - o - d);
        ((this._w = (h - l) / p), (this._x = 0.25 * p), (this._y = (s + a) / p), (this._z = (r + c) / p));
      } else if (o > d) {
        let p = 2 * Math.sqrt(1 + o - n - d);
        ((this._w = (r - c) / p), (this._x = (s + a) / p), (this._y = 0.25 * p), (this._z = (l + h) / p));
      } else {
        let p = 2 * Math.sqrt(1 + d - n - o);
        ((this._w = (a - s) / p), (this._x = (r + c) / p), (this._y = (l + h) / p), (this._z = 0.25 * p));
      }
      return (this._onChangeCallback(), this);
    }
    setFromUnitVectors(e, t) {
      let n = e.dot(t) + 1;
      return (
        n < 1e-8
          ? ((n = 0),
            Math.abs(e.x) > Math.abs(e.z)
              ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = n))
              : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = n)))
          : ((this._x = e.y * t.z - e.z * t.y),
            (this._y = e.z * t.x - e.x * t.z),
            (this._z = e.x * t.y - e.y * t.x),
            (this._w = n)),
        this.normalize()
      );
    }
    angleTo(e) {
      return 2 * Math.acos(Math.abs(Ve(this.dot(e), -1, 1)));
    }
    rotateTowards(e, t) {
      let n = this.angleTo(e);
      if (n === 0) return this;
      let s = Math.min(1, t / n);
      return (this.slerp(e, s), this);
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
    }
    dot(e) {
      return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let e = this.length();
      return (
        e === 0
          ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
          : ((e = 1 / e),
            (this._x = this._x * e),
            (this._y = this._y * e),
            (this._z = this._z * e),
            (this._w = this._w * e)),
        this._onChangeCallback(),
        this
      );
    }
    multiply(e) {
      return this.multiplyQuaternions(this, e);
    }
    premultiply(e) {
      return this.multiplyQuaternions(e, this);
    }
    multiplyQuaternions(e, t) {
      let n = e._x,
        s = e._y,
        r = e._z,
        a = e._w,
        o = t._x,
        l = t._y,
        c = t._z,
        h = t._w;
      return (
        (this._x = n * h + a * o + s * c - r * l),
        (this._y = s * h + a * l + r * o - n * c),
        (this._z = r * h + a * c + n * l - s * o),
        (this._w = a * h - n * o - s * l - r * c),
        this._onChangeCallback(),
        this
      );
    }
    slerp(e, t) {
      let n = e._x,
        s = e._y,
        r = e._z,
        a = e._w,
        o = this.dot(e);
      o < 0 && ((n = -n), (s = -s), (r = -r), (a = -a), (o = -o));
      let l = 1 - t;
      if (o < 0.9995) {
        let c = Math.acos(o),
          h = Math.sin(c);
        ((l = Math.sin(l * c) / h),
          (t = Math.sin(t * c) / h),
          (this._x = this._x * l + n * t),
          (this._y = this._y * l + s * t),
          (this._z = this._z * l + r * t),
          (this._w = this._w * l + a * t),
          this._onChangeCallback());
      } else
        ((this._x = this._x * l + n * t),
          (this._y = this._y * l + s * t),
          (this._z = this._z * l + r * t),
          (this._w = this._w * l + a * t),
          this.normalize());
      return this;
    }
    slerpQuaternions(e, t, n) {
      return this.copy(e).slerp(t, n);
    }
    random() {
      let e = 2 * Math.PI * Math.random(),
        t = 2 * Math.PI * Math.random(),
        n = Math.random(),
        s = Math.sqrt(1 - n),
        r = Math.sqrt(n);
      return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
    }
    fromArray(e, t = 0) {
      return (
        (this._x = e[t]),
        (this._y = e[t + 1]),
        (this._z = e[t + 2]),
        (this._w = e[t + 3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._w), e);
    }
    fromBufferAttribute(e, t) {
      return (
        (this._x = e.getX(t)),
        (this._y = e.getY(t)),
        (this._z = e.getZ(t)),
        (this._w = e.getW(t)),
        this._onChangeCallback(),
        this
      );
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(e) {
      return ((this._onChangeCallback = e), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._w);
    }
  },
  P = class {
    static {
      this.prototype.isVector3 = !0;
    }
    constructor(e = 0, t = 0, n = 0) {
      ((this.x = e), (this.y = t), (this.z = n));
    }
    set(e, t, n) {
      return (n === void 0 && (n = this.z), (this.x = e), (this.y = t), (this.z = n), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), (this.z = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setZ(e) {
      return ((this.z = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("THREE.Vector3: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("THREE.Vector3: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), (this.z = e.z), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), (this.z += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), (this.z -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), (this.z *= e), this);
    }
    multiplyVectors(e, t) {
      return ((this.x = e.x * t.x), (this.y = e.y * t.y), (this.z = e.z * t.z), this);
    }
    applyEuler(e) {
      return this.applyQuaternion(xu.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(xu.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      let t = this.x,
        n = this.y,
        s = this.z,
        r = e.elements;
      return (
        (this.x = r[0] * t + r[3] * n + r[6] * s),
        (this.y = r[1] * t + r[4] * n + r[7] * s),
        (this.z = r[2] * t + r[5] * n + r[8] * s),
        this
      );
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      let t = this.x,
        n = this.y,
        s = this.z,
        r = e.elements,
        a = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
      return (
        (this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * a),
        (this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * a),
        (this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * a),
        this
      );
    }
    applyQuaternion(e) {
      let t = this.x,
        n = this.y,
        s = this.z,
        r = e.x,
        a = e.y,
        o = e.z,
        l = e.w,
        c = 2 * (a * s - o * n),
        h = 2 * (o * t - r * s),
        d = 2 * (r * n - a * t);
      return (
        (this.x = t + l * c + a * d - o * h),
        (this.y = n + l * h + o * c - r * d),
        (this.z = s + l * d + r * h - a * c),
        this
      );
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      let t = this.x,
        n = this.y,
        s = this.z,
        r = e.elements;
      return (
        (this.x = r[0] * t + r[4] * n + r[8] * s),
        (this.y = r[1] * t + r[5] * n + r[9] * s),
        (this.z = r[2] * t + r[6] * n + r[10] * s),
        this.normalize()
      );
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return (
        (this.x = Math.min(this.x, e.x)),
        (this.y = Math.min(this.y, e.y)),
        (this.z = Math.min(this.z, e.z)),
        this
      );
    }
    max(e) {
      return (
        (this.x = Math.max(this.x, e.x)),
        (this.y = Math.max(this.y, e.y)),
        (this.z = Math.max(this.z, e.z)),
        this
      );
    }
    clamp(e, t) {
      return (
        (this.x = Ve(this.x, e.x, t.x)),
        (this.y = Ve(this.y, e.y, t.y)),
        (this.z = Ve(this.z, e.z, t.z)),
        this
      );
    }
    clampScalar(e, t) {
      return ((this.x = Ve(this.x, e, t)), (this.y = Ve(this.y, e, t)), (this.z = Ve(this.z, e, t)), this);
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Ve(n, e, t));
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        this
      );
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        this
      );
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return (
        (this.x += (e.x - this.x) * t),
        (this.y += (e.y - this.y) * t),
        (this.z += (e.z - this.z) * t),
        this
      );
    }
    lerpVectors(e, t, n) {
      return (
        (this.x = e.x + (t.x - e.x) * n),
        (this.y = e.y + (t.y - e.y) * n),
        (this.z = e.z + (t.z - e.z) * n),
        this
      );
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      let n = e.x,
        s = e.y,
        r = e.z,
        a = t.x,
        o = t.y,
        l = t.z;
      return ((this.x = s * l - r * o), (this.y = r * a - n * l), (this.z = n * o - s * a), this);
    }
    projectOnVector(e) {
      let t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      let n = e.dot(this) / t;
      return this.copy(e).multiplyScalar(n);
    }
    projectOnPlane(e) {
      return (gc.copy(this).projectOnVector(e), this.sub(gc));
    }
    reflect(e) {
      return this.sub(gc.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let n = this.dot(e) / t;
      return Math.acos(Ve(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x,
        n = this.y - e.y,
        s = this.z - e.z;
      return t * t + n * n + s * s;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, n) {
      let s = Math.sin(t) * e;
      return ((this.x = s * Math.sin(n)), (this.y = Math.cos(t) * e), (this.z = s * Math.cos(n)), this);
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, n) {
      return ((this.x = e * Math.sin(t)), (this.y = n), (this.z = e * Math.cos(t)), this);
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), this);
    }
    setFromMatrixScale(e) {
      let t = this.setFromMatrixColumn(e, 0).length(),
        n = this.setFromMatrixColumn(e, 1).length(),
        s = this.setFromMatrixColumn(e, 2).length();
      return ((this.x = t), (this.y = n), (this.z = s), this);
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    setFromEuler(e) {
      return ((this.x = e._x), (this.y = e._y), (this.z = e._z), this);
    }
    setFromColor(e) {
      return ((this.x = e.r), (this.y = e.g), (this.z = e.b), this);
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
    }
    randomDirection() {
      let e = Math.random() * Math.PI * 2,
        t = Math.random() * 2 - 1,
        n = Math.sqrt(1 - t * t);
      return ((this.x = n * Math.cos(e)), (this.y = t), (this.z = n * Math.sin(e)), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z);
    }
  },
  gc = new P(),
  xu = new vn(),
  Oe = class {
    static {
      this.prototype.isMatrix3 = !0;
    }
    constructor(e, t, n, s, r, a, o, l, c) {
      ((this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]), e !== void 0 && this.set(e, t, n, s, r, a, o, l, c));
    }
    set(e, t, n, s, r, a, o, l, c) {
      let h = this.elements;
      return (
        (h[0] = e),
        (h[1] = s),
        (h[2] = o),
        (h[3] = t),
        (h[4] = r),
        (h[5] = l),
        (h[6] = n),
        (h[7] = a),
        (h[8] = c),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
    }
    copy(e) {
      let t = this.elements,
        n = e.elements;
      return (
        (t[0] = n[0]),
        (t[1] = n[1]),
        (t[2] = n[2]),
        (t[3] = n[3]),
        (t[4] = n[4]),
        (t[5] = n[5]),
        (t[6] = n[6]),
        (t[7] = n[7]),
        (t[8] = n[8]),
        this
      );
    }
    extractBasis(e, t, n) {
      return (
        e.setFromMatrix3Column(this, 0),
        t.setFromMatrix3Column(this, 1),
        n.setFromMatrix3Column(this, 2),
        this
      );
    }
    setFromMatrix4(e) {
      let t = e.elements;
      return (this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this);
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements,
        s = t.elements,
        r = this.elements,
        a = n[0],
        o = n[3],
        l = n[6],
        c = n[1],
        h = n[4],
        d = n[7],
        u = n[2],
        p = n[5],
        g = n[8],
        x = s[0],
        m = s[3],
        f = s[6],
        M = s[1],
        w = s[4],
        T = s[7],
        A = s[2],
        S = s[5],
        _ = s[8];
      return (
        (r[0] = a * x + o * M + l * A),
        (r[3] = a * m + o * w + l * S),
        (r[6] = a * f + o * T + l * _),
        (r[1] = c * x + h * M + d * A),
        (r[4] = c * m + h * w + d * S),
        (r[7] = c * f + h * T + d * _),
        (r[2] = u * x + p * M + g * A),
        (r[5] = u * m + p * w + g * S),
        (r[8] = u * f + p * T + g * _),
        this
      );
    }
    multiplyScalar(e) {
      let t = this.elements;
      return (
        (t[0] *= e),
        (t[3] *= e),
        (t[6] *= e),
        (t[1] *= e),
        (t[4] *= e),
        (t[7] *= e),
        (t[2] *= e),
        (t[5] *= e),
        (t[8] *= e),
        this
      );
    }
    determinant() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        s = e[2],
        r = e[3],
        a = e[4],
        o = e[5],
        l = e[6],
        c = e[7],
        h = e[8];
      return t * a * h - t * o * c - n * r * h + n * o * l + s * r * c - s * a * l;
    }
    invert() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        s = e[2],
        r = e[3],
        a = e[4],
        o = e[5],
        l = e[6],
        c = e[7],
        h = e[8],
        d = h * a - o * c,
        u = o * l - h * r,
        p = c * r - a * l,
        g = t * d + n * u + s * p;
      if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let x = 1 / g;
      return (
        (e[0] = d * x),
        (e[1] = (s * c - h * n) * x),
        (e[2] = (o * n - s * a) * x),
        (e[3] = u * x),
        (e[4] = (h * t - s * l) * x),
        (e[5] = (s * r - o * t) * x),
        (e[6] = p * x),
        (e[7] = (n * l - c * t) * x),
        (e[8] = (a * t - n * r) * x),
        this
      );
    }
    transpose() {
      let e,
        t = this.elements;
      return (
        (e = t[1]),
        (t[1] = t[3]),
        (t[3] = e),
        (e = t[2]),
        (t[2] = t[6]),
        (t[6] = e),
        (e = t[5]),
        (t[5] = t[7]),
        (t[7] = e),
        this
      );
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let t = this.elements;
      return (
        (e[0] = t[0]),
        (e[1] = t[3]),
        (e[2] = t[6]),
        (e[3] = t[1]),
        (e[4] = t[4]),
        (e[5] = t[7]),
        (e[6] = t[2]),
        (e[7] = t[5]),
        (e[8] = t[8]),
        this
      );
    }
    setUvTransform(e, t, n, s, r, a, o) {
      let l = Math.cos(r),
        c = Math.sin(r);
      return (
        this.set(
          n * l,
          n * c,
          -n * (l * a + c * o) + a + e,
          -s * c,
          s * l,
          -s * (-c * a + l * o) + o + t,
          0,
          0,
          1,
        ),
        this
      );
    }
    scale(e, t) {
      return (
        Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),
        this.premultiply(_c.makeScale(e, t)),
        this
      );
    }
    rotate(e) {
      return (
        Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),
        this.premultiply(_c.makeRotation(-e)),
        this
      );
    }
    translate(e, t) {
      return (
        Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),
        this.premultiply(_c.makeTranslation(e, t)),
        this
      );
    }
    makeTranslation(e, t) {
      return (
        e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1),
        this
      );
    }
    makeRotation(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      return (this.set(t, -n, 0, n, t, 0, 0, 0, 1), this);
    }
    makeScale(e, t) {
      return (this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this);
    }
    equals(e) {
      let t = this.elements,
        n = e.elements;
      for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return (
        (e[t] = n[0]),
        (e[t + 1] = n[1]),
        (e[t + 2] = n[2]),
        (e[t + 3] = n[3]),
        (e[t + 4] = n[4]),
        (e[t + 5] = n[5]),
        (e[t + 6] = n[6]),
        (e[t + 7] = n[7]),
        (e[t + 8] = n[8]),
        e
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  _c = new Oe(),
  vu = new Oe().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322,
  ),
  yu = new Oe().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function vp() {
  let i = {
      enabled: !0,
      workingColorSpace: Cr,
      spaces: {},
      convert: function (s, r, a) {
        return (
          this.enabled === !1 ||
            r === a ||
            !r ||
            !a ||
            (this.spaces[r].transfer === Qe && ((s.r = ri(s.r)), (s.g = ri(s.g)), (s.b = ri(s.b))),
            this.spaces[r].primaries !== this.spaces[a].primaries &&
              (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)),
            this.spaces[a].transfer === Qe && ((s.r = Cs(s.r)), (s.g = Cs(s.g)), (s.b = Cs(s.b)))),
          s
        );
      },
      workingToColorSpace: function (s, r) {
        return this.convert(s, this.workingColorSpace, r);
      },
      colorSpaceToWorking: function (s, r) {
        return this.convert(s, r, this.workingColorSpace);
      },
      getPrimaries: function (s) {
        return this.spaces[s].primaries;
      },
      getTransfer: function (s) {
        return s === hi ? Pr : this.spaces[s].transfer;
      },
      getToneMappingMode: function (s) {
        return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
        return s.fromArray(this.spaces[r].luminanceCoefficients);
      },
      define: function (s) {
        Object.assign(this.spaces, s);
      },
      _getMatrix: function (s, r, a) {
        return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ);
      },
      _getDrawingBufferColorSpace: function (s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    t = [0.2126, 0.7152, 0.0722],
    n = [0.3127, 0.329];
  return (
    i.define({
      [Cr]: {
        primaries: e,
        whitePoint: n,
        transfer: Pr,
        toXYZ: vu,
        fromXYZ: yu,
        luminanceCoefficients: t,
        workingColorSpaceConfig: { unpackColorSpace: Nt },
        outputColorSpaceConfig: { drawingBufferColorSpace: Nt },
      },
      [Nt]: {
        primaries: e,
        whitePoint: n,
        transfer: Qe,
        toXYZ: vu,
        fromXYZ: yu,
        luminanceCoefficients: t,
        outputColorSpaceConfig: { drawingBufferColorSpace: Nt },
      },
    }),
    i
  );
}
var Xe = vp();
function ri(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Cs(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
var us,
  Eo = class {
    static getDataURL(e, t = "image/png") {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
      let n;
      if (e instanceof HTMLCanvasElement) n = e;
      else {
        (us === void 0 && (us = Ds("canvas")), (us.width = e.width), (us.height = e.height));
        let s = us.getContext("2d");
        (e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height),
          (n = us));
      }
      return n.toDataURL(t);
    }
    static sRGBToLinear(e) {
      if (
        (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
      ) {
        let t = Ds("canvas");
        ((t.width = e.width), (t.height = e.height));
        let n = t.getContext("2d");
        n.drawImage(e, 0, 0, e.width, e.height);
        let s = n.getImageData(0, 0, e.width, e.height),
          r = s.data;
        for (let a = 0; a < r.length; a++) r[a] = ri(r[a] / 255) * 255;
        return (n.putImageData(s, 0, 0), t);
      } else if (e.data) {
        let t = e.data.slice(0);
        for (let n = 0; n < t.length; n++)
          t instanceof Uint8Array || t instanceof Uint8ClampedArray
            ? (t[n] = Math.floor(ri(t[n] / 255) * 255))
            : (t[n] = ri(t[n]));
        return { data: t, width: e.width, height: e.height };
      } else
        return (
          Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),
          e
        );
    }
  },
  yp = 0,
  Fs = class {
    constructor(e = null) {
      ((this.isTextureSource = !0),
        Object.defineProperty(this, "id", { value: yp++ }),
        (this.uuid = Ui()),
        (this.data = e),
        (this.dataReady = !0),
        (this.version = 0));
    }
    getSize(e) {
      let t = this.data;
      return (
        typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement
          ? e.set(t.videoWidth, t.videoHeight, 0)
          : typeof VideoFrame < "u" && t instanceof VideoFrame
            ? e.set(t.displayWidth, t.displayHeight, 0)
            : t !== null
              ? e.set(t.width || 0, t.height || 0, t.depth || 0)
              : e.set(0, 0, 0),
        e
      );
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
      let n = { uuid: this.uuid, url: "" },
        s = this.data;
      if (s !== null) {
        let r;
        if (Array.isArray(s)) {
          r = [];
          for (let a = 0, o = s.length; a < o; a++)
            s[a].isDataTexture ? r.push(xc(s[a].image)) : r.push(xc(s[a]));
        } else r = xc(s);
        n.url = r;
      }
      return (t || (e.images[this.uuid] = n), n);
    }
  };
function xc(i) {
  return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
    ? Eo.getDataURL(i)
    : i.data
      ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name }
      : (Pe("Texture: Unable to serialize Texture."), {});
}
var Mp = 0,
  vc = new P(),
  Wt = class i extends Wn {
    constructor(
      e = i.DEFAULT_IMAGE,
      t = i.DEFAULT_MAPPING,
      n = Gn,
      s = Gn,
      r = jt,
      a = ns,
      o = Fn,
      l = tn,
      c = i.DEFAULT_ANISOTROPY,
      h = hi,
    ) {
      (super(),
        (this.isTexture = !0),
        Object.defineProperty(this, "id", { value: Mp++ }),
        (this.uuid = Ui()),
        (this.name = ""),
        (this.source = new Fs(e)),
        (this.mipmaps = []),
        (this.mapping = t),
        (this.channel = 0),
        (this.wrapS = n),
        (this.wrapT = s),
        (this.magFilter = r),
        (this.minFilter = a),
        (this.anisotropy = c),
        (this.format = o),
        (this.internalFormat = null),
        (this.type = l),
        (this.offset = new ce(0, 0)),
        (this.repeat = new ce(1, 1)),
        (this.center = new ce(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new Oe()),
        (this.generateMipmaps = !0),
        (this.mipmapsAutoUpdate = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = h),
        (this.userData = {}),
        (this.updateRanges = []),
        (this.version = 0),
        (this.onUpdate = null),
        (this.renderTarget = null),
        (this.isRenderTargetTexture = !1),
        (this.isArrayTexture = !!(e && e.depth && e.depth > 1)),
        (this.pmremVersion = 0),
        (this.isPMREMTexture = !1),
        (this.normalized = !1));
    }
    get width() {
      return this.source.getSize(vc).x;
    }
    get height() {
      return this.source.getSize(vc).y;
    }
    get depth() {
      return this.source.getSize(vc).z;
    }
    get image() {
      return this.source.data;
    }
    set image(e) {
      this.source.data = e;
    }
    updateMatrix() {
      this.matrix.setUvTransform(
        this.offset.x,
        this.offset.y,
        this.repeat.x,
        this.repeat.y,
        this.rotation,
        this.center.x,
        this.center.y,
      );
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return (
        (this.name = e.name),
        (this.source = e.source),
        (this.mipmaps = e.mipmaps.slice(0)),
        (this.mapping = e.mapping),
        (this.channel = e.channel),
        (this.wrapS = e.wrapS),
        (this.wrapT = e.wrapT),
        (this.magFilter = e.magFilter),
        (this.minFilter = e.minFilter),
        (this.anisotropy = e.anisotropy),
        (this.format = e.format),
        (this.internalFormat = e.internalFormat),
        (this.type = e.type),
        (this.normalized = e.normalized),
        this.offset.copy(e.offset),
        this.repeat.copy(e.repeat),
        this.center.copy(e.center),
        (this.rotation = e.rotation),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        this.matrix.copy(e.matrix),
        (this.generateMipmaps = e.generateMipmaps),
        (this.mipmapsAutoUpdate = e.mipmapsAutoUpdate),
        (this.premultiplyAlpha = e.premultiplyAlpha),
        (this.flipY = e.flipY),
        (this.unpackAlignment = e.unpackAlignment),
        (this.colorSpace = e.colorSpace),
        (this.renderTarget = e.renderTarget),
        (this.isRenderTargetTexture = e.isRenderTargetTexture),
        (this.isPMREMTexture = e.isPMREMTexture),
        (this.isArrayTexture = e.isArrayTexture),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        (this.needsUpdate = !0),
        this
      );
    }
    setValues(e) {
      for (let t in e) {
        let n = e[t];
        if (n === void 0) {
          Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);
          continue;
        }
        let s = this[t];
        if (s === void 0) {
          Pe(`Texture.setValues(): property '${t}' does not exist.`);
          continue;
        }
        (s && n && s.isVector2 && n.isVector2) ||
        (s && n && s.isVector3 && n.isVector3) ||
        (s && n && s.isMatrix3 && n.isMatrix3)
          ? s.copy(n)
          : (this[t] = n);
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
      let n = {
        metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(e).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        normalized: this.normalized,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        mipmapsAutoUpdate: this.mipmapsAutoUpdate,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment,
      };
      return (
        Object.keys(this.userData).length > 0 && (n.userData = this.userData),
        t || (e.textures[this.uuid] = n),
        n
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(e) {
      if (this.mapping !== ih) return e;
      if ((e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1))
        switch (this.wrapS) {
          case Is:
            e.x = e.x - Math.floor(e.x);
            break;
          case Gn:
            e.x = e.x < 0 ? 0 : 1;
            break;
          case bo:
            Math.abs(Math.floor(e.x) % 2) === 1
              ? (e.x = Math.ceil(e.x) - e.x)
              : (e.x = e.x - Math.floor(e.x));
            break;
        }
      if (e.y < 0 || e.y > 1)
        switch (this.wrapT) {
          case Is:
            e.y = e.y - Math.floor(e.y);
            break;
          case Gn:
            e.y = e.y < 0 ? 0 : 1;
            break;
          case bo:
            Math.abs(Math.floor(e.y) % 2) === 1
              ? (e.y = Math.ceil(e.y) - e.y)
              : (e.y = e.y - Math.floor(e.y));
            break;
        }
      return (this.flipY && (e.y = 1 - e.y), e);
    }
    set needsUpdate(e) {
      e === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(e) {
      e === !0 && this.pmremVersion++;
    }
  };
Wt.DEFAULT_IMAGE = null;
Wt.DEFAULT_MAPPING = ih;
Wt.DEFAULT_ANISOTROPY = 1;
var rt = class {
    static {
      this.prototype.isVector4 = !0;
    }
    constructor(e = 0, t = 0, n = 0, s = 1) {
      ((this.x = e), (this.y = t), (this.z = n), (this.w = s));
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, t, n, s) {
      return ((this.x = e), (this.y = t), (this.z = n), (this.w = s), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), (this.z = e), (this.w = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setZ(e) {
      return ((this.z = e), this);
    }
    setW(e) {
      return ((this.w = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        case 3:
          this.w = t;
          break;
        default:
          throw new Error("THREE.Vector4: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("THREE.Vector4: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), (this.z = e.z), (this.w = e.w !== void 0 ? e.w : 1), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), (this.z += e.z), (this.w += e.w), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), (this.z += e), (this.w += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), (this.w = e.w + t.w), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), (this.w += e.w * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), (this.w -= e.w), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), (this.z -= e), (this.w -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), (this.w = e.w - t.w), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), (this.w *= e.w), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), (this.z *= e), (this.w *= e), this);
    }
    applyMatrix4(e) {
      let t = this.x,
        n = this.y,
        s = this.z,
        r = this.w,
        a = e.elements;
      return (
        (this.x = a[0] * t + a[4] * n + a[8] * s + a[12] * r),
        (this.y = a[1] * t + a[5] * n + a[9] * s + a[13] * r),
        (this.z = a[2] * t + a[6] * n + a[10] * s + a[14] * r),
        (this.w = a[3] * t + a[7] * n + a[11] * s + a[15] * r),
        this
      );
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), (this.w /= e.w), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      let t = Ve(e.w, -1, 1);
      this.w = 2 * Math.acos(t);
      let n = Math.sqrt(1 - t * t);
      return (
        n < 1e-4
          ? ((this.x = 1), (this.y = 0), (this.z = 0))
          : ((this.x = e.x / n), (this.y = e.y / n), (this.z = e.z / n)),
        this
      );
    }
    setAxisAngleFromRotationMatrix(e) {
      let t,
        n,
        s,
        r,
        l = e.elements,
        c = l[0],
        h = l[4],
        d = l[8],
        u = l[1],
        p = l[5],
        g = l[9],
        x = l[2],
        m = l[6],
        f = l[10];
      if (Math.abs(h - u) < 0.01 && Math.abs(d - x) < 0.01 && Math.abs(g - m) < 0.01) {
        if (
          Math.abs(h + u) < 0.1 &&
          Math.abs(d + x) < 0.1 &&
          Math.abs(g + m) < 0.1 &&
          Math.abs(c + p + f - 3) < 0.1
        )
          return (this.set(1, 0, 0, 0), this);
        t = Math.PI;
        let w = (c + 1) / 2,
          T = (p + 1) / 2,
          A = (f + 1) / 2,
          S = (h + u) / 4,
          _ = (d + x) / 4,
          b = (g + m) / 4;
        return (
          w > T && w > A
            ? w < 0.01
              ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
              : ((n = Math.sqrt(w)), (s = S / n), (r = _ / n))
            : T > A
              ? T < 0.01
                ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                : ((s = Math.sqrt(T)), (n = S / s), (r = b / s))
              : A < 0.01
                ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                : ((r = Math.sqrt(A)), (n = _ / r), (s = b / r)),
          this.set(n, s, r, t),
          this
        );
      }
      let M = Math.sqrt((m - g) * (m - g) + (d - x) * (d - x) + (u - h) * (u - h));
      return (
        Math.abs(M) < 0.001 && (M = 1),
        (this.x = (m - g) / M),
        (this.y = (d - x) / M),
        (this.z = (u - h) / M),
        (this.w = Math.acos((c + p + f - 1) / 2)),
        this
      );
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), (this.w = t[15]), this);
    }
    min(e) {
      return (
        (this.x = Math.min(this.x, e.x)),
        (this.y = Math.min(this.y, e.y)),
        (this.z = Math.min(this.z, e.z)),
        (this.w = Math.min(this.w, e.w)),
        this
      );
    }
    max(e) {
      return (
        (this.x = Math.max(this.x, e.x)),
        (this.y = Math.max(this.y, e.y)),
        (this.z = Math.max(this.z, e.z)),
        (this.w = Math.max(this.w, e.w)),
        this
      );
    }
    clamp(e, t) {
      return (
        (this.x = Ve(this.x, e.x, t.x)),
        (this.y = Ve(this.y, e.y, t.y)),
        (this.z = Ve(this.z, e.z, t.z)),
        (this.w = Ve(this.w, e.w, t.w)),
        this
      );
    }
    clampScalar(e, t) {
      return (
        (this.x = Ve(this.x, e, t)),
        (this.y = Ve(this.y, e, t)),
        (this.z = Ve(this.z, e, t)),
        (this.w = Ve(this.w, e, t)),
        this
      );
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Ve(n, e, t));
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        (this.w = Math.floor(this.w)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        (this.w = Math.ceil(this.w)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        (this.w = Math.round(this.w)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        (this.w = Math.trunc(this.w)),
        this
      );
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return (
        (this.x += (e.x - this.x) * t),
        (this.y += (e.y - this.y) * t),
        (this.z += (e.z - this.z) * t),
        (this.w += (e.w - this.w) * t),
        this
      );
    }
    lerpVectors(e, t, n) {
      return (
        (this.x = e.x + (t.x - e.x) * n),
        (this.y = e.y + (t.y - e.y) * n),
        (this.z = e.z + (t.z - e.z) * n),
        (this.w = e.w + (t.w - e.w) * n),
        this
      );
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), (this.w = e[t + 3]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), (e[t + 3] = this.w), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), (this.w = e.getW(t)), this);
    }
    random() {
      return (
        (this.x = Math.random()),
        (this.y = Math.random()),
        (this.z = Math.random()),
        (this.w = Math.random()),
        this
      );
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z, yield this.w);
    }
  },
  wo = class extends Wn {
    constructor(e = 1, t = 1, n = {}) {
      (super(),
        (n = Object.assign(
          {
            generateMipmaps: !1,
            internalFormat: null,
            minFilter: jt,
            depthBuffer: !0,
            stencilBuffer: !1,
            resolveColorBuffer: !0,
            resolveDepthBuffer: !0,
            resolveStencilBuffer: !0,
            storeMultisampledColorBuffer: !0,
            storeMultisampledDepthBuffer: !0,
            storeMultisampledStencilBuffer: !0,
            depthTexture: null,
            samples: 0,
            count: 1,
            depth: 1,
            multiview: !1,
            useArrayDepthTexture: !1,
          },
          n,
        )),
        (this.isRenderTarget = !0),
        (this.width = e),
        (this.height = t),
        (this.depth = n.depth),
        (this.scissor = new rt(0, 0, e, t)),
        (this.scissorTest = !1),
        (this.viewport = new rt(0, 0, e, t)),
        (this.textures = []));
      let s = n.count;
      for (let r = 0; r < s; r++)
        ((this.textures[r] = new Wt({ width: e, height: t, depth: n.depth })),
          (this.textures[r].isRenderTargetTexture = !0),
          (this.textures[r].renderTarget = this));
      (this._setTextureOptions(n),
        (this.depthBuffer = n.depthBuffer),
        (this.stencilBuffer = n.stencilBuffer),
        (this.resolveColorBuffer = n.resolveColorBuffer),
        (this.resolveDepthBuffer = n.resolveDepthBuffer),
        (this.resolveStencilBuffer = n.resolveStencilBuffer),
        (this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer),
        (this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer),
        (this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer),
        (this._depthTexture = null),
        (this.depthTexture = n.depthTexture),
        (this.samples = n.samples),
        (this.multiview = n.multiview),
        (this.useArrayDepthTexture = n.useArrayDepthTexture));
    }
    _setTextureOptions(e = {}) {
      let t = { minFilter: jt, generateMipmaps: !1, flipY: !1, internalFormat: null };
      (e.mapping !== void 0 && (t.mapping = e.mapping),
        e.wrapS !== void 0 && (t.wrapS = e.wrapS),
        e.wrapT !== void 0 && (t.wrapT = e.wrapT),
        e.wrapR !== void 0 && (t.wrapR = e.wrapR),
        e.magFilter !== void 0 && (t.magFilter = e.magFilter),
        e.minFilter !== void 0 && (t.minFilter = e.minFilter),
        e.format !== void 0 && (t.format = e.format),
        e.type !== void 0 && (t.type = e.type),
        e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy),
        e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace),
        e.flipY !== void 0 && (t.flipY = e.flipY),
        e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps),
        e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate),
        e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat));
      for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(e) {
      this.textures[0] = e;
    }
    set depthTexture(e) {
      (this._depthTexture !== null &&
        this._depthTexture.renderTarget === this &&
        (this._depthTexture.renderTarget = null),
        e !== null && e.renderTarget === null && (e.renderTarget = this),
        (this._depthTexture = e));
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(e, t, n = 1) {
      if (this.width !== e || this.height !== t || this.depth !== n) {
        ((this.width = e), (this.height = t), (this.depth = n));
        for (let r = 0, a = this.textures.length; r < a; r++) {
          let o = this.textures[r],
            l = o.images ? o.images[0] : o.image;
          ((l.width = e),
            (l.height = t),
            (l.depth = n),
            o.isData3DTexture !== !0 && (o.isArrayTexture = l.depth > 1));
        }
        let s = this._depthTexture;
        (this.textures.length === 0 &&
          s !== null &&
          s.renderTarget === this &&
          ((s.image.width = e), (s.image.height = t), (s.image.depth = n)),
          this.dispose());
      }
      (this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      ((this.width = e.width),
        (this.height = e.height),
        (this.depth = e.depth),
        this.scissor.copy(e.scissor),
        (this.scissorTest = e.scissorTest),
        this.viewport.copy(e.viewport),
        (this.textures.length = 0));
      for (let t = 0, n = e.textures.length; t < n; t++) {
        ((this.textures[t] = e.textures[t].clone()),
          (this.textures[t].isRenderTargetTexture = !0),
          (this.textures[t].renderTarget = this));
        let s = Object.assign({}, e.textures[t].image);
        this.textures[t].source = new Fs(s);
      }
      if (
        ((this.depthBuffer = e.depthBuffer),
        (this.stencilBuffer = e.stencilBuffer),
        (this.resolveColorBuffer = e.resolveColorBuffer),
        (this.resolveDepthBuffer = e.resolveDepthBuffer),
        (this.resolveStencilBuffer = e.resolveStencilBuffer),
        (this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer),
        (this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer),
        (this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer),
        e.depthTexture !== null)
      )
        if (e.depthTexture.renderTarget === e) {
          let t = e.depthTexture.clone();
          ((t.renderTarget = null), (this.depthTexture = t));
        } else this.depthTexture = e.depthTexture;
      else this.depthTexture = null;
      return (
        (this.samples = e.samples),
        (this.multiview = e.multiview),
        (this.useArrayDepthTexture = e.useArrayDepthTexture),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  Mt = class extends wo {
    constructor(e = 1, t = 1, n = {}) {
      (super(e, t, n), (this.isWebGLRenderTarget = !0));
    }
  },
  Lr = class extends Wt {
    constructor(e = null, t = 1, n = 1, s = 1) {
      (super(null),
        (this.isDataArrayTexture = !0),
        (this.image = { data: e, width: t, height: n, depth: s }),
        (this.magFilter = mt),
        (this.minFilter = mt),
        (this.wrapR = Gn),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1),
        (this.layerUpdates = new Set()));
    }
    copy(e) {
      return (super.copy(e), (this.wrapR = e.wrapR), this);
    }
    addLayerUpdate(e) {
      this.layerUpdates.add(e);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
var Ao = class extends Wt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: e, width: t, height: n, depth: s }),
      (this.magFilter = mt),
      (this.minFilter = mt),
      (this.wrapR = Gn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
  copy(e) {
    return (super.copy(e), (this.wrapR = e.wrapR), this);
  }
};
var et = class i {
    static {
      this.prototype.isMatrix4 = !0;
    }
    constructor(e, t, n, s, r, a, o, l, c, h, d, u, p, g, x, m) {
      ((this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
        e !== void 0 && this.set(e, t, n, s, r, a, o, l, c, h, d, u, p, g, x, m));
    }
    set(e, t, n, s, r, a, o, l, c, h, d, u, p, g, x, m) {
      let f = this.elements;
      return (
        (f[0] = e),
        (f[4] = t),
        (f[8] = n),
        (f[12] = s),
        (f[1] = r),
        (f[5] = a),
        (f[9] = o),
        (f[13] = l),
        (f[2] = c),
        (f[6] = h),
        (f[10] = d),
        (f[14] = u),
        (f[3] = p),
        (f[7] = g),
        (f[11] = x),
        (f[15] = m),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    clone() {
      return new i().fromArray(this.elements);
    }
    copy(e) {
      let t = this.elements,
        n = e.elements;
      return (
        (t[0] = n[0]),
        (t[1] = n[1]),
        (t[2] = n[2]),
        (t[3] = n[3]),
        (t[4] = n[4]),
        (t[5] = n[5]),
        (t[6] = n[6]),
        (t[7] = n[7]),
        (t[8] = n[8]),
        (t[9] = n[9]),
        (t[10] = n[10]),
        (t[11] = n[11]),
        (t[12] = n[12]),
        (t[13] = n[13]),
        (t[14] = n[14]),
        (t[15] = n[15]),
        this
      );
    }
    copyPosition(e) {
      let t = this.elements,
        n = e.elements;
      return ((t[12] = n[12]), (t[13] = n[13]), (t[14] = n[14]), this);
    }
    setFromMatrix3(e) {
      let t = e.elements;
      return (this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this);
    }
    extractBasis(e, t, n) {
      return this.determinantAffine() === 0
        ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this)
        : (e.setFromMatrixColumn(this, 0),
          t.setFromMatrixColumn(this, 1),
          n.setFromMatrixColumn(this, 2),
          this);
    }
    makeBasis(e, t, n) {
      return (this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this);
    }
    extractRotation(e) {
      if (e.determinantAffine() === 0) return this.identity();
      let t = this.elements,
        n = e.elements,
        s = 1 / ds.setFromMatrixColumn(e, 0).length(),
        r = 1 / ds.setFromMatrixColumn(e, 1).length(),
        a = 1 / ds.setFromMatrixColumn(e, 2).length();
      return (
        (t[0] = n[0] * s),
        (t[1] = n[1] * s),
        (t[2] = n[2] * s),
        (t[3] = 0),
        (t[4] = n[4] * r),
        (t[5] = n[5] * r),
        (t[6] = n[6] * r),
        (t[7] = 0),
        (t[8] = n[8] * a),
        (t[9] = n[9] * a),
        (t[10] = n[10] * a),
        (t[11] = 0),
        (t[12] = 0),
        (t[13] = 0),
        (t[14] = 0),
        (t[15] = 1),
        this
      );
    }
    makeRotationFromEuler(e) {
      let t = this.elements,
        n = e.x,
        s = e.y,
        r = e.z,
        a = Math.cos(n),
        o = Math.sin(n),
        l = Math.cos(s),
        c = Math.sin(s),
        h = Math.cos(r),
        d = Math.sin(r);
      if (e.order === "XYZ") {
        let u = a * h,
          p = a * d,
          g = o * h,
          x = o * d;
        ((t[0] = l * h),
          (t[4] = -l * d),
          (t[8] = c),
          (t[1] = p + g * c),
          (t[5] = u - x * c),
          (t[9] = -o * l),
          (t[2] = x - u * c),
          (t[6] = g + p * c),
          (t[10] = a * l));
      } else if (e.order === "YXZ") {
        let u = l * h,
          p = l * d,
          g = c * h,
          x = c * d;
        ((t[0] = u + x * o),
          (t[4] = g * o - p),
          (t[8] = a * c),
          (t[1] = a * d),
          (t[5] = a * h),
          (t[9] = -o),
          (t[2] = p * o - g),
          (t[6] = x + u * o),
          (t[10] = a * l));
      } else if (e.order === "ZXY") {
        let u = l * h,
          p = l * d,
          g = c * h,
          x = c * d;
        ((t[0] = u - x * o),
          (t[4] = -a * d),
          (t[8] = g + p * o),
          (t[1] = p + g * o),
          (t[5] = a * h),
          (t[9] = x - u * o),
          (t[2] = -a * c),
          (t[6] = o),
          (t[10] = a * l));
      } else if (e.order === "ZYX") {
        let u = a * h,
          p = a * d,
          g = o * h,
          x = o * d;
        ((t[0] = l * h),
          (t[4] = g * c - p),
          (t[8] = u * c + x),
          (t[1] = l * d),
          (t[5] = x * c + u),
          (t[9] = p * c - g),
          (t[2] = -c),
          (t[6] = o * l),
          (t[10] = a * l));
      } else if (e.order === "YZX") {
        let u = a * l,
          p = a * c,
          g = o * l,
          x = o * c;
        ((t[0] = l * h),
          (t[4] = x - u * d),
          (t[8] = g * d + p),
          (t[1] = d),
          (t[5] = a * h),
          (t[9] = -o * h),
          (t[2] = -c * h),
          (t[6] = p * d + g),
          (t[10] = u - x * d));
      } else if (e.order === "XZY") {
        let u = a * l,
          p = a * c,
          g = o * l,
          x = o * c;
        ((t[0] = l * h),
          (t[4] = -d),
          (t[8] = c * h),
          (t[1] = u * d + x),
          (t[5] = a * h),
          (t[9] = p * d - g),
          (t[2] = g * d - p),
          (t[6] = o * h),
          (t[10] = x * d + u));
      }
      return ((t[3] = 0), (t[7] = 0), (t[11] = 0), (t[12] = 0), (t[13] = 0), (t[14] = 0), (t[15] = 1), this);
    }
    makeRotationFromQuaternion(e) {
      return this.compose(Sp, e, bp);
    }
    lookAt(e, t, n) {
      let s = this.elements;
      return (
        an.subVectors(e, t),
        an.lengthSq() === 0 && (an.z = 1),
        an.normalize(),
        xi.crossVectors(n, an),
        xi.lengthSq() === 0 &&
          (Math.abs(n.z) === 1 ? (an.x += 1e-4) : (an.z += 1e-4), an.normalize(), xi.crossVectors(n, an)),
        xi.normalize(),
        Na.crossVectors(an, xi),
        (s[0] = xi.x),
        (s[4] = Na.x),
        (s[8] = an.x),
        (s[1] = xi.y),
        (s[5] = Na.y),
        (s[9] = an.y),
        (s[2] = xi.z),
        (s[6] = Na.z),
        (s[10] = an.z),
        this
      );
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements,
        s = t.elements,
        r = this.elements,
        a = n[0],
        o = n[4],
        l = n[8],
        c = n[12],
        h = n[1],
        d = n[5],
        u = n[9],
        p = n[13],
        g = n[2],
        x = n[6],
        m = n[10],
        f = n[14],
        M = n[3],
        w = n[7],
        T = n[11],
        A = n[15],
        S = s[0],
        _ = s[4],
        b = s[8],
        N = s[12],
        R = s[1],
        L = s[5],
        F = s[9],
        D = s[13],
        O = s[2],
        V = s[6],
        J = s[10],
        H = s[14],
        K = s[3],
        W = s[7],
        Q = s[11],
        xe = s[15];
      return (
        (r[0] = a * S + o * R + l * O + c * K),
        (r[4] = a * _ + o * L + l * V + c * W),
        (r[8] = a * b + o * F + l * J + c * Q),
        (r[12] = a * N + o * D + l * H + c * xe),
        (r[1] = h * S + d * R + u * O + p * K),
        (r[5] = h * _ + d * L + u * V + p * W),
        (r[9] = h * b + d * F + u * J + p * Q),
        (r[13] = h * N + d * D + u * H + p * xe),
        (r[2] = g * S + x * R + m * O + f * K),
        (r[6] = g * _ + x * L + m * V + f * W),
        (r[10] = g * b + x * F + m * J + f * Q),
        (r[14] = g * N + x * D + m * H + f * xe),
        (r[3] = M * S + w * R + T * O + A * K),
        (r[7] = M * _ + w * L + T * V + A * W),
        (r[11] = M * b + w * F + T * J + A * Q),
        (r[15] = M * N + w * D + T * H + A * xe),
        this
      );
    }
    multiplyScalar(e) {
      let t = this.elements;
      return (
        (t[0] *= e),
        (t[4] *= e),
        (t[8] *= e),
        (t[12] *= e),
        (t[1] *= e),
        (t[5] *= e),
        (t[9] *= e),
        (t[13] *= e),
        (t[2] *= e),
        (t[6] *= e),
        (t[10] *= e),
        (t[14] *= e),
        (t[3] *= e),
        (t[7] *= e),
        (t[11] *= e),
        (t[15] *= e),
        this
      );
    }
    determinant() {
      let e = this.elements,
        t = e[0],
        n = e[4],
        s = e[8],
        r = e[12],
        a = e[1],
        o = e[5],
        l = e[9],
        c = e[13],
        h = e[2],
        d = e[6],
        u = e[10],
        p = e[14],
        g = e[3],
        x = e[7],
        m = e[11],
        f = e[15],
        M = l * p - c * u,
        w = o * p - c * d,
        T = o * u - l * d,
        A = a * p - c * h,
        S = a * u - l * h,
        _ = a * d - o * h;
      return (
        t * (x * M - m * w + f * T) -
        n * (g * M - m * A + f * S) +
        s * (g * w - x * A + f * _) -
        r * (g * T - x * S + m * _)
      );
    }
    determinantAffine() {
      let e = this.elements,
        t = e[0],
        n = e[4],
        s = e[8],
        r = e[1],
        a = e[5],
        o = e[9],
        l = e[2],
        c = e[6],
        h = e[10];
      return t * (a * h - o * c) - n * (r * h - o * l) + s * (r * c - a * l);
    }
    transpose() {
      let e = this.elements,
        t;
      return (
        (t = e[1]),
        (e[1] = e[4]),
        (e[4] = t),
        (t = e[2]),
        (e[2] = e[8]),
        (e[8] = t),
        (t = e[6]),
        (e[6] = e[9]),
        (e[9] = t),
        (t = e[3]),
        (e[3] = e[12]),
        (e[12] = t),
        (t = e[7]),
        (e[7] = e[13]),
        (e[13] = t),
        (t = e[11]),
        (e[11] = e[14]),
        (e[14] = t),
        this
      );
    }
    setPosition(e, t, n) {
      let s = this.elements;
      return (
        e.isVector3 ? ((s[12] = e.x), (s[13] = e.y), (s[14] = e.z)) : ((s[12] = e), (s[13] = t), (s[14] = n)),
        this
      );
    }
    invert() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        s = e[2],
        r = e[3],
        a = e[4],
        o = e[5],
        l = e[6],
        c = e[7],
        h = e[8],
        d = e[9],
        u = e[10],
        p = e[11],
        g = e[12],
        x = e[13],
        m = e[14],
        f = e[15],
        M = t * o - n * a,
        w = t * l - s * a,
        T = t * c - r * a,
        A = n * l - s * o,
        S = n * c - r * o,
        _ = s * c - r * l,
        b = h * x - d * g,
        N = h * m - u * g,
        R = h * f - p * g,
        L = d * m - u * x,
        F = d * f - p * x,
        D = u * f - p * m,
        O = M * D - w * F + T * L + A * R - S * N + _ * b;
      if (O === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let V = 1 / O;
      return (
        (e[0] = (o * D - l * F + c * L) * V),
        (e[1] = (s * F - n * D - r * L) * V),
        (e[2] = (x * _ - m * S + f * A) * V),
        (e[3] = (u * S - d * _ - p * A) * V),
        (e[4] = (l * R - a * D - c * N) * V),
        (e[5] = (t * D - s * R + r * N) * V),
        (e[6] = (m * T - g * _ - f * w) * V),
        (e[7] = (h * _ - u * T + p * w) * V),
        (e[8] = (a * F - o * R + c * b) * V),
        (e[9] = (n * R - t * F - r * b) * V),
        (e[10] = (g * S - x * T + f * M) * V),
        (e[11] = (d * T - h * S - p * M) * V),
        (e[12] = (o * N - a * L - l * b) * V),
        (e[13] = (t * L - n * N + s * b) * V),
        (e[14] = (x * w - g * A - m * M) * V),
        (e[15] = (h * A - d * w + u * M) * V),
        this
      );
    }
    scale(e) {
      let t = this.elements,
        n = e.x,
        s = e.y,
        r = e.z;
      return (
        (t[0] *= n),
        (t[4] *= s),
        (t[8] *= r),
        (t[1] *= n),
        (t[5] *= s),
        (t[9] *= r),
        (t[2] *= n),
        (t[6] *= s),
        (t[10] *= r),
        (t[3] *= n),
        (t[7] *= s),
        (t[11] *= r),
        this
      );
    }
    getMaxScaleOnAxis() {
      let e = this.elements,
        t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
        n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
        s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
      return Math.sqrt(Math.max(t, n, s));
    }
    makeTranslation(e, t, n) {
      return (
        e.isVector3
          ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1)
          : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1),
        this
      );
    }
    makeRotationX(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      return (this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this);
    }
    makeRotationY(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      return (this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this);
    }
    makeRotationZ(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      return (this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    makeRotationAxis(e, t) {
      let n = Math.cos(t),
        s = Math.sin(t),
        r = 1 - n,
        a = e.x,
        o = e.y,
        l = e.z,
        c = r * a,
        h = r * o;
      return (
        this.set(
          c * a + n,
          c * o - s * l,
          c * l + s * o,
          0,
          c * o + s * l,
          h * o + n,
          h * l - s * a,
          0,
          c * l - s * o,
          h * l + s * a,
          r * l * l + n,
          0,
          0,
          0,
          0,
          1,
        ),
        this
      );
    }
    makeScale(e, t, n) {
      return (this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
    }
    makeShear(e, t, n, s, r, a) {
      return (this.set(1, n, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this);
    }
    compose(e, t, n) {
      let s = this.elements,
        r = t._x,
        a = t._y,
        o = t._z,
        l = t._w,
        c = r + r,
        h = a + a,
        d = o + o,
        u = r * c,
        p = r * h,
        g = r * d,
        x = a * h,
        m = a * d,
        f = o * d,
        M = l * c,
        w = l * h,
        T = l * d,
        A = n.x,
        S = n.y,
        _ = n.z;
      return (
        (s[0] = (1 - (x + f)) * A),
        (s[1] = (p + T) * A),
        (s[2] = (g - w) * A),
        (s[3] = 0),
        (s[4] = (p - T) * S),
        (s[5] = (1 - (u + f)) * S),
        (s[6] = (m + M) * S),
        (s[7] = 0),
        (s[8] = (g + w) * _),
        (s[9] = (m - M) * _),
        (s[10] = (1 - (u + x)) * _),
        (s[11] = 0),
        (s[12] = e.x),
        (s[13] = e.y),
        (s[14] = e.z),
        (s[15] = 1),
        this
      );
    }
    decompose(e, t, n) {
      let s = this.elements;
      ((e.x = s[12]), (e.y = s[13]), (e.z = s[14]));
      let r = this.determinantAffine();
      if (r === 0) return (n.set(1, 1, 1), t.identity(), this);
      let a = ds.set(s[0], s[1], s[2]).length(),
        o = ds.set(s[4], s[5], s[6]).length(),
        l = ds.set(s[8], s[9], s[10]).length();
      (r < 0 && (a = -a), An.copy(this));
      let c = 1 / a,
        h = 1 / o,
        d = 1 / l;
      return (
        (An.elements[0] *= c),
        (An.elements[1] *= c),
        (An.elements[2] *= c),
        (An.elements[4] *= h),
        (An.elements[5] *= h),
        (An.elements[6] *= h),
        (An.elements[8] *= d),
        (An.elements[9] *= d),
        (An.elements[10] *= d),
        t.setFromRotationMatrix(An),
        (n.x = a),
        (n.y = o),
        (n.z = l),
        this
      );
    }
    makePerspective(e, t, n, s, r, a, o = xn, l = !1) {
      let c = this.elements,
        h = (2 * r) / (t - e),
        d = (2 * r) / (n - s),
        u = (t + e) / (t - e),
        p = (n + s) / (n - s),
        g,
        x;
      if (l) ((g = r / (a - r)), (x = (a * r) / (a - r)));
      else if (o === xn) ((g = -(a + r) / (a - r)), (x = (-2 * a * r) / (a - r)));
      else if (o === Ls) ((g = -a / (a - r)), (x = (-a * r) / (a - r)));
      else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
      return (
        (c[0] = h),
        (c[4] = 0),
        (c[8] = u),
        (c[12] = 0),
        (c[1] = 0),
        (c[5] = d),
        (c[9] = p),
        (c[13] = 0),
        (c[2] = 0),
        (c[6] = 0),
        (c[10] = g),
        (c[14] = x),
        (c[3] = 0),
        (c[7] = 0),
        (c[11] = -1),
        (c[15] = 0),
        this
      );
    }
    makeOrthographic(e, t, n, s, r, a, o = xn, l = !1) {
      let c = this.elements,
        h = 2 / (t - e),
        d = 2 / (n - s),
        u = -(t + e) / (t - e),
        p = -(n + s) / (n - s),
        g,
        x;
      if (l) ((g = 1 / (a - r)), (x = a / (a - r)));
      else if (o === xn) ((g = -2 / (a - r)), (x = -(a + r) / (a - r)));
      else if (o === Ls) ((g = -1 / (a - r)), (x = -r / (a - r)));
      else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
      return (
        (c[0] = h),
        (c[4] = 0),
        (c[8] = 0),
        (c[12] = u),
        (c[1] = 0),
        (c[5] = d),
        (c[9] = 0),
        (c[13] = p),
        (c[2] = 0),
        (c[6] = 0),
        (c[10] = g),
        (c[14] = x),
        (c[3] = 0),
        (c[7] = 0),
        (c[11] = 0),
        (c[15] = 1),
        this
      );
    }
    equals(e) {
      let t = this.elements,
        n = e.elements;
      for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return (
        (e[t] = n[0]),
        (e[t + 1] = n[1]),
        (e[t + 2] = n[2]),
        (e[t + 3] = n[3]),
        (e[t + 4] = n[4]),
        (e[t + 5] = n[5]),
        (e[t + 6] = n[6]),
        (e[t + 7] = n[7]),
        (e[t + 8] = n[8]),
        (e[t + 9] = n[9]),
        (e[t + 10] = n[10]),
        (e[t + 11] = n[11]),
        (e[t + 12] = n[12]),
        (e[t + 13] = n[13]),
        (e[t + 14] = n[14]),
        (e[t + 15] = n[15]),
        e
      );
    }
  },
  ds = new P(),
  An = new et(),
  Sp = new P(0, 0, 0),
  bp = new P(1, 1, 1),
  xi = new P(),
  Na = new P(),
  an = new P(),
  Mu = new et(),
  Su = new vn(),
  Ln = class i {
    constructor(e = 0, t = 0, n = 0, s = i.DEFAULT_ORDER) {
      ((this.isEuler = !0), (this._x = e), (this._y = t), (this._z = n), (this._order = s));
    }
    get x() {
      return this._x;
    }
    set x(e) {
      ((this._x = e), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(e) {
      ((this._y = e), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(e) {
      ((this._z = e), this._onChangeCallback());
    }
    get order() {
      return this._order;
    }
    set order(e) {
      ((this._order = e), this._onChangeCallback());
    }
    set(e, t, n, s = this._order) {
      return ((this._x = e), (this._y = t), (this._z = n), (this._order = s), this._onChangeCallback(), this);
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return (
        (this._x = e._x),
        (this._y = e._y),
        (this._z = e._z),
        (this._order = e._order),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(e, t = this._order, n = !0) {
      let s = e.elements,
        r = s[0],
        a = s[4],
        o = s[8],
        l = s[1],
        c = s[5],
        h = s[9],
        d = s[2],
        u = s[6],
        p = s[10];
      switch (t) {
        case "XYZ":
          ((this._y = Math.asin(Ve(o, -1, 1))),
            Math.abs(o) < 0.9999999
              ? ((this._x = Math.atan2(-h, p)), (this._z = Math.atan2(-a, r)))
              : ((this._x = Math.atan2(u, c)), (this._z = 0)));
          break;
        case "YXZ":
          ((this._x = Math.asin(-Ve(h, -1, 1))),
            Math.abs(h) < 0.9999999
              ? ((this._y = Math.atan2(o, p)), (this._z = Math.atan2(l, c)))
              : ((this._y = Math.atan2(-d, r)), (this._z = 0)));
          break;
        case "ZXY":
          ((this._x = Math.asin(Ve(u, -1, 1))),
            Math.abs(u) < 0.9999999
              ? ((this._y = Math.atan2(-d, p)), (this._z = Math.atan2(-a, c)))
              : ((this._y = 0), (this._z = Math.atan2(l, r))));
          break;
        case "ZYX":
          ((this._y = Math.asin(-Ve(d, -1, 1))),
            Math.abs(d) < 0.9999999
              ? ((this._x = Math.atan2(u, p)), (this._z = Math.atan2(l, r)))
              : ((this._x = 0), (this._z = Math.atan2(-a, c))));
          break;
        case "YZX":
          ((this._z = Math.asin(Ve(l, -1, 1))),
            Math.abs(l) < 0.9999999
              ? ((this._x = Math.atan2(-h, c)), (this._y = Math.atan2(-d, r)))
              : ((this._x = 0), (this._y = Math.atan2(o, p))));
          break;
        case "XZY":
          ((this._z = Math.asin(-Ve(a, -1, 1))),
            Math.abs(a) < 0.9999999
              ? ((this._x = Math.atan2(u, c)), (this._y = Math.atan2(o, r)))
              : ((this._x = Math.atan2(-h, p)), (this._y = 0)));
          break;
        default:
          Pe("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
      }
      return ((this._order = t), n === !0 && this._onChangeCallback(), this);
    }
    setFromQuaternion(e, t, n) {
      return (Mu.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Mu, t, n));
    }
    setFromVector3(e, t = this._order) {
      return this.set(e.x, e.y, e.z, t);
    }
    reorder(e) {
      return (Su.setFromEuler(this), this.setFromQuaternion(Su, e));
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return (
        (this._x = e[0]),
        (this._y = e[1]),
        (this._z = e[2]),
        e[3] !== void 0 && (this._order = e[3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._order), e);
    }
    _onChange(e) {
      return ((this._onChangeCallback = e), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._order);
    }
  };
Ln.DEFAULT_ORDER = "XYZ";
var Dr = class {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = ((1 << e) | 0) >>> 0;
    }
    enable(e) {
      this.mask |= (1 << e) | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= (1 << e) | 0;
    }
    disable(e) {
      this.mask &= ~((1 << e) | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
    isEnabled(e) {
      return (this.mask & ((1 << e) | 0)) !== 0;
    }
  },
  Tp = 0,
  bu = new P(),
  fs = new vn(),
  ei = new et(),
  Ua = new P(),
  gr = new P(),
  Ep = new P(),
  wp = new vn(),
  Tu = new P(1, 0, 0),
  Eu = new P(0, 1, 0),
  wu = new P(0, 0, 1),
  Au = { type: "added" },
  Ap = { type: "removed" },
  ps = { type: "childadded", child: null },
  yc = { type: "childremoved", child: null },
  Mc = !0,
  Sc = !0,
  Ot = class i extends Wn {
    constructor() {
      (super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, "id", { value: Tp++ }),
        (this.uuid = Ui()),
        (this.name = ""),
        (this.type = "Object3D"),
        (this.parent = null),
        (this.children = []),
        (this.up = i.DEFAULT_UP.clone()));
      let e = new P(),
        t = new Ln(),
        n = new vn(),
        s = new P(1, 1, 1);
      function r() {
        n.setFromEuler(t, !1);
      }
      function a() {
        t.setFromQuaternion(n, void 0, !1);
      }
      (t._onChange(r),
        n._onChange(a),
        Object.defineProperties(this, {
          position: { configurable: !0, enumerable: !0, value: e },
          rotation: { configurable: !0, enumerable: !0, value: t },
          quaternion: { configurable: !0, enumerable: !0, value: n },
          scale: { configurable: !0, enumerable: !0, value: s },
          modelViewMatrix: { value: new et() },
          normalMatrix: { value: new Oe() },
        }),
        (this.matrix = new et()),
        (this.matrixWorld = new et()),
        (this.matrixAutoUpdate = Mc),
        (this.matrixWorldAutoUpdate = Sc),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new Dr()),
        (this.visible = !0),
        (this.castShadow = !1),
        (this.receiveShadow = !1),
        (this.frustumCulled = !0),
        (this.renderOrder = 0),
        (this.animations = []),
        (this.customDepthMaterial = void 0),
        (this.customDistanceMaterial = void 0),
        (this.static = !1),
        (this.userData = {}),
        (this.pivot = null));
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(e) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        this.matrix.premultiply(e),
        this.matrix.decompose(this.position, this.quaternion, this.scale),
        this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot));
    }
    applyQuaternion(e) {
      return (this.quaternion.premultiply(e), this);
    }
    setRotationFromAxisAngle(e, t) {
      this.quaternion.setFromAxisAngle(e, t);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, !0);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, t) {
      return (fs.setFromAxisAngle(e, t), this.quaternion.multiply(fs), this);
    }
    rotateOnWorldAxis(e, t) {
      return (fs.setFromAxisAngle(e, t), this.quaternion.premultiply(fs), this);
    }
    rotateX(e) {
      return this.rotateOnAxis(Tu, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(Eu, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(wu, e);
    }
    translateOnAxis(e, t) {
      return (bu.copy(e).applyQuaternion(this.quaternion), this.position.add(bu.multiplyScalar(t)), this);
    }
    translateX(e) {
      return this.translateOnAxis(Tu, e);
    }
    translateY(e) {
      return this.translateOnAxis(Eu, e);
    }
    translateZ(e) {
      return this.translateOnAxis(wu, e);
    }
    localToWorld(e) {
      return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld));
    }
    worldToLocal(e) {
      return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(ei.copy(this.matrixWorld).invert()));
    }
    lookAt(e, t, n) {
      e.isVector3 ? Ua.copy(e) : Ua.set(e, t, n);
      let s = this.parent;
      (this.updateWorldMatrix(!0, !1),
        gr.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight ? ei.lookAt(gr, Ua, this.up) : ei.lookAt(Ua, gr, this.up),
        this.quaternion.setFromRotationMatrix(ei),
        s &&
          (ei.extractRotation(s.matrixWorld),
          fs.setFromRotationMatrix(ei),
          this.quaternion.premultiply(fs.invert())));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
        return this;
      }
      return e === this
        ? (Le("Object3D.add: object can't be added as a child of itself.", e), this)
        : (e && e.isObject3D
            ? (e.removeFromParent(),
              (e.parent = this),
              this.children.push(e),
              e.dispatchEvent(Au),
              (ps.child = e),
              this.dispatchEvent(ps),
              (ps.child = null))
            : Le("Object3D.add: object not an instance of THREE.Object3D.", e),
          this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      let t = this.children.indexOf(e);
      return (
        t !== -1 &&
          ((e.parent = null),
          this.children.splice(t, 1),
          e.dispatchEvent(Ap),
          (yc.child = e),
          this.dispatchEvent(yc),
          (yc.child = null)),
        this
      );
    }
    removeFromParent() {
      let e = this.parent;
      return (e !== null && e.remove(this), this);
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(e) {
      return (
        this.updateWorldMatrix(!0, !1),
        ei.copy(this.matrixWorld).invert(),
        e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), ei.multiply(e.parent.matrixWorld)),
        e.applyMatrix4(ei),
        e.removeFromParent(),
        (e.parent = this),
        this.children.push(e),
        e.updateWorldMatrix(!1, !0),
        e.dispatchEvent(Au),
        (ps.child = e),
        this.dispatchEvent(ps),
        (ps.child = null),
        this
      );
    }
    getObjectById(e) {
      return this.getObjectByProperty("id", e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty("name", e);
    }
    getObjectByProperty(e, t) {
      if (this[e] === t) return this;
      for (let n = 0, s = this.children.length; n < s; n++) {
        let a = this.children[n].getObjectByProperty(e, t);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(e, t, n = []) {
      this[e] === t && n.push(this);
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, n);
      return n;
    }
    getWorldPosition(e) {
      return (this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld));
    }
    getWorldQuaternion(e) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(gr, e, Ep), e);
    }
    getWorldScale(e) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(gr, wp, e), e);
    }
    getWorldDirection(e) {
      this.updateWorldMatrix(!0, !1);
      let t = this.matrixWorld.elements;
      return e.set(t[8], t[9], t[10]).normalize();
    }
    raycast() {}
    intersectsFrustum() {
      return !0;
    }
    traverse(e) {
      e(this);
      let t = this.children;
      for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === !1) return;
      e(this);
      let t = this.children;
      for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
    }
    traverseAncestors(e) {
      let t = this.parent;
      t !== null && (e(t), t.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      let e = this.pivot;
      if (e !== null) {
        let t = e.x,
          n = e.y,
          s = e.z,
          r = this.matrix.elements;
        ((r[12] += t - r[0] * t - r[4] * n - r[8] * s),
          (r[13] += n - r[1] * t - r[5] * n - r[9] * s),
          (r[14] += s - r[2] * t - r[6] * n - r[10] * s));
      }
      this.matrixWorldNeedsUpdate = !0;
    }
    updateMatrixWorld(e) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || e) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (e = !0)));
      let t = this.children;
      for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, t, n = !1) {
      let s = this.parent;
      if (
        (e === !0 && s !== null && s.updateWorldMatrix(!0, !1) === !0 && (n = !0),
        this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || n) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (n = !0)),
        t === !0)
      ) {
        let r = this.children;
        for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(!1, !0, n);
      }
      return n;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string",
        n = {};
      t &&
        ((e = {
          geometries: {},
          materials: {},
          textures: {},
          images: {},
          shapes: {},
          skeletons: {},
          animations: {},
          nodes: {},
        }),
        (n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
      let s = {};
      ((s.uuid = this.uuid),
        (s.type = this.type),
        (s.name = this.name),
        (s.castShadow = this.castShadow),
        (s.receiveShadow = this.receiveShadow),
        (s.visible = this.visible),
        (s.frustumCulled = this.frustumCulled),
        (s.renderOrder = this.renderOrder),
        (s.static = this.static),
        (s.matrixAutoUpdate = this.matrixAutoUpdate),
        (s.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate),
        Object.keys(this.userData).length > 0 && (s.userData = this.userData),
        (s.layers = this.layers.mask),
        (s.matrix = this.matrix.toArray()),
        (s.up = this.up.toArray()),
        this.pivot !== null && (s.pivot = this.pivot.toArray()),
        this.morphTargetDictionary !== void 0 &&
          (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)),
        this.morphTargetInfluences !== void 0 &&
          (s.morphTargetInfluences = this.morphTargetInfluences.slice()),
        this.isMesh && (s.count = this.count),
        this.isInstancedMesh &&
          ((s.type = "InstancedMesh"),
          (s.instanceMatrix = this.instanceMatrix.toJSON()),
          this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON()),
          this.morphTexture !== null && (s.morphTexture = this.morphTexture.toJSON(e))),
        this.isBatchedMesh &&
          ((s.type = "BatchedMesh"),
          (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
          (s.sortObjects = this.sortObjects),
          (s.drawRanges = this._drawRanges),
          (s.reservedRanges = this._reservedRanges),
          (s.geometryInfo = this._geometryInfo.map((o) => ({
            ...o,
            boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
            boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0,
          }))),
          (s.instanceInfo = this._instanceInfo.map((o) => ({ ...o }))),
          (s.availableInstanceIds = this._availableInstanceIds.slice()),
          (s.availableGeometryIds = this._availableGeometryIds.slice()),
          (s.nextIndexStart = this._nextIndexStart),
          (s.nextVertexStart = this._nextVertexStart),
          (s.geometryCount = this._geometryCount),
          (s.maxInstanceCount = this._maxInstanceCount),
          (s.maxVertexCount = this._maxVertexCount),
          (s.maxIndexCount = this._maxIndexCount),
          (s.geometryInitialized = this._geometryInitialized),
          (s.matricesTexture = this._matricesTexture.toJSON(e)),
          (s.indirectTexture = this._indirectTexture.toJSON(e)),
          this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)),
          this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
          this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON())));
      function r(o, l) {
        return (o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid);
      }
      if (this.isScene)
        (this.background &&
          (this.background.isColor
            ? (s.background = this.background.toJSON())
            : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)),
          this.environment &&
            this.environment.isTexture &&
            this.environment.isRenderTargetTexture !== !0 &&
            (s.environment = this.environment.toJSON(e).uuid));
      else if (this.isMesh || this.isLine || this.isPoints) {
        s.geometry = r(e.geometries, this.geometry);
        let o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          let l = o.shapes;
          if (Array.isArray(l))
            for (let c = 0, h = l.length; c < h; c++) {
              let d = l[c];
              r(e.shapes, d);
            }
          else r(e.shapes, l);
        }
      }
      if (
        (this.isSkinnedMesh &&
          ((s.bindMode = this.bindMode),
          (s.bindMatrix = this.bindMatrix.toArray()),
          this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
        this.material !== void 0)
      )
        if (Array.isArray(this.material)) {
          let o = [];
          for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
          s.material = o;
        } else s.material = r(e.materials, this.material);
      if (this.children.length > 0) {
        s.children = [];
        for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        s.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          let l = this.animations[o];
          s.animations.push(r(e.animations, l));
        }
      }
      if (t) {
        let o = a(e.geometries),
          l = a(e.materials),
          c = a(e.textures),
          h = a(e.images),
          d = a(e.shapes),
          u = a(e.skeletons),
          p = a(e.animations),
          g = a(e.nodes);
        (o.length > 0 && (n.geometries = o),
          l.length > 0 && (n.materials = l),
          c.length > 0 && (n.textures = c),
          h.length > 0 && (n.images = h),
          d.length > 0 && (n.shapes = d),
          u.length > 0 && (n.skeletons = u),
          p.length > 0 && (n.animations = p),
          g.length > 0 && (n.nodes = g));
      }
      return ((n.object = s), n);
      function a(o) {
        let l = [];
        for (let c in o) {
          let h = o[c];
          (delete h.metadata, l.push(h));
        }
        return l;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, t = !0) {
      if (
        ((this.name = e.name),
        this.up.copy(e.up),
        this.position.copy(e.position),
        (this.rotation.order = e.rotation.order),
        this.quaternion.copy(e.quaternion),
        this.scale.copy(e.scale),
        (this.pivot = e.pivot !== null ? e.pivot.clone() : null),
        this.matrix.copy(e.matrix),
        this.matrixWorld.copy(e.matrixWorld),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        (this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate),
        (this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate),
        (this.layers.mask = e.layers.mask),
        (this.visible = e.visible),
        (this.castShadow = e.castShadow),
        (this.receiveShadow = e.receiveShadow),
        (this.frustumCulled = e.frustumCulled),
        (this.renderOrder = e.renderOrder),
        (this.static = e.static),
        (this.animations = e.animations.slice()),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        t === !0)
      )
        for (let n = 0; n < e.children.length; n++) {
          let s = e.children[n];
          this.add(s.clone());
        }
      return this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    static get DEFAULT_MATRIX_AUTO_UPDATE() {
      return (
        Hn(
          'Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.',
        ),
        Mc
      );
    }
    static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
      (Hn(
        'Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.',
      ),
        (Mc = e));
    }
    static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
      return (
        Hn(
          'Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.',
        ),
        Sc
      );
    }
    static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
      (Hn(
        'Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.',
      ),
        (Sc = e));
    }
  };
Ot.DEFAULT_UP = new P(0, 1, 0);
var ft = class extends Ot {
    constructor() {
      (super(), (this.isGroup = !0), (this.type = "Group"));
    }
  },
  Rp = { type: "move" },
  Os = class {
    constructor() {
      ((this._targetRay = null), (this._grip = null), (this._hand = null));
    }
    getHandSpace() {
      return (
        this._hand === null &&
          ((this._hand = new ft()),
          (this._hand.matrixAutoUpdate = !1),
          (this._hand.visible = !1),
          (this._hand.joints = {}),
          (this._hand.inputState = { pinching: !1 })),
        this._hand
      );
    }
    getTargetRaySpace() {
      return (
        this._targetRay === null &&
          ((this._targetRay = new ft()),
          (this._targetRay.matrixAutoUpdate = !1),
          (this._targetRay.visible = !1),
          (this._targetRay.hasLinearVelocity = !1),
          (this._targetRay.linearVelocity = new P()),
          (this._targetRay.hasAngularVelocity = !1),
          (this._targetRay.angularVelocity = new P())),
        this._targetRay
      );
    }
    getGripSpace() {
      return (
        this._grip === null &&
          ((this._grip = new ft()),
          (this._grip.matrixAutoUpdate = !1),
          (this._grip.visible = !1),
          (this._grip.hasLinearVelocity = !1),
          (this._grip.linearVelocity = new P()),
          (this._grip.hasAngularVelocity = !1),
          (this._grip.angularVelocity = new P()),
          (this._grip.eventsEnabled = !1)),
        this._grip
      );
    }
    dispatchEvent(e) {
      return (
        this._targetRay !== null && this._targetRay.dispatchEvent(e),
        this._grip !== null && this._grip.dispatchEvent(e),
        this._hand !== null && this._hand.dispatchEvent(e),
        this
      );
    }
    connect(e) {
      if (e && e.hand) {
        let t = this._hand;
        if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
      }
      return (this.dispatchEvent({ type: "connected", data: e }), this);
    }
    disconnect(e) {
      return (
        this.dispatchEvent({ type: "disconnected", data: e }),
        this._targetRay !== null && (this._targetRay.visible = !1),
        this._grip !== null && (this._grip.visible = !1),
        this._hand !== null && (this._hand.visible = !1),
        this
      );
    }
    update(e, t, n) {
      let s = null,
        r = null,
        a = null,
        o = this._targetRay,
        l = this._grip,
        c = this._hand;
      if (e && t.session.visibilityState !== "visible-blurred") {
        if (c && e.hand) {
          a = !0;
          for (let x of e.hand.values()) {
            let m = t.getJointPose(x, n),
              f = this._getHandJoint(c, x);
            (m !== null &&
              (f.matrix.fromArray(m.transform.matrix),
              f.matrix.decompose(f.position, f.quaternion, f.scale),
              (f.matrixWorldNeedsUpdate = !0),
              (f.jointRadius = m.radius)),
              (f.visible = m !== null));
          }
          let h = c.joints["index-finger-tip"],
            d = c.joints["thumb-tip"],
            u = h.position.distanceTo(d.position),
            p = 0.02,
            g = 0.005;
          c.inputState.pinching && u > p + g
            ? ((c.inputState.pinching = !1),
              this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this }))
            : !c.inputState.pinching &&
              u <= p - g &&
              ((c.inputState.pinching = !0),
              this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
        } else
          l !== null &&
            e.gripSpace &&
            ((r = t.getPose(e.gripSpace, n)),
            r !== null &&
              (l.matrix.fromArray(r.transform.matrix),
              l.matrix.decompose(l.position, l.quaternion, l.scale),
              (l.matrixWorldNeedsUpdate = !0),
              r.linearVelocity
                ? ((l.hasLinearVelocity = !0), l.linearVelocity.copy(r.linearVelocity))
                : (l.hasLinearVelocity = !1),
              r.angularVelocity
                ? ((l.hasAngularVelocity = !0), l.angularVelocity.copy(r.angularVelocity))
                : (l.hasAngularVelocity = !1),
              l.eventsEnabled && l.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
        o !== null &&
          ((s = t.getPose(e.targetRaySpace, n)),
          s === null && r !== null && (s = r),
          s !== null &&
            (o.matrix.fromArray(s.transform.matrix),
            o.matrix.decompose(o.position, o.quaternion, o.scale),
            (o.matrixWorldNeedsUpdate = !0),
            s.linearVelocity
              ? ((o.hasLinearVelocity = !0), o.linearVelocity.copy(s.linearVelocity))
              : (o.hasLinearVelocity = !1),
            s.angularVelocity
              ? ((o.hasAngularVelocity = !0), o.angularVelocity.copy(s.angularVelocity))
              : (o.hasAngularVelocity = !1),
            this.dispatchEvent(Rp)));
      }
      return (
        o !== null && (o.visible = s !== null),
        l !== null && (l.visible = r !== null),
        c !== null && (c.visible = a !== null),
        this
      );
    }
    _getHandJoint(e, t) {
      if (e.joints[t.jointName] === void 0) {
        let n = new ft();
        ((n.matrixAutoUpdate = !1), (n.visible = !1), (e.joints[t.jointName] = n), e.add(n));
      }
      return e.joints[t.jointName];
    }
  },
  Bd = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  Rn = { h: 0, s: 0, l: 0 },
  Wi = { h: 0, s: 0, l: 0 };
function bc(i, e, t) {
  return (
    t < 0 && (t += 1),
    t > 1 && (t -= 1),
    t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i
  );
}
var Ce = class {
    constructor(e, t, n) {
      return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(e, t, n));
    }
    set(e, t, n) {
      if (t === void 0 && n === void 0) {
        let s = e;
        s && s.isColor
          ? this.copy(s)
          : typeof s == "number"
            ? this.setHex(s)
            : typeof s == "string" && this.setStyle(s);
      } else this.setRGB(e, t, n);
      return this;
    }
    setScalar(e) {
      return ((this.r = e), (this.g = e), (this.b = e), this);
    }
    setHex(e, t = Nt) {
      return (
        (e = Math.floor(e)),
        (this.r = ((e >> 16) & 255) / 255),
        (this.g = ((e >> 8) & 255) / 255),
        (this.b = (e & 255) / 255),
        Xe.colorSpaceToWorking(this, t),
        this
      );
    }
    setRGB(e, t, n, s = Xe.workingColorSpace) {
      return ((this.r = e), (this.g = t), (this.b = n), Xe.colorSpaceToWorking(this, s), this);
    }
    setHSL(e, t, n, s = Xe.workingColorSpace) {
      if (((e = _h(e, 1)), (t = Ve(t, 0, 1)), (n = Ve(n, 0, 1)), t === 0)) this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + t) : n + t - n * t,
          a = 2 * n - r;
        ((this.r = bc(a, r, e + 1 / 3)), (this.g = bc(a, r, e)), (this.b = bc(a, r, e - 1 / 3)));
      }
      return (Xe.colorSpaceToWorking(this, s), this);
    }
    setStyle(e, t = Nt) {
      function n(r) {
        r !== void 0 && parseFloat(r) < 1 && Pe("Color: Alpha component of " + e + " will be ignored.");
      }
      let s;
      if ((s = /^(\w+)\(([^\)]*)\)/.exec(e))) {
        let r,
          a = s[1],
          o = s[2];
        switch (a) {
          case "rgb":
          case "rgba":
            if ((r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)))
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(255, parseInt(r[1], 10)) / 255,
                  Math.min(255, parseInt(r[2], 10)) / 255,
                  Math.min(255, parseInt(r[3], 10)) / 255,
                  t,
                )
              );
            if (
              (r =
                /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  o,
                ))
            )
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(100, parseFloat(r[1])) / 100,
                  Math.min(100, parseFloat(r[2])) / 100,
                  Math.min(100, parseFloat(r[3])) / 100,
                  t,
                )
              );
            break;
          case "hsl":
          case "hsla":
            if (
              (r =
                /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  o,
                ))
            )
              return (
                n(r[4]),
                this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t)
              );
            break;
          default:
            Pe("Color: Unknown color model " + e);
        }
      } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(e))) {
        let r = s[1],
          a = r.length;
        if (a === 3)
          return this.setRGB(
            parseInt(r.charAt(0), 16) / 15,
            parseInt(r.charAt(1), 16) / 15,
            parseInt(r.charAt(2), 16) / 15,
            t,
          );
        if (a === 6) return this.setHex(parseInt(r, 16), t);
        Pe("Color: Invalid hex color " + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = Nt) {
      let n = Bd[e.toLowerCase()];
      return (n !== void 0 ? this.setHex(n, t) : Pe("Color: Unknown color " + e), this);
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return ((this.r = e.r), (this.g = e.g), (this.b = e.b), this);
    }
    copySRGBToLinear(e) {
      return ((this.r = ri(e.r)), (this.g = ri(e.g)), (this.b = ri(e.b)), this);
    }
    copyLinearToSRGB(e) {
      return ((this.r = Cs(e.r)), (this.g = Cs(e.g)), (this.b = Cs(e.b)), this);
    }
    convertSRGBToLinear() {
      return (this.copySRGBToLinear(this), this);
    }
    convertLinearToSRGB() {
      return (this.copyLinearToSRGB(this), this);
    }
    getHex(e = Nt) {
      return (
        Xe.workingToColorSpace(Vt.copy(this), e),
        Math.round(Ve(Vt.r * 255, 0, 255)) * 65536 +
          Math.round(Ve(Vt.g * 255, 0, 255)) * 256 +
          Math.round(Ve(Vt.b * 255, 0, 255))
      );
    }
    getHexString(e = Nt) {
      return ("000000" + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = Xe.workingColorSpace) {
      Xe.workingToColorSpace(Vt.copy(this), t);
      let n = Vt.r,
        s = Vt.g,
        r = Vt.b,
        a = Math.max(n, s, r),
        o = Math.min(n, s, r),
        l,
        c,
        h = (o + a) / 2;
      if (o === a) ((l = 0), (c = 0));
      else {
        let d = a - o;
        switch (((c = h <= 0.5 ? d / (a + o) : d / (2 - a - o)), a)) {
          case n:
            l = (s - r) / d + (s < r ? 6 : 0);
            break;
          case s:
            l = (r - n) / d + 2;
            break;
          case r:
            l = (n - s) / d + 4;
            break;
        }
        l /= 6;
      }
      return ((e.h = l), (e.s = c), (e.l = h), e);
    }
    getRGB(e, t = Xe.workingColorSpace) {
      return (Xe.workingToColorSpace(Vt.copy(this), t), (e.r = Vt.r), (e.g = Vt.g), (e.b = Vt.b), e);
    }
    getStyle(e = Nt) {
      Xe.workingToColorSpace(Vt.copy(this), e);
      let t = Vt.r,
        n = Vt.g,
        s = Vt.b;
      return e !== Nt
        ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
        : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
    }
    offsetHSL(e, t, n) {
      return (this.getHSL(Rn), this.setHSL(Rn.h + e, Rn.s + t, Rn.l + n));
    }
    add(e) {
      return ((this.r += e.r), (this.g += e.g), (this.b += e.b), this);
    }
    addColors(e, t) {
      return ((this.r = e.r + t.r), (this.g = e.g + t.g), (this.b = e.b + t.b), this);
    }
    addScalar(e) {
      return ((this.r += e), (this.g += e), (this.b += e), this);
    }
    sub(e) {
      return (
        (this.r = Math.max(0, this.r - e.r)),
        (this.g = Math.max(0, this.g - e.g)),
        (this.b = Math.max(0, this.b - e.b)),
        this
      );
    }
    multiply(e) {
      return ((this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this);
    }
    multiplyScalar(e) {
      return ((this.r *= e), (this.g *= e), (this.b *= e), this);
    }
    lerp(e, t) {
      return (
        (this.r += (e.r - this.r) * t),
        (this.g += (e.g - this.g) * t),
        (this.b += (e.b - this.b) * t),
        this
      );
    }
    lerpColors(e, t, n) {
      return (
        (this.r = e.r + (t.r - e.r) * n),
        (this.g = e.g + (t.g - e.g) * n),
        (this.b = e.b + (t.b - e.b) * n),
        this
      );
    }
    lerpHSL(e, t) {
      (this.getHSL(Rn), e.getHSL(Wi), Rn.s === 0 && (Rn.h = Wi.h), Wi.s === 0 && (Wi.h = Rn.h));
      let n = Er(Rn.h, Wi.h, t),
        s = Er(Rn.s, Wi.s, t),
        r = Er(Rn.l, Wi.l, t);
      return (this.setHSL(n, s, r), this);
    }
    setFromVector3(e) {
      return ((this.r = e.x), (this.g = e.y), (this.b = e.z), this);
    }
    applyMatrix3(e) {
      let t = this.r,
        n = this.g,
        s = this.b,
        r = e.elements;
      return (
        (this.r = r[0] * t + r[3] * n + r[6] * s),
        (this.g = r[1] * t + r[4] * n + r[7] * s),
        (this.b = r[2] * t + r[5] * n + r[8] * s),
        this
      );
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return ((this.r = e[t]), (this.g = e[t + 1]), (this.b = e[t + 2]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.r), (e[t + 1] = this.g), (e[t + 2] = this.b), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.r = e.getX(t)), (this.g = e.getY(t)), (this.b = e.getZ(t)), this);
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      (yield this.r, yield this.g, yield this.b);
    }
  },
  Vt = new Ce();
Ce.NAMES = Bd;
var Bs = class extends Ot {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new Ln()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new Ln()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.background = e.background !== null ? e.background.clone() : null),
        (this.environment = e.environment !== null ? e.environment.clone() : null),
        (this.fog = e.fog !== null ? e.fog.clone() : null),
        (this.backgroundBlurriness = e.backgroundBlurriness),
        (this.backgroundIntensity = e.backgroundIntensity),
        this.backgroundRotation.copy(e.backgroundRotation),
        (this.environmentIntensity = e.environmentIntensity),
        this.environmentRotation.copy(e.environmentRotation),
        (this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        this.fog !== null && (t.object.fog = this.fog.toJSON()),
        (t.object.backgroundBlurriness = this.backgroundBlurriness),
        (t.object.backgroundIntensity = this.backgroundIntensity),
        (t.object.backgroundRotation = this.backgroundRotation.toArray()),
        (t.object.environmentIntensity = this.environmentIntensity),
        (t.object.environmentRotation = this.environmentRotation.toArray()),
        t
      );
    }
  },
  Cn = new P(),
  ti = new P(),
  Tc = new P(),
  ni = new P(),
  ms = new P(),
  gs = new P(),
  Ru = new P(),
  Ec = new P(),
  wc = new P(),
  Ac = new P(),
  Rc = new rt(),
  Cc = new rt(),
  Pc = new rt(),
  zs = class i {
    constructor(e = new P(), t = new P(), n = new P()) {
      ((this.a = e), (this.b = t), (this.c = n));
    }
    static getNormal(e, t, n, s) {
      (s.subVectors(n, t), Cn.subVectors(e, t), s.cross(Cn));
      let r = s.lengthSq();
      return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
    }
    static getBarycoord(e, t, n, s, r) {
      (Cn.subVectors(s, t), ti.subVectors(n, t), Tc.subVectors(e, t));
      let a = Cn.dot(Cn),
        o = Cn.dot(ti),
        l = Cn.dot(Tc),
        c = ti.dot(ti),
        h = ti.dot(Tc),
        d = a * c - o * o;
      if (d === 0) return (r.set(0, 0, 0), null);
      let u = 1 / d,
        p = (c * l - o * h) * u,
        g = (a * h - o * l) * u;
      return r.set(1 - p - g, g, p);
    }
    static containsPoint(e, t, n, s) {
      return this.getBarycoord(e, t, n, s, ni) === null ? !1 : ni.x >= 0 && ni.y >= 0 && ni.x + ni.y <= 1;
    }
    static getInterpolation(e, t, n, s, r, a, o, l) {
      return this.getBarycoord(e, t, n, s, ni) === null
        ? ((l.x = 0), (l.y = 0), "z" in l && (l.z = 0), "w" in l && (l.w = 0), null)
        : (l.setScalar(0),
          l.addScaledVector(r, ni.x),
          l.addScaledVector(a, ni.y),
          l.addScaledVector(o, ni.z),
          l);
    }
    static getInterpolatedAttribute(e, t, n, s, r, a) {
      return (
        Rc.setScalar(0),
        Cc.setScalar(0),
        Pc.setScalar(0),
        Rc.fromBufferAttribute(e, t),
        Cc.fromBufferAttribute(e, n),
        Pc.fromBufferAttribute(e, s),
        a.setScalar(0),
        a.addScaledVector(Rc, r.x),
        a.addScaledVector(Cc, r.y),
        a.addScaledVector(Pc, r.z),
        a
      );
    }
    static isFrontFacing(e, t, n, s) {
      return (Cn.subVectors(n, t), ti.subVectors(e, t), Cn.cross(ti).dot(s) < 0);
    }
    set(e, t, n) {
      return (this.a.copy(e), this.b.copy(t), this.c.copy(n), this);
    }
    setFromPointsAndIndices(e, t, n, s) {
      return (this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this);
    }
    setFromAttributeAndIndices(e, t, n, s) {
      return (
        this.a.fromBufferAttribute(e, t),
        this.b.fromBufferAttribute(e, n),
        this.c.fromBufferAttribute(e, s),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return (this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this);
    }
    getArea() {
      return (Cn.subVectors(this.c, this.b), ti.subVectors(this.a, this.b), Cn.cross(ti).length() * 0.5);
    }
    getMidpoint(e) {
      return e
        .addVectors(this.a, this.b)
        .add(this.c)
        .multiplyScalar(1 / 3);
    }
    getNormal(e) {
      return i.getNormal(this.a, this.b, this.c, e);
    }
    getPlane(e) {
      return e.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(e, t) {
      return i.getBarycoord(e, this.a, this.b, this.c, t);
    }
    getInterpolation(e, t, n, s, r) {
      return i.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
    }
    containsPoint(e) {
      return i.containsPoint(e, this.a, this.b, this.c);
    }
    isFrontFacing(e) {
      return i.isFrontFacing(this.a, this.b, this.c, e);
    }
    intersectsBox(e) {
      return e.intersectsTriangle(this);
    }
    closestPointToPoint(e, t) {
      let n = this.a,
        s = this.b,
        r = this.c,
        a,
        o;
      (ms.subVectors(s, n), gs.subVectors(r, n), Ec.subVectors(e, n));
      let l = ms.dot(Ec),
        c = gs.dot(Ec);
      if (l <= 0 && c <= 0) return t.copy(n);
      wc.subVectors(e, s);
      let h = ms.dot(wc),
        d = gs.dot(wc);
      if (h >= 0 && d <= h) return t.copy(s);
      let u = l * d - h * c;
      if (u <= 0 && l >= 0 && h <= 0 && l - h > 0)
        return ((a = l / (l - h)), t.copy(n).addScaledVector(ms, a));
      Ac.subVectors(e, r);
      let p = ms.dot(Ac),
        g = gs.dot(Ac);
      if (g >= 0 && p <= g) return t.copy(r);
      let x = p * c - l * g;
      if (x <= 0 && c >= 0 && g <= 0) return ((o = c / (c - g)), t.copy(n).addScaledVector(gs, o));
      let m = h * g - p * d;
      if (m <= 0 && d - h >= 0 && p - g >= 0)
        return (Ru.subVectors(r, s), (o = (d - h) / (d - h + (p - g))), t.copy(s).addScaledVector(Ru, o));
      let f = 1 / (m + x + u);
      return ((a = x * f), (o = u * f), t.copy(n).addScaledVector(ms, a).addScaledVector(gs, o));
    }
    equals(e) {
      return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
    }
  },
  Si = class {
    constructor(e = new P(1 / 0, 1 / 0, 1 / 0), t = new P(-1 / 0, -1 / 0, -1 / 0)) {
      ((this.isBox3 = !0), (this.min = e), (this.max = t));
    }
    set(e, t) {
      return (this.min.copy(e), this.max.copy(t), this);
    }
    setFromArray(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Pn.fromArray(e, t));
      return this;
    }
    setFromBufferAttribute(e) {
      this.makeEmpty();
      for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Pn.fromBufferAttribute(e, t));
      return this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      let n = Pn.copy(t).multiplyScalar(0.5);
      return (this.min.copy(e).sub(n), this.max.copy(e).add(n), this);
    }
    setFromObject(e, t = !1) {
      return (this.makeEmpty(), this.expandByObject(e, t));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return (this.min.copy(e.min), this.max.copy(e.max), this);
    }
    makeEmpty() {
      return (
        (this.min.x = this.min.y = this.min.z = 1 / 0),
        (this.max.x = this.max.y = this.max.z = -1 / 0),
        this
      );
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return (this.min.min(e), this.max.max(e), this);
    }
    expandByVector(e) {
      return (this.min.sub(e), this.max.add(e), this);
    }
    expandByScalar(e) {
      return (this.min.addScalar(-e), this.max.addScalar(e), this);
    }
    expandByObject(e, t = !1) {
      e.updateWorldMatrix(!1, !1);
      let n = e.geometry;
      if (n !== void 0) {
        let r = n.getAttribute("position");
        if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0)
          for (let a = 0, o = r.count; a < o; a++)
            (e.isMesh === !0 ? e.getVertexPosition(a, Pn) : Pn.fromBufferAttribute(r, a),
              Pn.applyMatrix4(e.matrixWorld),
              this.expandByPoint(Pn));
        else
          (e.boundingBox !== void 0
            ? (e.boundingBox === null && e.computeBoundingBox(), Fa.copy(e.boundingBox))
            : (n.boundingBox === null && n.computeBoundingBox(), Fa.copy(n.boundingBox)),
            Fa.applyMatrix4(e.matrixWorld),
            this.union(Fa));
      }
      let s = e.children;
      for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
      return this;
    }
    containsPoint(e) {
      return (
        e.x >= this.min.x &&
        e.x <= this.max.x &&
        e.y >= this.min.y &&
        e.y <= this.max.y &&
        e.z >= this.min.z &&
        e.z <= this.max.z
      );
    }
    containsBox(e) {
      return (
        this.min.x <= e.min.x &&
        e.max.x <= this.max.x &&
        this.min.y <= e.min.y &&
        e.max.y <= this.max.y &&
        this.min.z <= e.min.z &&
        e.max.z <= this.max.z
      );
    }
    getParameter(e, t) {
      return t.set(
        (e.x - this.min.x) / (this.max.x - this.min.x),
        (e.y - this.min.y) / (this.max.y - this.min.y),
        (e.z - this.min.z) / (this.max.z - this.min.z),
      );
    }
    intersectsBox(e) {
      return (
        e.max.x >= this.min.x &&
        e.min.x <= this.max.x &&
        e.max.y >= this.min.y &&
        e.min.y <= this.max.y &&
        e.max.z >= this.min.z &&
        e.min.z <= this.max.z
      );
    }
    intersectsSphere(e) {
      return e.isEmpty()
        ? !1
        : (this.clampPoint(e.center, Pn), Pn.distanceToSquared(e.center) <= e.radius * e.radius);
    }
    intersectsPlane(e) {
      let t, n;
      return (
        e.normal.x > 0
          ? ((t = e.normal.x * this.min.x), (n = e.normal.x * this.max.x))
          : ((t = e.normal.x * this.max.x), (n = e.normal.x * this.min.x)),
        e.normal.y > 0
          ? ((t += e.normal.y * this.min.y), (n += e.normal.y * this.max.y))
          : ((t += e.normal.y * this.max.y), (n += e.normal.y * this.min.y)),
        e.normal.z > 0
          ? ((t += e.normal.z * this.min.z), (n += e.normal.z * this.max.z))
          : ((t += e.normal.z * this.max.z), (n += e.normal.z * this.min.z)),
        t <= -e.constant && n >= -e.constant
      );
    }
    intersectsTriangle(e) {
      if (
        this.isEmpty() ||
        (this.getCenter(_r),
        Oa.subVectors(this.max, _r),
        _s.subVectors(e.a, _r),
        xs.subVectors(e.b, _r),
        vs.subVectors(e.c, _r),
        !Ic(Cp, _s, xs, vs, Oa))
      )
        return !1;
      (vi.subVectors(xs, _s), yi.subVectors(vs, xs), Xi.subVectors(_s, vs));
      let t = [
        0,
        -vi.z,
        vi.y,
        0,
        -yi.z,
        yi.y,
        0,
        -Xi.z,
        Xi.y,
        vi.z,
        0,
        -vi.x,
        yi.z,
        0,
        -yi.x,
        Xi.z,
        0,
        -Xi.x,
        -vi.y,
        vi.x,
        0,
        -yi.y,
        yi.x,
        0,
        -Xi.y,
        Xi.x,
        0,
      ];
      return Ic(t, _s, xs, vs, Oa)
        ? (Ba.crossVectors(vi, yi), (t = [Ba.x, Ba.y, Ba.z]), Ic(t, _s, xs, vs, Oa))
        : !1;
    }
    clampPoint(e, t) {
      return t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return this.clampPoint(e, Pn).distanceTo(e);
    }
    getBoundingSphere(e) {
      return (
        this.isEmpty()
          ? e.makeEmpty()
          : (this.getCenter(e.center), (e.radius = this.getSize(Pn).length() * 0.5)),
        e
      );
    }
    intersect(e) {
      return (this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this);
    }
    union(e) {
      return (this.min.min(e.min), this.max.max(e.max), this);
    }
    applyMatrix4(e) {
      return this.isEmpty()
        ? this
        : (ii[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
          ii[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
          ii[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
          ii[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
          ii[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
          ii[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
          ii[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
          ii[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
          this.setFromPoints(ii),
          this);
    }
    translate(e) {
      return (this.min.add(e), this.max.add(e), this);
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
    toJSON() {
      return { min: this.min.toArray(), max: this.max.toArray() };
    }
    fromJSON(e) {
      return (this.min.fromArray(e.min), this.max.fromArray(e.max), this);
    }
  },
  ii = [new P(), new P(), new P(), new P(), new P(), new P(), new P(), new P()],
  Pn = new P(),
  Fa = new Si(),
  _s = new P(),
  xs = new P(),
  vs = new P(),
  vi = new P(),
  yi = new P(),
  Xi = new P(),
  _r = new P(),
  Oa = new P(),
  Ba = new P(),
  qi = new P(),
  Cp = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function Ic(i, e, t, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    qi.fromArray(i, r);
    let o = s.x * Math.abs(qi.x) + s.y * Math.abs(qi.y) + s.z * Math.abs(qi.z),
      l = e.dot(qi),
      c = t.dot(qi),
      h = n.dot(qi);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return !1;
  }
  return !0;
}
var Tt = new P(),
  za = new ce(),
  Pp = 0,
  yt = class extends Wn {
    constructor(e, t, n = !1) {
      if ((super(), Array.isArray(e)))
        throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      ((this.isBufferAttribute = !0),
        Object.defineProperty(this, "id", { value: Pp++ }),
        (this.name = ""),
        (this.array = e),
        (this.itemSize = t),
        (this.count = e !== void 0 ? e.length / t : 0),
        (this.normalized = n),
        (this.usage = mh),
        (this.updateRanges = []),
        (this.gpuType = Mn),
        (this.version = 0),
        (this._normalizationScale = e !== void 0 ? zl(e) : void 0));
    }
    onUploadCallback() {}
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    setUsage(e) {
      return ((this.usage = e), this);
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return (
        (this.name = e.name),
        (this.array = new e.array.constructor(e.array)),
        (this.itemSize = e.itemSize),
        (this.count = e.count),
        (this.normalized = e.normalized),
        (this.usage = e.usage),
        (this.gpuType = e.gpuType),
        (this._normalizationScale = e._normalizationScale),
        this
      );
    }
    copyAt(e, t, n) {
      ((e *= this.itemSize), (n *= t.itemSize));
      for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[n + s];
      return this;
    }
    copyArray(e) {
      return (this.array.set(e), this);
    }
    applyMatrix3(e) {
      if (this.itemSize === 2)
        for (let t = 0, n = this.count; t < n; t++)
          (za.fromBufferAttribute(this, t), za.applyMatrix3(e), this.setXY(t, za.x, za.y));
      else if (this.itemSize === 3)
        for (let t = 0, n = this.count; t < n; t++)
          (Tt.fromBufferAttribute(this, t), Tt.applyMatrix3(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z));
      return this;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.count; t < n; t++)
        (Tt.fromBufferAttribute(this, t), Tt.applyMatrix4(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z));
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++)
        (Tt.fromBufferAttribute(this, t), Tt.applyNormalMatrix(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z));
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++)
        (Tt.fromBufferAttribute(this, t), Tt.transformDirection(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z));
      return this;
    }
    set(e, t = 0) {
      return (this.array.set(e, t), this);
    }
    getComponent(e, t) {
      let n = this.array[e * this.itemSize + t];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    setComponent(e, t, n) {
      return (this.normalized && (n = this._normalize(n)), (this.array[e * this.itemSize + t] = n), this);
    }
    getX(e) {
      let t = this.array[e * this.itemSize];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setX(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize] = t), this);
    }
    getY(e) {
      let t = this.array[e * this.itemSize + 1];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setY(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 1] = t), this);
    }
    getZ(e) {
      let t = this.array[e * this.itemSize + 2];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setZ(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 2] = t), this);
    }
    getW(e) {
      let t = this.array[e * this.itemSize + 3];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setW(e, t) {
      return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 3] = t), this);
    }
    setXY(e, t, n) {
      return (
        (e *= this.itemSize),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n))),
        (this.array[e + 0] = t),
        (this.array[e + 1] = n),
        this
      );
    }
    setXYZ(e, t, n, s) {
      return (
        (e *= this.itemSize),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n)), (s = this._normalize(s))),
        (this.array[e + 0] = t),
        (this.array[e + 1] = n),
        (this.array[e + 2] = s),
        this
      );
    }
    setXYZW(e, t, n, s, r) {
      return (
        (e *= this.itemSize),
        this.normalized &&
          ((t = this._normalize(t)),
          (n = this._normalize(n)),
          (s = this._normalize(s)),
          (r = this._normalize(r))),
        (this.array[e + 0] = t),
        (this.array[e + 1] = n),
        (this.array[e + 2] = s),
        (this.array[e + 3] = r),
        this
      );
    }
    onUpload(e) {
      return ((this.onUploadCallback = e), this);
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let e = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized,
      };
      return ((e.name = this.name), (e.usage = this.usage), (e.gpuType = this.gpuType), e);
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    _denormalize(e) {
      let t = this._normalizationScale;
      return t !== void 0 ? Math.max(e / t, -1) : xh(e, this.array);
    }
    _normalize(e) {
      let t = this._normalizationScale;
      return t !== void 0 ? Math.round(e * t) : vh(e, this.array);
    }
  };
var Nr = class extends yt {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
};
var Ur = class extends yt {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
};
var Je = class extends yt {
    constructor(e, t, n) {
      super(new Float32Array(e), t, n);
    }
  },
  Ip = new Si(),
  xr = new P(),
  Lc = new P(),
  bi = class {
    constructor(e = new P(), t = -1) {
      ((this.isSphere = !0), (this.center = e), (this.radius = t));
    }
    set(e, t) {
      return (this.center.copy(e), (this.radius = t), this);
    }
    setFromPoints(e, t) {
      let n = this.center;
      t !== void 0 ? n.copy(t) : Ip.setFromPoints(e).getCenter(n);
      let s = 0;
      for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, n.distanceToSquared(e[r]));
      return ((this.radius = Math.sqrt(s)), this);
    }
    copy(e) {
      return (this.center.copy(e.center), (this.radius = e.radius), this);
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return (this.center.set(0, 0, 0), (this.radius = -1), this);
    }
    containsPoint(e) {
      return this.radius >= 0 && e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      if (this.isEmpty() || e.isEmpty()) return !1;
      let t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      let n = this.center.distanceToSquared(e);
      return (
        t.copy(e),
        n > this.radius * this.radius &&
          (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)),
        t
      );
    }
    getBoundingBox(e) {
      return this.isEmpty()
        ? (e.makeEmpty(), e)
        : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return (this.center.applyMatrix4(e), (this.radius = this.radius * e.getMaxScaleOnAxis()), this);
    }
    translate(e) {
      return (this.center.add(e), this);
    }
    expandByPoint(e) {
      if (this.isEmpty()) return (this.center.copy(e), (this.radius = 0), this);
      xr.subVectors(e, this.center);
      let t = xr.lengthSq();
      if (t > this.radius * this.radius) {
        let n = Math.sqrt(t),
          s = (n - this.radius) * 0.5;
        (this.center.addScaledVector(xr, s / n), (this.radius += s));
      }
      return this;
    }
    union(e) {
      return e.isEmpty()
        ? this
        : this.isEmpty()
          ? (this.copy(e), this)
          : (this.center.equals(e.center) === !0
              ? (this.radius = Math.max(this.radius, e.radius))
              : (Lc.subVectors(e.center, this.center).setLength(e.radius),
                this.expandByPoint(xr.copy(e.center).add(Lc)),
                this.expandByPoint(xr.copy(e.center).sub(Lc))),
            this);
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(e) {
      return ((this.radius = e.radius), this.center.fromArray(e.center), this);
    }
  },
  Lp = 0,
  _n = new et(),
  Dc = new Ot(),
  ys = new P(),
  on = new Si(),
  vr = new Si(),
  zn = new P(),
  ka = new P(),
  Ga = new P(),
  at = class i extends Wn {
    constructor() {
      (super(),
        (this.isBufferGeometry = !0),
        Object.defineProperty(this, "id", { value: Lp++ }),
        (this.uuid = Ui()),
        (this.name = ""),
        (this.type = "BufferGeometry"),
        (this.index = null),
        (this.indirect = null),
        (this.indirectOffset = 0),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.morphTargetsRelative = !1),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null),
        (this.drawRange = { start: 0, count: 1 / 0 }),
        (this.userData = {}),
        (this._transformed = !1));
    }
    getIndex() {
      return this.index;
    }
    setIndex(e) {
      return (Array.isArray(e) ? (this.index = new (tp(e) ? Ur : Nr)(e, 1)) : (this.index = e), this);
    }
    setIndirect(e, t = 0) {
      return ((this.indirect = e), (this.indirectOffset = t), this);
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(e) {
      return this.attributes[e];
    }
    setAttribute(e, t) {
      return ((this.attributes[e] = t), this);
    }
    deleteAttribute(e) {
      return (delete this.attributes[e], this);
    }
    hasAttribute(e) {
      return this.attributes[e] !== void 0;
    }
    addGroup(e, t, n = 0) {
      this.groups.push({ start: e, count: t, materialIndex: n });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(e, t) {
      ((this.drawRange.start = e), (this.drawRange.count = t));
    }
    applyMatrix4(e) {
      let t = this.attributes.position;
      t !== void 0 && (t.applyMatrix4(e), (t.needsUpdate = !0));
      let n = this.attributes.normal;
      if (n !== void 0) {
        let r = new Oe().getNormalMatrix(e);
        (n.applyNormalMatrix(r), (n.needsUpdate = !0));
      }
      let s = this.attributes.tangent;
      return (
        s !== void 0 && (s.transformDirection(e), (s.needsUpdate = !0)),
        this.boundingBox !== null && this.computeBoundingBox(),
        this.boundingSphere !== null && this.computeBoundingSphere(),
        (this._transformed = !0),
        this
      );
    }
    applyQuaternion(e) {
      return (_n.makeRotationFromQuaternion(e), this.applyMatrix4(_n), this);
    }
    rotateX(e) {
      return (_n.makeRotationX(e), this.applyMatrix4(_n), this);
    }
    rotateY(e) {
      return (_n.makeRotationY(e), this.applyMatrix4(_n), this);
    }
    rotateZ(e) {
      return (_n.makeRotationZ(e), this.applyMatrix4(_n), this);
    }
    translate(e, t, n) {
      return (_n.makeTranslation(e, t, n), this.applyMatrix4(_n), this);
    }
    scale(e, t, n) {
      return (_n.makeScale(e, t, n), this.applyMatrix4(_n), this);
    }
    lookAt(e) {
      return (Dc.lookAt(e), Dc.updateMatrix(), this.applyMatrix4(Dc.matrix), this);
    }
    center() {
      return (
        this.computeBoundingBox(),
        this.boundingBox.getCenter(ys).negate(),
        this.translate(ys.x, ys.y, ys.z),
        this
      );
    }
    setFromPoints(e) {
      let t = this.getAttribute("position");
      if (t === void 0) {
        let n = [];
        for (let s = 0, r = e.length; s < r; s++) {
          let a = e[s];
          n.push(a.x, a.y, a.z || 0);
        }
        this.setAttribute("position", new Je(n, 3));
      } else {
        let n = Math.min(e.length, t.count);
        for (let s = 0; s < n; s++) {
          let r = e[s];
          t.setXYZ(s, r.x, r.y, r.z || 0);
        }
        (e.length > t.count &&
          Pe(
            "BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
          ),
          (t.needsUpdate = !0));
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new Si());
      let e = this.attributes.position,
        t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        (Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this),
          this.boundingBox.set(new P(-1 / 0, -1 / 0, -1 / 0), new P(1 / 0, 1 / 0, 1 / 0)));
        return;
      }
      if (e !== void 0) {
        if ((this.boundingBox.setFromBufferAttribute(e), t))
          for (let n = 0, s = t.length; n < s; n++) {
            let r = t[n];
            (on.setFromBufferAttribute(r),
              this.morphTargetsRelative
                ? (ka.addVectors(this.boundingBox.min, on.min),
                  Ga.addVectors(this.boundingBox.max, on.max),
                  this.boundingBox.expandByPoint(ka),
                  this.boundingBox.expandByPoint(Ga))
                : (this.boundingBox.expandByPoint(on.min), this.boundingBox.expandByPoint(on.max)));
          }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
        Le(
          'BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
          this,
        );
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new bi());
      let e = this.attributes.position,
        t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        (Le(
          "BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
          this,
        ),
          this.boundingSphere.set(new P(), 1 / 0));
        return;
      }
      if (e) {
        let n = this.boundingSphere.center;
        if ((on.setFromBufferAttribute(e), t))
          for (let r = 0, a = t.length; r < a; r++) {
            let o = t[r];
            (vr.setFromBufferAttribute(o),
              this.morphTargetsRelative
                ? (ka.addVectors(on.min, vr.min),
                  Ga.addVectors(on.max, vr.max),
                  on.expandByPoint(ka),
                  on.expandByPoint(Ga))
                : (on.expandByPoint(vr.min), on.expandByPoint(vr.max)));
          }
        on.getCenter(n);
        let s = 0;
        for (let r = 0, a = e.count; r < a; r++)
          (zn.fromBufferAttribute(e, r), (s = Math.max(s, n.distanceToSquared(zn))));
        if (t)
          for (let r = 0, a = t.length; r < a; r++) {
            let o = t[r],
              l = this.morphTargetsRelative;
            for (let c = 0, h = o.count; c < h; c++)
              (zn.fromBufferAttribute(o, c),
                l && (ys.fromBufferAttribute(e, c), zn.add(ys)),
                (s = Math.max(s, n.distanceToSquared(zn))));
          }
        ((this.boundingSphere.radius = Math.sqrt(s)),
          isNaN(this.boundingSphere.radius) &&
            Le(
              'BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
              this,
            ));
      }
    }
    computeTangents() {
      let e = this.index,
        t = this.attributes;
      if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
        Le(
          "BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
        );
        return;
      }
      let n = t.position,
        s = t.normal,
        r = t.uv,
        a = this.getAttribute("tangent");
      (a === void 0 || a.count !== n.count) &&
        ((a = new yt(new Float32Array(4 * n.count), 4)), this.setAttribute("tangent", a));
      let o = [],
        l = [],
        c = new Uint8Array(n.count);
      for (let N = 0; N < n.count; N++) ((o[N] = new P()), (l[N] = new P()));
      let h = new P(),
        d = new P(),
        u = new P(),
        p = new ce(),
        g = new ce(),
        x = new ce(),
        m = new P(),
        f = new P();
      function M(N, R, L) {
        ((c[N] = c[R] = c[L] = 1),
          h.fromBufferAttribute(n, N),
          d.fromBufferAttribute(n, R),
          u.fromBufferAttribute(n, L),
          p.fromBufferAttribute(r, N),
          g.fromBufferAttribute(r, R),
          x.fromBufferAttribute(r, L),
          d.sub(h),
          u.sub(h),
          g.sub(p),
          x.sub(p));
        let F = 1 / (g.x * x.y - x.x * g.y);
        isFinite(F) &&
          (m.copy(d).multiplyScalar(x.y).addScaledVector(u, -g.y).multiplyScalar(F),
          f.copy(u).multiplyScalar(g.x).addScaledVector(d, -x.x).multiplyScalar(F),
          o[N].add(m),
          o[R].add(m),
          o[L].add(m),
          l[N].add(f),
          l[R].add(f),
          l[L].add(f));
      }
      let w = this.groups;
      w.length === 0 && (w = [{ start: 0, count: e.count }]);
      for (let N = 0, R = w.length; N < R; ++N) {
        let L = w[N],
          F = L.start,
          D = L.count;
        for (let O = F, V = Math.min(e.count, F + D); O < V; O += 3)
          M(e.getX(O + 0), e.getX(O + 1), e.getX(O + 2));
      }
      let T = new P(),
        A = new P(),
        S = new P(),
        _ = new P();
      function b(N) {
        (S.fromBufferAttribute(s, N), _.copy(S));
        let R = o[N];
        (T.copy(R),
          T.sub(S.multiplyScalar(S.dot(R))).normalize(),
          T.lengthSq() === 0 &&
            (Math.abs(_.x) < 0.9 ? T.set(1, 0, 0) : T.set(0, 1, 0), T.crossVectors(_, T).normalize()),
          A.crossVectors(_, R));
        let F = A.dot(l[N]) < 0 ? -1 : 1;
        a.setXYZW(N, T.x, T.y, T.z, F);
      }
      for (let N = 0, R = n.count; N < R; ++N) c[N] && b(N);
      this._transformed = !0;
    }
    computeVertexNormals() {
      let e = this.index,
        t = this.getAttribute("position");
      if (t !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0 || n.count !== t.count)
          ((n = new yt(new Float32Array(t.count * 3), 3)), this.setAttribute("normal", n));
        else for (let u = 0, p = n.count; u < p; u++) n.setXYZ(u, 0, 0, 0);
        let s = new P(),
          r = new P(),
          a = new P(),
          o = new P(),
          l = new P(),
          c = new P(),
          h = new P(),
          d = new P();
        if (e)
          for (let u = 0, p = e.count; u < p; u += 3) {
            let g = e.getX(u + 0),
              x = e.getX(u + 1),
              m = e.getX(u + 2);
            (s.fromBufferAttribute(t, g),
              r.fromBufferAttribute(t, x),
              a.fromBufferAttribute(t, m),
              h.subVectors(a, r),
              d.subVectors(s, r),
              h.cross(d),
              o.fromBufferAttribute(n, g),
              l.fromBufferAttribute(n, x),
              c.fromBufferAttribute(n, m),
              o.add(h),
              l.add(h),
              c.add(h),
              n.setXYZ(g, o.x, o.y, o.z),
              n.setXYZ(x, l.x, l.y, l.z),
              n.setXYZ(m, c.x, c.y, c.z));
          }
        else
          for (let u = 0, p = t.count; u < p; u += 3)
            (s.fromBufferAttribute(t, u + 0),
              r.fromBufferAttribute(t, u + 1),
              a.fromBufferAttribute(t, u + 2),
              h.subVectors(a, r),
              d.subVectors(s, r),
              h.cross(d),
              n.setXYZ(u + 0, h.x, h.y, h.z),
              n.setXYZ(u + 1, h.x, h.y, h.z),
              n.setXYZ(u + 2, h.x, h.y, h.z));
        (this.normalizeNormals(), (n.needsUpdate = !0));
      }
    }
    normalizeNormals() {
      let e = this.attributes.normal;
      for (let t = 0, n = e.count; t < n; t++)
        (zn.fromBufferAttribute(e, t), zn.normalize(), e.setXYZ(t, zn.x, zn.y, zn.z));
    }
    toNonIndexed() {
      function e(o, l) {
        let c = o.array,
          h = o.itemSize,
          d = o.normalized,
          u = new c.constructor(l.length * h),
          p = 0,
          g = 0;
        for (let x = 0, m = l.length; x < m; x++) {
          o.isInterleavedBufferAttribute ? (p = l[x] * o.data.stride + o.offset) : (p = l[x] * h);
          for (let f = 0; f < h; f++) u[g++] = c[p++];
        }
        return new yt(u, h, d);
      }
      if (this.index === null)
        return (Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
      let t = new i(),
        n = this.index.array,
        s = this.attributes;
      for (let o in s) {
        let l = s[o],
          c = e(l, n);
        t.setAttribute(o, c);
      }
      let r = this.morphAttributes;
      for (let o in r) {
        let l = [],
          c = r[o];
        for (let h = 0, d = c.length; h < d; h++) {
          let u = c[h],
            p = e(u, n);
          l.push(p);
        }
        t.morphAttributes[o] = l;
      }
      t.morphTargetsRelative = this.morphTargetsRelative;
      let a = this.groups;
      for (let o = 0, l = a.length; o < l; o++) {
        let c = a[o];
        t.addGroup(c.start, c.count, c.materialIndex);
      }
      return t;
    }
    toJSON() {
      let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
      if (
        ((e.uuid = this.uuid),
        (e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type),
        (e.name = this.name),
        Object.keys(this.userData).length > 0 && (e.userData = this.userData),
        this.parameters !== void 0 && this._transformed !== !0)
      ) {
        let l = this.parameters;
        for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
        return e;
      }
      e.data = { attributes: {} };
      let t = this.index;
      t !== null &&
        (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
      let n = this.attributes;
      for (let l in n) {
        let c = n[l];
        e.data.attributes[l] = c.toJSON(e.data);
      }
      let s = {},
        r = !1;
      for (let l in this.morphAttributes) {
        let c = this.morphAttributes[l],
          h = [];
        for (let d = 0, u = c.length; d < u; d++) {
          let p = c[d];
          h.push(p.toJSON(e.data));
        }
        h.length > 0 && ((s[l] = h), (r = !0));
      }
      r && ((e.data.morphAttributes = s), (e.data.morphTargetsRelative = this.morphTargetsRelative));
      let a = this.groups;
      a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
      let o = this.boundingSphere;
      return (o !== null && (e.data.boundingSphere = o.toJSON()), e);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      ((this.index = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null));
      let t = {};
      this.name = e.name;
      let n = e.index;
      n !== null && this.setIndex(n.clone());
      let s = e.attributes;
      for (let c in s) {
        let h = s[c];
        this.setAttribute(c, h.clone(t));
      }
      let r = e.morphAttributes;
      for (let c in r) {
        let h = [],
          d = r[c];
        for (let u = 0, p = d.length; u < p; u++) h.push(d[u].clone(t));
        this.morphAttributes[c] = h;
      }
      this.morphTargetsRelative = e.morphTargetsRelative;
      let a = e.groups;
      for (let c = 0, h = a.length; c < h; c++) {
        let d = a[c];
        this.addGroup(d.start, d.count, d.materialIndex);
      }
      let o = e.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      let l = e.boundingSphere;
      return (
        l !== null && (this.boundingSphere = l.clone()),
        (this.drawRange.start = e.drawRange.start),
        (this.drawRange.count = e.drawRange.count),
        (this.userData = e.userData),
        (this._transformed = e._transformed),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  Ro = class {
    constructor(e, t) {
      ((this.isInterleavedBuffer = !0),
        (this.array = e),
        (this.stride = t),
        (this.count = e !== void 0 ? e.length / t : 0),
        (this.usage = mh),
        (this.updateRanges = []),
        (this.version = 0),
        (this.uuid = Ui()));
    }
    onUploadCallback() {}
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    setUsage(e) {
      return ((this.usage = e), this);
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(e) {
      return (
        (this.array = new e.array.constructor(e.array)),
        (this.count = e.count),
        (this.stride = e.stride),
        (this.usage = e.usage),
        this
      );
    }
    copyAt(e, t, n) {
      ((e *= this.stride), (n *= t.stride));
      for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[n + s];
      return this;
    }
    set(e, t = 0) {
      return (this.array.set(e, t), this);
    }
    clone(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {});
      let t = Cu(this.array);
      e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
      let n = new this.array.constructor(e.arrayBuffers[t]),
        s = new this.constructor(n, this.stride);
      return (s.setUsage(this.usage), s);
    }
    onUpload(e) {
      return ((this.onUploadCallback = e), this);
    }
    toJSON(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {});
      let t = Cu(this.array);
      e.arrayBuffers[t] === void 0 &&
        (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
      let n = { uuid: this.uuid, buffer: t, type: this.array.constructor.name, stride: this.stride };
      return ((n.usage = this.usage), n);
    }
  };
function Cu(i) {
  return (
    i.buffer._uuid === void 0 && (i.buffer._uuid = Ui()),
    i.byteOffset === 0 && i.byteLength === i.buffer.byteLength
      ? i.buffer._uuid
      : i.buffer._uuid + ":" + i.byteOffset + ":" + i.byteLength
  );
}
var Kt = new P(),
  Fr = class i {
    constructor(e, t, n, s = !1) {
      ((this.isInterleavedBufferAttribute = !0),
        (this.name = ""),
        (this.data = e),
        (this.itemSize = t),
        (this.offset = n),
        (this.normalized = s),
        (this._normalizationScale = e !== void 0 ? zl(e.array) : void 0));
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(e) {
      this.data.needsUpdate = e;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.data.count; t < n; t++)
        (Kt.fromBufferAttribute(this, t), Kt.applyMatrix4(e), this.setXYZ(t, Kt.x, Kt.y, Kt.z));
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++)
        (Kt.fromBufferAttribute(this, t), Kt.applyNormalMatrix(e), this.setXYZ(t, Kt.x, Kt.y, Kt.z));
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++)
        (Kt.fromBufferAttribute(this, t), Kt.transformDirection(e), this.setXYZ(t, Kt.x, Kt.y, Kt.z));
      return this;
    }
    getComponent(e, t) {
      let n = this.array[e * this.data.stride + this.offset + t];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    setComponent(e, t, n) {
      return (
        this.normalized && (n = this._normalize(n)),
        (this.data.array[e * this.data.stride + this.offset + t] = n),
        this
      );
    }
    setX(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset] = t),
        this
      );
    }
    setY(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset + 1] = t),
        this
      );
    }
    setZ(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset + 2] = t),
        this
      );
    }
    setW(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset + 3] = t),
        this
      );
    }
    getX(e) {
      let t = this.data.array[e * this.data.stride + this.offset];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    getY(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 1];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    getZ(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 2];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    getW(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 3];
      return (this.normalized && (t = this._denormalize(t)), t);
    }
    setXY(e, t, n) {
      return (
        (e = e * this.data.stride + this.offset),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n))),
        (this.data.array[e + 0] = t),
        (this.data.array[e + 1] = n),
        this
      );
    }
    setXYZ(e, t, n, s) {
      return (
        (e = e * this.data.stride + this.offset),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n)), (s = this._normalize(s))),
        (this.data.array[e + 0] = t),
        (this.data.array[e + 1] = n),
        (this.data.array[e + 2] = s),
        this
      );
    }
    setXYZW(e, t, n, s, r) {
      return (
        (e = e * this.data.stride + this.offset),
        this.normalized &&
          ((t = this._normalize(t)),
          (n = this._normalize(n)),
          (s = this._normalize(s)),
          (r = this._normalize(r))),
        (this.data.array[e + 0] = t),
        (this.data.array[e + 1] = n),
        (this.data.array[e + 2] = s),
        (this.data.array[e + 3] = r),
        this
      );
    }
    clone(e) {
      if (e === void 0) {
        Ir(
          "InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.",
        );
        let t = [];
        for (let n = 0; n < this.count; n++) {
          let s = n * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
        }
        return new yt(new this.array.constructor(t), this.itemSize, this.normalized);
      } else
        return (
          e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}),
          e.interleavedBuffers[this.data.uuid] === void 0 &&
            (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)),
          new i(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
        );
    }
    toJSON(e) {
      if (e === void 0) {
        Ir(
          "InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.",
        );
        let t = [];
        for (let n = 0; n < this.count; n++) {
          let s = n * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: t,
          normalized: this.normalized,
        };
      } else
        return (
          e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}),
          e.interleavedBuffers[this.data.uuid] === void 0 &&
            (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
          {
            isInterleavedBufferAttribute: !0,
            itemSize: this.itemSize,
            data: this.data.uuid,
            offset: this.offset,
            normalized: this.normalized,
          }
        );
    }
    _denormalize(e) {
      let t = this._normalizationScale;
      return t !== void 0 ? Math.max(e / t, -1) : xh(e, this.data.array);
    }
    _normalize(e) {
      let t = this._normalizationScale;
      return t !== void 0 ? Math.round(e * t) : vh(e, this.data.array);
    }
  },
  Nc = new P(),
  Dp = new P(),
  Np = new Oe(),
  In = class {
    constructor(e = new P(1, 0, 0), t = 0) {
      ((this.isPlane = !0), (this.normal = e), (this.constant = t));
    }
    set(e, t) {
      return (this.normal.copy(e), (this.constant = t), this);
    }
    setComponents(e, t, n, s) {
      return (this.normal.set(e, t, n), (this.constant = s), this);
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return (this.normal.copy(e), (this.constant = -t.dot(this.normal)), this);
    }
    setFromCoplanarPoints(e, t, n) {
      let s = Nc.subVectors(n, t).cross(Dp.subVectors(e, t)).normalize();
      return (this.setFromNormalAndCoplanarPoint(s, e), this);
    }
    copy(e) {
      return (this.normal.copy(e.normal), (this.constant = e.constant), this);
    }
    normalize() {
      let e = 1 / this.normal.length();
      return (this.normal.multiplyScalar(e), (this.constant *= e), this);
    }
    negate() {
      return ((this.constant *= -1), this.normal.negate(), this);
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
    }
    intersectLine(e, t, n = !0) {
      let s = e.delta(Nc),
        r = this.normal.dot(s);
      if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      let a = -(e.start.dot(this.normal) + this.constant) / r;
      return n === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(s, a);
    }
    intersectsLine(e) {
      let t = this.distanceToPoint(e.start),
        n = this.distanceToPoint(e.end);
      return (t < 0 && n > 0) || (n < 0 && t > 0);
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      let n = t || Np.getNormalMatrix(e),
        s = this.coplanarPoint(Nc).applyMatrix4(e),
        r = this.normal.applyMatrix3(n).normalize();
      return ((this.constant = -s.dot(r)), this);
    }
    translate(e) {
      return ((this.constant -= e.dot(this.normal)), this);
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { normal: this.normal.toArray(), constant: this.constant };
    }
    fromJSON(e) {
      return (this.normal.fromArray(e.normal), (this.constant = e.constant), this);
    }
  },
  Up = 0,
  Dn = class extends Wn {
    constructor() {
      (super(),
        (this.isMaterial = !0),
        Object.defineProperty(this, "id", { value: Up++ }),
        (this.uuid = Ui()),
        (this.name = ""),
        (this.type = "Material"),
        (this.blending = Js),
        (this.side = Li),
        (this.vertexColors = !1),
        (this.opacity = 1),
        (this.transparent = !1),
        (this.alphaHash = !1),
        (this.blendSrc = eh),
        (this.blendDst = th),
        (this.blendEquation = es),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.blendColor = new Ce(0, 0, 0)),
        (this.blendAlpha = 0),
        (this.depthFunc = Ps),
        (this.depthTest = !0),
        (this.depthWrite = !0),
        (this.stencilWriteMask = 255),
        (this.stencilFunc = Rd),
        (this.stencilRef = 0),
        (this.stencilFuncMask = 255),
        (this.stencilFail = po),
        (this.stencilZFail = po),
        (this.stencilZPass = po),
        (this.stencilWrite = !1),
        (this.clippingPlanes = null),
        (this.clipIntersection = !1),
        (this.clipShadows = !1),
        (this.shadowSide = null),
        (this.colorWrite = !0),
        (this.precision = null),
        (this.polygonOffset = !1),
        (this.polygonOffsetFactor = 0),
        (this.polygonOffsetUnits = 0),
        (this.dithering = !1),
        (this.alphaToCoverage = !1),
        (this.premultipliedAlpha = !1),
        (this.forceSinglePass = !1),
        (this.allowOverride = !0),
        (this.visible = !0),
        (this.toneMapped = !0),
        (this.userData = {}),
        (this.version = 0),
        (this._alphaTest = 0));
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(e) {
      (this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e));
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(e) {
      if (e !== void 0)
        for (let t in e) {
          let n = e[t];
          if (n === void 0) {
            Pe(`Material: parameter '${t}' has value of undefined.`);
            continue;
          }
          let s = this[t];
          if (s === void 0) {
            Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);
            continue;
          }
          s && s.isColor
            ? s.set(n)
            : (s && s.isVector2 && n && n.isVector2) ||
                (s && s.isEuler && n && n.isEuler) ||
                (s && s.isVector3 && n && n.isVector3)
              ? s.copy(n)
              : (this[t] = n);
        }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      t && (e = { textures: {}, images: {} });
      let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
      ((n.uuid = this.uuid),
        (n.type = this.type),
        (n.blending = this.blending),
        (n.side = this.side),
        (n.shadowSide = this.shadowSide),
        (n.vertexColors = this.vertexColors),
        (n.opacity = this.opacity),
        (n.transparent = this.transparent),
        (n.blendSrc = this.blendSrc),
        (n.blendDst = this.blendDst),
        (n.blendEquation = this.blendEquation),
        (n.blendSrcAlpha = this.blendSrcAlpha),
        (n.blendDstAlpha = this.blendDstAlpha),
        (n.blendEquationAlpha = this.blendEquationAlpha),
        (n.blendColor = this.blendColor.getHex()),
        (n.blendAlpha = this.blendAlpha),
        (n.depthFunc = this.depthFunc),
        (n.depthTest = this.depthTest),
        (n.depthWrite = this.depthWrite),
        (n.colorWrite = this.colorWrite),
        (n.clipIntersection = this.clipIntersection),
        (n.clipShadows = this.clipShadows),
        (n.stencilWriteMask = this.stencilWriteMask),
        (n.stencilFunc = this.stencilFunc),
        (n.stencilRef = this.stencilRef),
        (n.stencilFuncMask = this.stencilFuncMask),
        (n.stencilFail = this.stencilFail),
        (n.stencilZFail = this.stencilZFail),
        (n.stencilZPass = this.stencilZPass),
        (n.stencilWrite = this.stencilWrite),
        (n.polygonOffset = this.polygonOffset),
        (n.polygonOffsetFactor = this.polygonOffsetFactor),
        (n.polygonOffsetUnits = this.polygonOffsetUnits),
        (n.dithering = this.dithering),
        (n.alphaTest = this.alphaTest),
        (n.alphaHash = this.alphaHash),
        (n.alphaToCoverage = this.alphaToCoverage),
        (n.premultipliedAlpha = this.premultipliedAlpha),
        (n.forceSinglePass = this.forceSinglePass),
        (n.allowOverride = this.allowOverride),
        (n.visible = this.visible),
        (n.toneMapped = this.toneMapped),
        (n.name = this.name),
        this.color && this.color.isColor && (n.color = this.color.getHex()),
        this.roughness !== void 0 && (n.roughness = this.roughness),
        this.metalness !== void 0 && (n.metalness = this.metalness),
        this.sheen !== void 0 && (n.sheen = this.sheen),
        this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()),
        this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
        this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()),
        this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity),
        this.specular && this.specular.isColor && (n.specular = this.specular.getHex()),
        this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
        this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()),
        this.shininess !== void 0 && (n.shininess = this.shininess),
        this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
        this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
        this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness),
        this.diffuseRoughnessMap &&
          this.diffuseRoughnessMap.isTexture &&
          (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid),
        this.clearcoatMap &&
          this.clearcoatMap.isTexture &&
          (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
        this.clearcoatRoughnessMap &&
          this.clearcoatRoughnessMap.isTexture &&
          (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
        this.clearcoatNormalMap &&
          this.clearcoatNormalMap.isTexture &&
          ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid),
          (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
        this.sheenColorMap &&
          this.sheenColorMap.isTexture &&
          (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid),
        this.sheenRoughnessMap &&
          this.sheenRoughnessMap.isTexture &&
          (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
        this.dispersion !== void 0 && (n.dispersion = this.dispersion),
        this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity),
        this.iridescence !== void 0 && (n.iridescence = this.iridescence),
        this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
        this.iridescenceThicknessMinimum !== void 0 &&
          (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum),
        this.iridescenceThicknessMaximum !== void 0 &&
          (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum),
        this.iridescenceMap &&
          this.iridescenceMap.isTexture &&
          (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
        this.iridescenceThicknessMap &&
          this.iridescenceThicknessMap.isTexture &&
          (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
        this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
        this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
        this.anisotropyMap &&
          this.anisotropyMap.isTexture &&
          (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
        this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid),
        this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid),
        this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid),
        this.lightMap &&
          this.lightMap.isTexture &&
          ((n.lightMap = this.lightMap.toJSON(e).uuid), (n.lightMapIntensity = this.lightMapIntensity)),
        this.aoMap &&
          this.aoMap.isTexture &&
          ((n.aoMap = this.aoMap.toJSON(e).uuid), (n.aoMapIntensity = this.aoMapIntensity)),
        this.bumpMap &&
          this.bumpMap.isTexture &&
          ((n.bumpMap = this.bumpMap.toJSON(e).uuid), (n.bumpScale = this.bumpScale)),
        this.normalMap &&
          this.normalMap.isTexture &&
          ((n.normalMap = this.normalMap.toJSON(e).uuid),
          (n.normalMapType = this.normalMapType),
          (n.normalScale = this.normalScale.toArray())),
        this.displacementMap &&
          this.displacementMap.isTexture &&
          ((n.displacementMap = this.displacementMap.toJSON(e).uuid),
          (n.displacementScale = this.displacementScale),
          (n.displacementBias = this.displacementBias)),
        this.roughnessMap &&
          this.roughnessMap.isTexture &&
          (n.roughnessMap = this.roughnessMap.toJSON(e).uuid),
        this.metalnessMap &&
          this.metalnessMap.isTexture &&
          (n.metalnessMap = this.metalnessMap.toJSON(e).uuid),
        this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid),
        this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid),
        this.specularIntensityMap &&
          this.specularIntensityMap.isTexture &&
          (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
        this.specularColorMap &&
          this.specularColorMap.isTexture &&
          (n.specularColorMap = this.specularColorMap.toJSON(e).uuid),
        this.envMap &&
          this.envMap.isTexture &&
          ((n.envMap = this.envMap.toJSON(e).uuid), this.combine !== void 0 && (n.combine = this.combine)),
        this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
        this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity),
        this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
        this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio),
        this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid),
        this.transmission !== void 0 && (n.transmission = this.transmission),
        this.transmissionMap &&
          this.transmissionMap.isTexture &&
          (n.transmissionMap = this.transmissionMap.toJSON(e).uuid),
        this.thickness !== void 0 && (n.thickness = this.thickness),
        this.thicknessMap &&
          this.thicknessMap.isTexture &&
          (n.thicknessMap = this.thicknessMap.toJSON(e).uuid),
        this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance),
        this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
        this.size !== void 0 && (n.size = this.size),
        this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
        Array.isArray(this.clippingPlanes) &&
          this.clippingPlanes.length > 0 &&
          (n.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())),
        this.rotation !== void 0 && (n.rotation = this.rotation),
        this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking),
        this.linewidth !== void 0 && (n.linewidth = this.linewidth),
        this.linecap !== void 0 && (n.linecap = this.linecap),
        this.linejoin !== void 0 && (n.linejoin = this.linejoin),
        this.dashSize !== void 0 && (n.dashSize = this.dashSize),
        this.gapSize !== void 0 && (n.gapSize = this.gapSize),
        this.scale !== void 0 && (n.scale = this.scale),
        this.wireframe !== void 0 && (n.wireframe = this.wireframe),
        this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth),
        this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap),
        this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin),
        this.flatShading !== void 0 && (n.flatShading = this.flatShading),
        this.fog !== void 0 && (n.fog = this.fog),
        Object.keys(this.userData).length > 0 && (n.userData = this.userData));
      function s(r) {
        let a = [];
        for (let o in r) {
          let l = r[o];
          (delete l.metadata, a.push(l));
        }
        return a;
      }
      if (t) {
        let r = s(e.textures),
          a = s(e.images);
        (r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a));
      }
      return n;
    }
    fromJSON(e, t) {
      if (
        (e.uuid !== void 0 && (this.uuid = e.uuid),
        e.name !== void 0 && (this.name = e.name),
        e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color),
        e.roughness !== void 0 && (this.roughness = e.roughness),
        e.metalness !== void 0 && (this.metalness = e.metalness),
        e.sheen !== void 0 && (this.sheen = e.sheen),
        e.sheenColor !== void 0 && (this.sheenColor = new Ce().setHex(e.sheenColor)),
        e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness),
        e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive),
        e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular),
        e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity),
        e.specularColor !== void 0 &&
          this.specularColor !== void 0 &&
          this.specularColor.setHex(e.specularColor),
        e.shininess !== void 0 && (this.shininess = e.shininess),
        e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat),
        e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness),
        e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness),
        e.dispersion !== void 0 && (this.dispersion = e.dispersion),
        e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity),
        e.iridescence !== void 0 && (this.iridescence = e.iridescence),
        e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR),
        e.iridescenceThicknessMinimum !== void 0 &&
          (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum),
        e.iridescenceThicknessMaximum !== void 0 &&
          (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum),
        e.iridescenceThicknessRange !== void 0 &&
          ((this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0]),
          (this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1])),
        e.transmission !== void 0 && (this.transmission = e.transmission),
        e.thickness !== void 0 && (this.thickness = e.thickness),
        e.attenuationDistance !== void 0 &&
          (this.attenuationDistance = e.attenuationDistance === null ? 1 / 0 : e.attenuationDistance),
        e.attenuationColor !== void 0 &&
          this.attenuationColor !== void 0 &&
          this.attenuationColor.setHex(e.attenuationColor),
        e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy),
        e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation),
        e.fog !== void 0 && (this.fog = e.fog),
        e.flatShading !== void 0 && (this.flatShading = e.flatShading),
        e.blending !== void 0 && (this.blending = e.blending),
        e.combine !== void 0 && (this.combine = e.combine),
        e.side !== void 0 && (this.side = e.side),
        e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide),
        e.opacity !== void 0 && (this.opacity = e.opacity),
        e.transparent !== void 0 && (this.transparent = e.transparent),
        e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest),
        e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash),
        e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc),
        e.depthTest !== void 0 && (this.depthTest = e.depthTest),
        e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite),
        e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite),
        e.clippingPlanes !== void 0 &&
          (this.clippingPlanes = e.clippingPlanes.map((n) => new In().fromJSON(n))),
        e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection),
        e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows),
        e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking),
        e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc),
        e.blendDst !== void 0 && (this.blendDst = e.blendDst),
        e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation),
        e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha),
        e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha),
        e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha),
        e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor),
        e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha),
        e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask),
        e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc),
        e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef),
        e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask),
        e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail),
        e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail),
        e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass),
        e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite),
        e.wireframe !== void 0 && (this.wireframe = e.wireframe),
        e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth),
        e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap),
        e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin),
        e.rotation !== void 0 && (this.rotation = e.rotation),
        e.linewidth !== void 0 && (this.linewidth = e.linewidth),
        e.linecap !== void 0 && (this.linecap = e.linecap),
        e.linejoin !== void 0 && (this.linejoin = e.linejoin),
        e.dashSize !== void 0 && (this.dashSize = e.dashSize),
        e.gapSize !== void 0 && (this.gapSize = e.gapSize),
        e.scale !== void 0 && (this.scale = e.scale),
        e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset),
        e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor),
        e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits),
        e.dithering !== void 0 && (this.dithering = e.dithering),
        e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage),
        e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha),
        e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass),
        e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride),
        e.visible !== void 0 && (this.visible = e.visible),
        e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped),
        e.userData !== void 0 && (this.userData = e.userData),
        e.vertexColors !== void 0 &&
          (typeof e.vertexColors == "number"
            ? (this.vertexColors = e.vertexColors > 0)
            : (this.vertexColors = e.vertexColors)),
        e.size !== void 0 && (this.size = e.size),
        e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation),
        e.map !== void 0 && (this.map = t[e.map] || null),
        e.matcap !== void 0 && (this.matcap = t[e.matcap] || null),
        e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null),
        e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null),
        e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale),
        e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null),
        e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType),
        e.normalScale !== void 0)
      ) {
        let n = e.normalScale;
        (Array.isArray(n) === !1 && (n = [n, n]), (this.normalScale = new ce().fromArray(n)));
      }
      return (
        e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null),
        e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale),
        e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias),
        e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null),
        e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null),
        e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null),
        e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity),
        e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null),
        e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null),
        e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null),
        e.envMap !== void 0 && (this.envMap = t[e.envMap] || null),
        e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation),
        e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity),
        e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity),
        e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio),
        e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null),
        e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity),
        e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null),
        e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity),
        e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null),
        e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null),
        e.clearcoatRoughnessMap !== void 0 &&
          (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null),
        e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null),
        e.clearcoatNormalScale !== void 0 &&
          (this.clearcoatNormalScale = new ce().fromArray(e.clearcoatNormalScale)),
        e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null),
        e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null),
        e.iridescenceThicknessMap !== void 0 &&
          (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null),
        e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null),
        e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null),
        e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null),
        e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null),
        e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      ((this.name = e.name),
        (this.blending = e.blending),
        (this.side = e.side),
        (this.vertexColors = e.vertexColors),
        (this.opacity = e.opacity),
        (this.transparent = e.transparent),
        (this.blendSrc = e.blendSrc),
        (this.blendDst = e.blendDst),
        (this.blendEquation = e.blendEquation),
        (this.blendSrcAlpha = e.blendSrcAlpha),
        (this.blendDstAlpha = e.blendDstAlpha),
        (this.blendEquationAlpha = e.blendEquationAlpha),
        this.blendColor.copy(e.blendColor),
        (this.blendAlpha = e.blendAlpha),
        (this.depthFunc = e.depthFunc),
        (this.depthTest = e.depthTest),
        (this.depthWrite = e.depthWrite),
        (this.stencilWriteMask = e.stencilWriteMask),
        (this.stencilFunc = e.stencilFunc),
        (this.stencilRef = e.stencilRef),
        (this.stencilFuncMask = e.stencilFuncMask),
        (this.stencilFail = e.stencilFail),
        (this.stencilZFail = e.stencilZFail),
        (this.stencilZPass = e.stencilZPass),
        (this.stencilWrite = e.stencilWrite));
      let t = e.clippingPlanes,
        n = null;
      if (t !== null) {
        let s = t.length;
        n = new Array(s);
        for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
      }
      return (
        (this.clippingPlanes = n),
        (this.clipIntersection = e.clipIntersection),
        (this.clipShadows = e.clipShadows),
        (this.shadowSide = e.shadowSide),
        (this.colorWrite = e.colorWrite),
        (this.precision = e.precision),
        (this.polygonOffset = e.polygonOffset),
        (this.polygonOffsetFactor = e.polygonOffsetFactor),
        (this.polygonOffsetUnits = e.polygonOffsetUnits),
        (this.dithering = e.dithering),
        (this.alphaTest = e.alphaTest),
        (this.alphaHash = e.alphaHash),
        (this.alphaToCoverage = e.alphaToCoverage),
        (this.premultipliedAlpha = e.premultipliedAlpha),
        (this.forceSinglePass = e.forceSinglePass),
        (this.allowOverride = e.allowOverride),
        (this.visible = e.visible),
        (this.toneMapped = e.toneMapped),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
  },
  Ti = class extends Dn {
    constructor(e) {
      (super(),
        (this.isSpriteMaterial = !0),
        (this.type = "SpriteMaterial"),
        (this.color = new Ce(16777215)),
        (this.map = null),
        (this.alphaMap = null),
        (this.rotation = 0),
        (this.sizeAttenuation = !0),
        (this.transparent = !0),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.rotation = e.rotation),
        (this.sizeAttenuation = e.sizeAttenuation),
        (this.fog = e.fog),
        this
      );
    }
  },
  Ms,
  yr = new P(),
  Ss = new P(),
  bs = new P(),
  Ts = new ce(),
  Mr = new ce(),
  zd = new et(),
  Ha = new P(),
  Sr = new P(),
  Va = new P(),
  Pu = new ce(),
  Uc = new ce(),
  Iu = new ce(),
  Ji = class extends Ot {
    constructor(e = new Ti()) {
      if ((super(), (this.isSprite = !0), (this.type = "Sprite"), Ms === void 0)) {
        Ms = new at();
        let t = new Float32Array([
            -0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1,
          ]),
          n = new Ro(t, 5);
        (Ms.setIndex([0, 1, 2, 0, 2, 3]),
          Ms.setAttribute("position", new Fr(n, 3, 0, !1)),
          Ms.setAttribute("uv", new Fr(n, 2, 3, !1)));
      }
      ((this.geometry = Ms), (this.material = e), (this.center = new ce(0.5, 0.5)), (this.count = 1));
    }
    intersectsFrustum(e) {
      return e.intersectsSprite(this);
    }
    raycast(e, t) {
      (e.camera === null &&
        Le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),
        Ss.setFromMatrixScale(this.matrixWorld),
        zd.copy(e.camera.matrixWorld),
        this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld),
        bs.setFromMatrixPosition(this.modelViewMatrix),
        e.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Ss.multiplyScalar(-bs.z));
      let n = this.material.rotation,
        s,
        r;
      n !== 0 && ((r = Math.cos(n)), (s = Math.sin(n)));
      let a = this.center;
      (Wa(Ha.set(-0.5, -0.5, 0), bs, a, Ss, s, r),
        Wa(Sr.set(0.5, -0.5, 0), bs, a, Ss, s, r),
        Wa(Va.set(0.5, 0.5, 0), bs, a, Ss, s, r),
        Pu.set(0, 0),
        Uc.set(1, 0),
        Iu.set(1, 1));
      let o = e.ray.intersectTriangle(Ha, Sr, Va, !1, yr);
      if (
        o === null &&
        (Wa(Sr.set(-0.5, 0.5, 0), bs, a, Ss, s, r),
        Uc.set(0, 1),
        (o = e.ray.intersectTriangle(Ha, Va, Sr, !1, yr)),
        o === null)
      )
        return;
      let l = e.ray.origin.distanceTo(yr);
      l < e.near ||
        l > e.far ||
        t.push({
          distance: l,
          point: yr.clone(),
          uv: zs.getInterpolation(yr, Ha, Sr, Va, Pu, Uc, Iu, new ce()),
          face: null,
          object: this,
        });
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.center !== void 0 && this.center.copy(e.center),
        (this.material = e.material),
        (this.count = e.count),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.center = this.center.toArray()), (t.object.count = this.count), t);
    }
  };
function Wa(i, e, t, n, s, r) {
  (Ts.subVectors(i, t).addScalar(0.5).multiply(n),
    s !== void 0 ? ((Mr.x = r * Ts.x - s * Ts.y), (Mr.y = s * Ts.x + r * Ts.y)) : Mr.copy(Ts),
    i.copy(e),
    (i.x += Mr.x),
    (i.y += Mr.y),
    i.applyMatrix4(zd));
}
var si = new P(),
  Fc = new P(),
  Xa = new P(),
  qa = new P(),
  ks = class {
    constructor(e = new P(), t = new P(0, 0, -1)) {
      ((this.origin = e), (this.direction = t));
    }
    set(e, t) {
      return (this.origin.copy(e), this.direction.copy(t), this);
    }
    copy(e) {
      return (this.origin.copy(e.origin), this.direction.copy(e.direction), this);
    }
    at(e, t) {
      return t.copy(this.origin).addScaledVector(this.direction, e);
    }
    lookAt(e) {
      return (this.direction.copy(e).sub(this.origin).normalize(), this);
    }
    recast(e) {
      return (this.origin.copy(this.at(e, si)), this);
    }
    closestPointToPoint(e, t) {
      t.subVectors(e, this.origin);
      let n = t.dot(this.direction);
      return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(e) {
      return Math.sqrt(this.distanceSqToPoint(e));
    }
    distanceSqToPoint(e) {
      let t = si.subVectors(e, this.origin).dot(this.direction);
      return t < 0
        ? this.origin.distanceToSquared(e)
        : (si.copy(this.origin).addScaledVector(this.direction, t), si.distanceToSquared(e));
    }
    distanceSqToSegment(e, t, n, s) {
      (Fc.copy(e).add(t).multiplyScalar(0.5), Xa.copy(t).sub(e).normalize(), qa.copy(this.origin).sub(Fc));
      let r = e.distanceTo(t) * 0.5,
        a = -this.direction.dot(Xa),
        o = qa.dot(this.direction),
        l = -qa.dot(Xa),
        c = qa.lengthSq(),
        h = Math.abs(1 - a * a),
        d,
        u,
        p,
        g;
      if (h > 0)
        if (((d = a * l - o), (u = a * o - l), (g = r * h), d >= 0))
          if (u >= -g)
            if (u <= g) {
              let x = 1 / h;
              ((d *= x), (u *= x), (p = d * (d + a * u + 2 * o) + u * (a * d + u + 2 * l) + c));
            } else ((u = r), (d = Math.max(0, -(a * u + o))), (p = -d * d + u * (u + 2 * l) + c));
          else ((u = -r), (d = Math.max(0, -(a * u + o))), (p = -d * d + u * (u + 2 * l) + c));
        else
          u <= -g
            ? ((d = Math.max(0, -(-a * r + o))),
              (u = d > 0 ? -r : Math.min(Math.max(-r, -l), r)),
              (p = -d * d + u * (u + 2 * l) + c))
            : u <= g
              ? ((d = 0), (u = Math.min(Math.max(-r, -l), r)), (p = u * (u + 2 * l) + c))
              : ((d = Math.max(0, -(a * r + o))),
                (u = d > 0 ? r : Math.min(Math.max(-r, -l), r)),
                (p = -d * d + u * (u + 2 * l) + c));
      else ((u = a > 0 ? -r : r), (d = Math.max(0, -(a * u + o))), (p = -d * d + u * (u + 2 * l) + c));
      return (
        n && n.copy(this.origin).addScaledVector(this.direction, d),
        s && s.copy(Fc).addScaledVector(Xa, u),
        p
      );
    }
    intersectSphere(e, t) {
      if (e.radius < 0) return null;
      si.subVectors(e.center, this.origin);
      let n = si.dot(this.direction),
        s = si.dot(si) - n * n,
        r = e.radius * e.radius;
      if (s > r) return null;
      let a = Math.sqrt(r - s),
        o = n - a,
        l = n + a;
      return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
    }
    intersectsSphere(e) {
      return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
    }
    distanceToPlane(e) {
      let t = e.normal.dot(this.direction);
      if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(e.normal) + e.constant) / t;
      return n >= 0 ? n : null;
    }
    intersectPlane(e, t) {
      let n = this.distanceToPlane(e);
      return n === null ? null : this.at(n, t);
    }
    intersectsPlane(e) {
      let t = e.distanceToPoint(this.origin);
      return t === 0 || e.normal.dot(this.direction) * t < 0;
    }
    intersectBox(e, t) {
      let n,
        s,
        r,
        a,
        o,
        l,
        c = 1 / this.direction.x,
        h = 1 / this.direction.y,
        d = 1 / this.direction.z,
        u = this.origin;
      return (
        c >= 0
          ? ((n = (e.min.x - u.x) * c), (s = (e.max.x - u.x) * c))
          : ((n = (e.max.x - u.x) * c), (s = (e.min.x - u.x) * c)),
        h >= 0
          ? ((r = (e.min.y - u.y) * h), (a = (e.max.y - u.y) * h))
          : ((r = (e.max.y - u.y) * h), (a = (e.min.y - u.y) * h)),
        n > a ||
        r > s ||
        ((r > n || isNaN(n)) && (n = r),
        (a < s || isNaN(s)) && (s = a),
        d >= 0
          ? ((o = (e.min.z - u.z) * d), (l = (e.max.z - u.z) * d))
          : ((o = (e.max.z - u.z) * d), (l = (e.min.z - u.z) * d)),
        n > l || o > s) ||
        ((o > n || n !== n) && (n = o), (l < s || s !== s) && (s = l), s < 0)
          ? null
          : this.at(n >= 0 ? n : s, t)
      );
    }
    intersectsBox(e) {
      return this.intersectBox(e, si) !== null;
    }
    intersectTriangle(e, t, n, s, r) {
      let a = this.origin,
        o = this.direction,
        l = o.x,
        c = o.y,
        h = o.z,
        d = e.x - a.x,
        u = e.y - a.y,
        p = e.z - a.z,
        g = t.x - a.x,
        x = t.y - a.y,
        m = t.z - a.z,
        f = n.x - a.x,
        M = n.y - a.y,
        w = n.z - a.z,
        T = Math.abs(l),
        A = Math.abs(c),
        S = Math.abs(h),
        _,
        b,
        N,
        R,
        L,
        F,
        D,
        O,
        V,
        J,
        H,
        K;
      if (
        (T >= A && T >= S
          ? ((N = l),
            (F = d),
            (V = g),
            (K = f),
            l >= 0
              ? ((_ = c), (b = h), (R = u), (L = p), (D = x), (O = m), (J = M), (H = w))
              : ((_ = h), (b = c), (R = p), (L = u), (D = m), (O = x), (J = w), (H = M)))
          : A >= S
            ? ((N = c),
              (F = u),
              (V = x),
              (K = M),
              c >= 0
                ? ((_ = h), (b = l), (R = p), (L = d), (D = m), (O = g), (J = w), (H = f))
                : ((_ = l), (b = h), (R = d), (L = p), (D = g), (O = m), (J = f), (H = w)))
            : ((N = h),
              (F = p),
              (V = m),
              (K = w),
              h >= 0
                ? ((_ = l), (b = c), (R = d), (L = u), (D = g), (O = x), (J = f), (H = M))
                : ((_ = c), (b = l), (R = u), (L = d), (D = x), (O = g), (J = M), (H = f))),
        N === 0)
      )
        return null;
      let W = _ / N,
        Q = b / N,
        xe = 1 / N,
        ye = R - W * F,
        qe = L - Q * F,
        Z = D - W * V,
        pe = O - Q * V,
        Se = J - W * K,
        Ie = H - Q * K,
        me = Se * pe - Ie * Z,
        ze = ye * Ie - qe * Se,
        St = Z * qe - pe * ye;
      if (s) {
        if (me < 0 || ze < 0 || St < 0) return null;
      } else if ((me < 0 || ze < 0 || St < 0) && (me > 0 || ze > 0 || St > 0)) return null;
      let De = me + ze + St;
      if (De === 0) return null;
      let tt = xe * (me * F + ze * V + St * K);
      return (De > 0 ? tt < 0 : tt > 0) ? null : this.at(tt / De, r);
    }
    applyMatrix4(e) {
      return (this.origin.applyMatrix4(e), this.direction.transformDirection(e), this);
    }
    equals(e) {
      return e.origin.equals(this.origin) && e.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  ln = class extends Dn {
    constructor(e) {
      (super(),
        (this.isMeshBasicMaterial = !0),
        (this.type = "MeshBasicMaterial"),
        (this.color = new Ce(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Ln()),
        (this.combine = nh),
        (this.reflectivity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        (this.specularMap = e.specularMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.combine = e.combine),
        (this.reflectivity = e.reflectivity),
        (this.refractionRatio = e.refractionRatio),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.fog = e.fog),
        this
      );
    }
  },
  Lu = new et(),
  Yi = new ks(),
  Ya = new bi(),
  Du = new P(),
  Za = new P(),
  Ja = new P(),
  $a = new P(),
  Nu = new P(),
  Uu = new P(),
  Fu = new P(),
  Ka = new ce(),
  Qa = new ce(),
  ja = new ce(),
  Oc = new rt(),
  eo = new rt(),
  Ou = new P(),
  to = new P(),
  $e = class extends Ot {
    constructor(e = new at(), t = new ln()) {
      (super(),
        (this.isMesh = !0),
        (this.type = "Mesh"),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        (this.count = 1),
        this.updateMorphTargets());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.morphTargetInfluences !== void 0
          ? (this.morphTargetInfluences = e.morphTargetInfluences.slice())
          : (this.morphTargetInfluences = void 0),
        e.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        (this.count = e.count),
        this
      );
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes,
        n = Object.keys(t);
      if (n.length > 0) {
        let s = t[n[0]];
        if (s !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[o] = r));
          }
        }
      }
    }
    getVertexPosition(e, t) {
      return this.getVertexAttribute("position", e, t);
    }
    getVertexAttribute(e, t, n) {
      let s = this.geometry,
        r = s.attributes[e],
        a = s.morphAttributes[e],
        o = s.morphTargetsRelative;
      n.fromBufferAttribute(r, t);
      let l = this.morphTargetInfluences;
      if (a && l) {
        eo.setScalar(0);
        for (let c = 0, h = a.length; c < h; c++) {
          let d = l[c];
          d !== 0 &&
            (Oc.fromBufferAttribute(a[c], t),
            o ? eo.addScaledVector(Oc, d) : eo.addScaledVector(Oc.sub(n), d));
        }
        n.add(eo);
      }
      return n;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry,
        s = this.material,
        r = this.matrixWorld;
      s !== void 0 &&
        (n.boundingSphere === null && n.computeBoundingSphere(),
        Ya.copy(n.boundingSphere),
        Ya.applyMatrix4(r),
        Yi.copy(e.ray).recast(e.near),
        !(
          Ya.containsPoint(Yi.origin) === !1 &&
          (Yi.intersectSphere(Ya, Du) === null || Yi.origin.distanceToSquared(Du) > (e.far - e.near) ** 2)
        ) &&
          (Lu.copy(r).invert(),
          Yi.copy(e.ray).applyMatrix4(Lu),
          !(n.boundingBox !== null && Yi.intersectsBox(n.boundingBox) === !1) &&
            this._computeIntersections(e, t, Yi)));
    }
    _computeIntersections(e, t, n) {
      let s,
        r = this.geometry,
        a = this.material,
        o = r.index,
        l = r.attributes.position,
        c = r.attributes.uv,
        h = r.attributes.uv1,
        d = r.attributes.normal,
        u = r.groups,
        p = r.drawRange;
      if (o !== null)
        if (Array.isArray(a))
          for (let g = 0, x = u.length; g < x; g++) {
            let m = u[g],
              f = a[m.materialIndex],
              M = Math.max(m.start, p.start),
              w = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
            for (let T = M, A = w; T < A; T += 3) {
              let S = o.getX(T),
                _ = o.getX(T + 1),
                b = o.getX(T + 2);
              ((s = no(this, f, e, n, c, h, d, S, _, b)),
                s &&
                  ((s.faceIndex = Math.floor(T / 3)), (s.face.materialIndex = m.materialIndex), t.push(s)));
            }
          }
        else {
          let g = Math.max(0, p.start),
            x = Math.min(o.count, p.start + p.count);
          for (let m = g, f = x; m < f; m += 3) {
            let M = o.getX(m),
              w = o.getX(m + 1),
              T = o.getX(m + 2);
            ((s = no(this, a, e, n, c, h, d, M, w, T)), s && ((s.faceIndex = Math.floor(m / 3)), t.push(s)));
          }
        }
      else if (l !== void 0)
        if (Array.isArray(a))
          for (let g = 0, x = u.length; g < x; g++) {
            let m = u[g],
              f = a[m.materialIndex],
              M = Math.max(m.start, p.start),
              w = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
            for (let T = M, A = w; T < A; T += 3) {
              let S = T,
                _ = T + 1,
                b = T + 2;
              ((s = no(this, f, e, n, c, h, d, S, _, b)),
                s &&
                  ((s.faceIndex = Math.floor(T / 3)), (s.face.materialIndex = m.materialIndex), t.push(s)));
            }
          }
        else {
          let g = Math.max(0, p.start),
            x = Math.min(l.count, p.start + p.count);
          for (let m = g, f = x; m < f; m += 3) {
            let M = m,
              w = m + 1,
              T = m + 2;
            ((s = no(this, a, e, n, c, h, d, M, w, T)), s && ((s.faceIndex = Math.floor(m / 3)), t.push(s)));
          }
        }
    }
  };
function Fp(i, e, t, n, s, r, a, o) {
  let l;
  if (
    (e.side === Et
      ? (l = n.intersectTriangle(a, r, s, !0, o))
      : (l = n.intersectTriangle(s, r, a, e.side === Li, o)),
    l === null)
  )
    return null;
  (to.copy(o), to.applyMatrix4(i.matrixWorld));
  let c = t.ray.origin.distanceTo(to);
  return c < t.near || c > t.far ? null : { distance: c, point: to.clone(), object: i };
}
function no(i, e, t, n, s, r, a, o, l, c) {
  (i.getVertexAttribute("position", o, Za),
    i.getVertexAttribute("position", l, Ja),
    i.getVertexAttribute("position", c, $a));
  let h = Fp(i, e, t, n, Za, Ja, $a, Ou);
  if (h) {
    let d = new P();
    (zs.getBarycoord(Ou, Za, Ja, $a, d),
      s &&
        (i.getVertexAttribute("uv", o, Ka),
        i.getVertexAttribute("uv", l, Qa),
        i.getVertexAttribute("uv", c, ja),
        (h.uv = new ce().addScaledVector(Ka, d.x).addScaledVector(Qa, d.y).addScaledVector(ja, d.z))),
      r &&
        (i.getVertexAttribute("uv1", o, Ka),
        i.getVertexAttribute("uv1", l, Qa),
        i.getVertexAttribute("uv1", c, ja),
        (h.uv1 = new ce().addScaledVector(Ka, d.x).addScaledVector(Qa, d.y).addScaledVector(ja, d.z))),
      a &&
        (i.getVertexAttribute("normal", o, Nu),
        i.getVertexAttribute("normal", l, Uu),
        i.getVertexAttribute("normal", c, Fu),
        (h.normal = new P().addScaledVector(Nu, d.x).addScaledVector(Uu, d.y).addScaledVector(Fu, d.z)),
        h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)));
    let u = { a: o, b: l, c, normal: new P(), materialIndex: 0 };
    (zs.getNormal(Za, Ja, $a, u.normal), (h.face = u), (h.barycoord = d));
  }
  return h;
}
var Co = class extends Wt {
  constructor(e = null, t = 1, n = 1, s, r, a, o, l, c = mt, h = mt, d, u) {
    (super(null, a, o, l, c, h, s, r, d, u),
      (this.isDataTexture = !0),
      (this.image = { data: e, width: t, height: n }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
};
var Zi = new bi(),
  Op = new ce(0.5, 0.5),
  io = new P(),
  Ei = class {
    constructor(e = new In(), t = new In(), n = new In(), s = new In(), r = new In(), a = new In()) {
      this.planes = [e, t, n, s, r, a];
    }
    set(e, t, n, s, r, a) {
      let o = this.planes;
      return (o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this);
    }
    copy(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
      return this;
    }
    setFromProjectionMatrix(e, t = xn, n = !1) {
      let s = this.planes,
        r = e.elements,
        a = r[0],
        o = r[1],
        l = r[2],
        c = r[3],
        h = r[4],
        d = r[5],
        u = r[6],
        p = r[7],
        g = r[8],
        x = r[9],
        m = r[10],
        f = r[11],
        M = r[12],
        w = r[13],
        T = r[14],
        A = r[15];
      if (
        (s[0].setComponents(c - a, p - h, f - g, A - M).normalize(),
        s[1].setComponents(c + a, p + h, f + g, A + M).normalize(),
        s[2].setComponents(c + o, p + d, f + x, A + w).normalize(),
        s[3].setComponents(c - o, p - d, f - x, A - w).normalize(),
        n)
      )
        (s[4].setComponents(l, u, m, T).normalize(),
          s[5].setComponents(c - l, p - u, f - m, A - T).normalize());
      else if ((s[4].setComponents(c - l, p - u, f - m, A - T).normalize(), t === xn))
        s[5].setComponents(c + l, p + u, f + m, A + T).normalize();
      else if (t === Ls) s[5].setComponents(l, u, m, T).normalize();
      else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
      return this;
    }
    intersectsObject(e) {
      if (e.boundingSphere !== void 0)
        (e.boundingSphere === null && e.computeBoundingSphere(),
          Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld));
      else {
        let t = e.geometry;
        (t.boundingSphere === null && t.computeBoundingSphere(),
          Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld));
      }
      return this.intersectsSphere(Zi);
    }
    intersectsSprite(e) {
      Zi.center.set(0, 0, 0);
      let t = Op.distanceTo(e.center);
      return (
        (Zi.radius = 0.7071067811865476 + t),
        Zi.applyMatrix4(e.matrixWorld),
        this.intersectsSphere(Zi)
      );
    }
    intersectsSphere(e) {
      let t = this.planes,
        n = e.center,
        s = -e.radius;
      for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return !1;
      return !0;
    }
    intersectsBox(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) {
        let s = t[n];
        if (
          ((io.x = s.normal.x > 0 ? e.max.x : e.min.x),
          (io.y = s.normal.y > 0 ? e.max.y : e.min.y),
          (io.z = s.normal.z > 0 ? e.max.z : e.min.z),
          s.distanceToPoint(io) < 0)
        )
          return !1;
      }
      return !0;
    }
    containsPoint(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
      return !0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Bu = new et(),
  Po = class i {
    constructor() {
      ((this.coordinateSystem = xn), (this._frustums = []), (this._count = 0));
    }
    setFromArrayCamera(e) {
      let t = e.cameras,
        n = this._frustums;
      for (let s = 0; s < t.length; s++) {
        let r = t[s];
        (Bu.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse),
          n[s] === void 0 && (n[s] = new Ei()),
          n[s].setFromProjectionMatrix(Bu, r.coordinateSystem, r.reversedDepth));
      }
      return ((this._count = t.length), this);
    }
    getFrustum(e) {
      return this._frustums[e];
    }
    intersectsObject(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsObject(e)) return !0;
      return !1;
    }
    intersectsSprite(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsSprite(e)) return !0;
      return !1;
    }
    intersectsSphere(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsSphere(e)) return !0;
      return !1;
    }
    intersectsBox(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].intersectsBox(e)) return !0;
      return !1;
    }
    containsPoint(e) {
      let t = this._frustums;
      for (let n = 0; n < this._count; n++) if (t[n].containsPoint(e)) return !0;
      return !1;
    }
    copy(e) {
      this.coordinateSystem = e.coordinateSystem;
      let t = this._frustums,
        n = e._frustums;
      for (let s = 0; s < e._count; s++) (t[s] === void 0 && (t[s] = new Ei()), t[s].copy(n[s]));
      return ((this._count = e._count), this);
    }
    clone() {
      return new i().copy(this);
    }
  };
var Gs = class extends Dn {
    constructor(e) {
      (super(),
        (this.isLineBasicMaterial = !0),
        (this.type = "LineBasicMaterial"),
        (this.color = new Ce(16777215)),
        (this.map = null),
        (this.linewidth = 1),
        (this.linecap = "round"),
        (this.linejoin = "round"),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.linewidth = e.linewidth),
        (this.linecap = e.linecap),
        (this.linejoin = e.linejoin),
        (this.fog = e.fog),
        this
      );
    }
  },
  Io = new P(),
  Lo = new P(),
  zu = new et(),
  br = new ks(),
  so = new bi(),
  Bc = new P(),
  ku = new P(),
  Do = class extends Ot {
    constructor(e = new at(), t = new Gs()) {
      (super(),
        (this.isLine = !0),
        (this.type = "Line"),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        this.updateMorphTargets());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.morphTargetInfluences !== void 0
          ? (this.morphTargetInfluences = e.morphTargetInfluences.slice())
          : (this.morphTargetInfluences = void 0),
        e.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        this
      );
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.index === null) {
        let t = e.attributes.position,
          n = [0];
        for (let s = 1, r = t.count; s < r; s++)
          (Io.fromBufferAttribute(t, s - 1),
            Lo.fromBufferAttribute(t, s),
            (n[s] = n[s - 1]),
            (n[s] += Io.distanceTo(Lo)));
        e.setAttribute("lineDistance", new Je(n, 1));
      } else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry,
        s = this.matrixWorld,
        r = e.params.Line.threshold,
        a = n.drawRange;
      if (
        (n.boundingSphere === null && n.computeBoundingSphere(),
        so.copy(n.boundingSphere),
        so.applyMatrix4(s),
        (so.radius += r),
        e.ray.intersectsSphere(so) === !1)
      )
        return;
      (zu.copy(s).invert(), br.copy(e.ray).applyMatrix4(zu));
      let o = r / s.getMaxScaleOnAxis(),
        l = o * o,
        c = this.isLineSegments ? 2 : 1,
        h = n.index,
        u = n.attributes.position;
      if (h !== null) {
        let p = Math.max(0, a.start),
          g = Math.min(h.count, a.start + a.count);
        for (let x = p, m = g - 1; x < m; x += c) {
          let f = h.getX(x),
            M = h.getX(x + 1),
            w = ro(this, e, br, l, f, M, x);
          w && t.push(w);
        }
        if (this.isLineLoop) {
          let x = h.getX(g - 1),
            m = h.getX(p),
            f = ro(this, e, br, l, x, m, g - 1);
          f && t.push(f);
        }
      } else {
        let p = Math.max(0, a.start),
          g = Math.min(u.count, a.start + a.count);
        for (let x = p, m = g - 1; x < m; x += c) {
          let f = ro(this, e, br, l, x, x + 1, x);
          f && t.push(f);
        }
        if (this.isLineLoop) {
          let x = ro(this, e, br, l, g - 1, p, g - 1);
          x && t.push(x);
        }
      }
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes,
        n = Object.keys(t);
      if (n.length > 0) {
        let s = t[n[0]];
        if (s !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[o] = r));
          }
        }
      }
    }
  };
function ro(i, e, t, n, s, r, a) {
  let o = i.geometry.attributes.position;
  if ((Io.fromBufferAttribute(o, s), Lo.fromBufferAttribute(o, r), t.distanceSqToSegment(Io, Lo, Bc, ku) > n))
    return;
  Bc.applyMatrix4(i.matrixWorld);
  let c = e.ray.origin.distanceTo(Bc);
  if (!(c < e.near || c > e.far))
    return {
      distance: c,
      point: ku.clone().applyMatrix4(i.matrixWorld),
      index: a,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i,
    };
}
var Gu = new P(),
  Hu = new P(),
  Or = class extends Do {
    constructor(e, t) {
      (super(e, t), (this.isLineSegments = !0), (this.type = "LineSegments"));
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.index === null) {
        let t = e.attributes.position,
          n = [];
        for (let s = 0, r = t.count; s < r; s += 2)
          (Gu.fromBufferAttribute(t, s),
            Hu.fromBufferAttribute(t, s + 1),
            (n[s] = s === 0 ? 0 : n[s - 1]),
            (n[s + 1] = n[s] + Gu.distanceTo(Hu)));
        e.setAttribute("lineDistance", new Je(n, 1));
      } else
        Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
  };
var wi = class extends Dn {
    constructor(e) {
      (super(),
        (this.isPointsMaterial = !0),
        (this.type = "PointsMaterial"),
        (this.color = new Ce(16777215)),
        (this.map = null),
        (this.alphaMap = null),
        (this.size = 1),
        (this.sizeAttenuation = !0),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.size = e.size),
        (this.sizeAttenuation = e.sizeAttenuation),
        (this.fog = e.fog),
        this
      );
    }
  },
  Vu = new et(),
  Yc = new ks(),
  ao = new bi(),
  oo = new P(),
  Ai = class extends Ot {
    constructor(e = new at(), t = new wi()) {
      (super(),
        (this.isPoints = !0),
        (this.type = "Points"),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        this.updateMorphTargets());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.morphTargetInfluences !== void 0
          ? (this.morphTargetInfluences = e.morphTargetInfluences.slice())
          : (this.morphTargetInfluences = void 0),
        e.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        this
      );
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry,
        s = this.matrixWorld,
        r = e.params.Points.threshold,
        a = n.drawRange;
      if (
        (n.boundingSphere === null && n.computeBoundingSphere(),
        ao.copy(n.boundingSphere),
        ao.applyMatrix4(s),
        (ao.radius += r),
        e.ray.intersectsSphere(ao) === !1)
      )
        return;
      (Vu.copy(s).invert(), Yc.copy(e.ray).applyMatrix4(Vu));
      let o = r / s.getMaxScaleOnAxis(),
        l = o * o,
        c = n.index,
        d = n.attributes.position;
      if (c !== null) {
        let u = Math.max(0, a.start),
          p = Math.min(c.count, a.start + a.count);
        for (let g = u, x = p; g < x; g++) {
          let m = c.getX(g);
          (oo.fromBufferAttribute(d, m), Wu(oo, m, l, s, e, t, this));
        }
      } else {
        let u = Math.max(0, a.start),
          p = Math.min(d.count, a.start + a.count);
        for (let g = u, x = p; g < x; g++) (oo.fromBufferAttribute(d, g), Wu(oo, g, l, s, e, t, this));
      }
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes,
        n = Object.keys(t);
      if (n.length > 0) {
        let s = t[n[0]];
        if (s !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[o] = r));
          }
        }
      }
    }
  };
function Wu(i, e, t, n, s, r, a) {
  let o = Yc.distanceSqToPoint(i);
  if (o < t) {
    let l = new P();
    (Yc.closestPointToPoint(i, l), l.applyMatrix4(n));
    let c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({
      distance: c,
      distanceToRay: Math.sqrt(o),
      point: l,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a,
    });
  }
}
var Br = class extends Wt {
    constructor(e = [], t = ci, n, s, r, a, o, l, c, h) {
      (super(e, t, n, s, r, a, o, l, c, h), (this.isCubeTexture = !0), (this.flipY = !1));
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  },
  Xn = class extends Wt {
    constructor(e, t, n, s, r, a, o, l, c) {
      (super(e, t, n, s, r, a, o, l, c), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
    }
  };
var ai = class extends Wt {
    constructor(e, t, n = Un, s, r, a, o = mt, l = mt, c, h = Vn, d = 1) {
      if (h !== Vn && h !== Zn)
        throw new Error(
          "THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
        );
      let u = { width: e, height: t, depth: d };
      (super(u, s, r, a, o, l, h, n, c),
        (this.isDepthTexture = !0),
        (this.flipY = !1),
        (this.generateMipmaps = !1),
        (this.compareFunction = null));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.source = new Fs(Object.assign({}, e.image))),
        (this.compareFunction = e.compareFunction),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.compareFunction = this.compareFunction), t);
    }
  },
  zr = class extends ai {
    constructor(e, t = Un, n = ci, s, r, a = mt, o = mt, l, c = Vn) {
      let h = { width: e, height: e, depth: 1 },
        d = [h, h, h, h, h, h];
      (super(e, e, t, n, s, r, a, o, l, c),
        (this.image = d),
        (this.isCubeDepthTexture = !0),
        (this.isCubeTexture = !0));
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  },
  kr = class extends Wt {
    constructor(e = null) {
      (super(), (this.sourceTexture = e), (this.isExternalTexture = !0));
    }
    copy(e) {
      return (super.copy(e), (this.sourceTexture = e.sourceTexture), this);
    }
  },
  oi = class i extends at {
    constructor(e = 1, t = 1, n = 1, s = 1, r = 1, a = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = {
          width: e,
          height: t,
          depth: n,
          widthSegments: s,
          heightSegments: r,
          depthSegments: a,
        }));
      let o = this;
      ((s = Math.floor(s)), (r = Math.floor(r)), (a = Math.floor(a)));
      let l = [],
        c = [],
        h = [],
        d = [],
        u = 0,
        p = 0;
      (g("z", "y", "x", -1, -1, n, t, e, a, r, 0),
        g("z", "y", "x", 1, -1, n, t, -e, a, r, 1),
        g("x", "z", "y", 1, 1, e, n, t, s, a, 2),
        g("x", "z", "y", 1, -1, e, n, -t, s, a, 3),
        g("x", "y", "z", 1, -1, e, t, n, s, r, 4),
        g("x", "y", "z", -1, -1, e, t, -n, s, r, 5),
        this.setIndex(l),
        this.setAttribute("position", new Je(c, 3)),
        this.setAttribute("normal", new Je(h, 3)),
        this.setAttribute("uv", new Je(d, 2)));
      function g(x, m, f, M, w, T, A, S, _, b, N) {
        let R = T / _,
          L = A / b,
          F = T / 2,
          D = A / 2,
          O = S / 2,
          V = _ + 1,
          J = b + 1,
          H = 0,
          K = 0,
          W = new P();
        for (let Q = 0; Q < J; Q++) {
          let xe = Q * L - D;
          for (let ye = 0; ye < V; ye++) {
            let qe = ye * R - F;
            ((W[x] = qe * M),
              (W[m] = xe * w),
              (W[f] = O),
              c.push(W.x, W.y, W.z),
              (W[x] = 0),
              (W[m] = 0),
              (W[f] = S > 0 ? 1 : -1),
              h.push(W.x, W.y, W.z),
              d.push(ye / _),
              d.push(1 - Q / b),
              (H += 1));
          }
        }
        for (let Q = 0; Q < b; Q++)
          for (let xe = 0; xe < _; xe++) {
            let ye = u + xe + V * Q,
              qe = u + xe + V * (Q + 1),
              Z = u + (xe + 1) + V * (Q + 1),
              pe = u + (xe + 1) + V * Q;
            (l.push(ye, qe, pe), l.push(qe, Z, pe), (K += 6));
          }
        (o.addGroup(p, K, N), (p += K), (u += H));
      }
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(e) {
      return new i(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
    }
  };
var Hs = class i extends at {
    constructor(e = 1, t = 32, n = 0, s = Math.PI * 2) {
      (super(),
        (this.type = "CircleGeometry"),
        (this.parameters = { radius: e, segments: t, thetaStart: n, thetaLength: s }),
        (t = Math.max(3, t)));
      let r = [],
        a = [],
        o = [],
        l = [],
        c = new P(),
        h = new ce();
      (a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5));
      for (let d = 0, u = 3; d <= t; d++, u += 3) {
        let p = n + (d / t) * s;
        ((c.x = e * Math.cos(p)),
          (c.y = e * Math.sin(p)),
          a.push(c.x, c.y, c.z),
          o.push(0, 0, 1),
          (h.x = (a[u] / e + 1) / 2),
          (h.y = (a[u + 1] / e + 1) / 2),
          l.push(h.x, h.y));
      }
      for (let d = 1; d <= t; d++) r.push(d, d + 1, 0);
      (this.setIndex(r),
        this.setAttribute("position", new Je(a, 3)),
        this.setAttribute("normal", new Je(o, 3)),
        this.setAttribute("uv", new Je(l, 2)));
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(e) {
      return new i(e.radius, e.segments, e.thetaStart, e.thetaLength);
    }
  },
  Ri = class i extends at {
    constructor(e = 1, t = 1, n = 1, s = 32, r = 1, a = !1, o = 0, l = Math.PI * 2) {
      (super(),
        (this.type = "CylinderGeometry"),
        (this.parameters = {
          radiusTop: e,
          radiusBottom: t,
          height: n,
          radialSegments: s,
          heightSegments: r,
          openEnded: a,
          thetaStart: o,
          thetaLength: l,
        }));
      let c = this;
      ((s = Math.floor(s)), (r = Math.floor(r)));
      let h = [],
        d = [],
        u = [],
        p = [],
        g = 0,
        x = [],
        m = n / 2,
        f = 0;
      (M(),
        a === !1 && (e > 0 && w(!0), t > 0 && w(!1)),
        this.setIndex(h),
        this.setAttribute("position", new Je(d, 3)),
        this.setAttribute("normal", new Je(u, 3)),
        this.setAttribute("uv", new Je(p, 2)));
      function M() {
        let T = new P(),
          A = new P(),
          S = 0,
          _ = (t - e) / n;
        for (let b = 0; b <= r; b++) {
          let N = [],
            R = b / r,
            L = R * (t - e) + e;
          for (let F = 0; F <= s; F++) {
            let D = F / s,
              O = D * l + o,
              V = Math.sin(O),
              J = Math.cos(O);
            ((A.x = L * V),
              (A.y = -R * n + m),
              (A.z = L * J),
              d.push(A.x, A.y, A.z),
              T.set(V, _, J).normalize(),
              u.push(T.x, T.y, T.z),
              p.push(D, 1 - R),
              N.push(g++));
          }
          x.push(N);
        }
        for (let b = 0; b < s; b++)
          for (let N = 0; N < r; N++) {
            let R = x[N][b],
              L = x[N + 1][b],
              F = x[N + 1][b + 1],
              D = x[N][b + 1];
            ((e > 0 || N !== 0) && (h.push(R, L, D), (S += 3)),
              (t > 0 || N !== r - 1) && (h.push(L, F, D), (S += 3)));
          }
        (c.addGroup(f, S, 0), (f += S));
      }
      function w(T) {
        let A = g,
          S = new ce(),
          _ = new P(),
          b = 0,
          N = T === !0 ? e : t,
          R = T === !0 ? 1 : -1;
        for (let F = 1; F <= s; F++) (d.push(0, m * R, 0), u.push(0, R, 0), p.push(0.5, 0.5), g++);
        let L = g;
        for (let F = 0; F <= s; F++) {
          let O = (F / s) * l + o,
            V = Math.cos(O),
            J = Math.sin(O);
          ((_.x = N * J),
            (_.y = m * R),
            (_.z = N * V),
            d.push(_.x, _.y, _.z),
            u.push(0, R, 0),
            (S.x = V * 0.5 + 0.5),
            (S.y = J * 0.5 * R + 0.5),
            p.push(S.x, S.y),
            g++);
        }
        for (let F = 0; F < s; F++) {
          let D = A + F,
            O = L + F;
          (T === !0 ? h.push(O, O + 1, D) : h.push(O + 1, O, D), (b += 3));
        }
        (c.addGroup(f, b, T === !0 ? 1 : 2), (f += b));
      }
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(e) {
      return new i(
        e.radiusTop,
        e.radiusBottom,
        e.height,
        e.radialSegments,
        e.heightSegments,
        e.openEnded,
        e.thetaStart,
        e.thetaLength,
      );
    }
  };
var yn = class {
    constructor() {
      ((this.type = "Curve"),
        (this.arcLengthDivisions = 200),
        (this.needsUpdate = !1),
        (this.cacheArcLengths = null));
    }
    getPoint() {
      Pe("Curve: .getPoint() not implemented.");
    }
    getPointAt(e, t) {
      let n = this.getUtoTmapping(e);
      return this.getPoint(n, t);
    }
    getPoints(e = 5) {
      let t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
      return t;
    }
    getSpacedPoints(e = 5) {
      let t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
      return t;
    }
    getLength() {
      let e = this.getLengths();
      return e[e.length - 1];
    }
    getLengths(e = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
        return this.cacheArcLengths;
      this.needsUpdate = !1;
      let t = [],
        n,
        s = this.getPoint(0),
        r = 0;
      t.push(0);
      for (let a = 1; a <= e; a++) ((n = this.getPoint(a / e)), (r += n.distanceTo(s)), t.push(r), (s = n));
      return ((this.cacheArcLengths = t), t);
    }
    updateArcLengths() {
      ((this.needsUpdate = !0), this.getLengths());
    }
    getUtoTmapping(e, t = null) {
      let n = this.getLengths(),
        s = 0,
        r = n.length,
        a;
      t ? (a = t) : (a = e * n[r - 1]);
      let o = 0,
        l = r - 1,
        c;
      for (; o <= l;)
        if (((s = Math.floor(o + (l - o) / 2)), (c = n[s] - a), c < 0)) o = s + 1;
        else if (c > 0) l = s - 1;
        else {
          l = s;
          break;
        }
      if (((s = l), n[s] === a)) return s / (r - 1);
      let h = n[s],
        u = n[s + 1] - h,
        p = (a - h) / u;
      return (s + p) / (r - 1);
    }
    getTangent(e, t) {
      let s = e - 1e-4,
        r = e + 1e-4;
      (s < 0 && (s = 0), r > 1 && (r = 1));
      let a = this.getPoint(s),
        o = this.getPoint(r),
        l = t || (a.isVector2 ? new ce() : new P());
      return (l.copy(o).sub(a).normalize(), l);
    }
    getTangentAt(e, t) {
      let n = this.getUtoTmapping(e);
      return this.getTangent(n, t);
    }
    computeFrenetFrames(e, t = !1) {
      let n = new P(),
        s = [],
        r = [],
        a = [],
        o = new P(),
        l = new et();
      for (let p = 0; p <= e; p++) {
        let g = p / e;
        s[p] = this.getTangentAt(g, new P());
      }
      ((r[0] = new P()), (a[0] = new P()));
      let c = Number.MAX_VALUE,
        h = Math.abs(s[0].x),
        d = Math.abs(s[0].y),
        u = Math.abs(s[0].z);
      (h <= c && ((c = h), n.set(1, 0, 0)),
        d <= c && ((c = d), n.set(0, 1, 0)),
        u <= c && n.set(0, 0, 1),
        o.crossVectors(s[0], n).normalize(),
        r[0].crossVectors(s[0], o),
        a[0].crossVectors(s[0], r[0]));
      for (let p = 1; p <= e; p++) {
        if (
          ((r[p] = r[p - 1].clone()),
          (a[p] = a[p - 1].clone()),
          o.crossVectors(s[p - 1], s[p]),
          o.length() > Number.EPSILON)
        ) {
          o.normalize();
          let g = Math.acos(Ve(s[p - 1].dot(s[p]), -1, 1));
          r[p].applyMatrix4(l.makeRotationAxis(o, g));
        }
        a[p].crossVectors(s[p], r[p]);
      }
      if (t === !0) {
        let p = Math.acos(Ve(r[0].dot(r[e]), -1, 1));
        ((p /= e), s[0].dot(o.crossVectors(r[0], r[e])) > 0 && (p = -p));
        for (let g = 1; g <= e; g++)
          (r[g].applyMatrix4(l.makeRotationAxis(s[g], p * g)), a[g].crossVectors(s[g], r[g]));
      }
      return { tangents: s, normals: r, binormals: a };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return ((this.arcLengthDivisions = e.arcLengthDivisions), (this.cacheArcLengths = null), this);
    }
    toJSON() {
      let e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
      return ((e.arcLengthDivisions = this.arcLengthDivisions), (e.type = this.type), e);
    }
    fromJSON(e) {
      return ((this.arcLengthDivisions = e.arcLengthDivisions), (this.cacheArcLengths = null), this);
    }
  },
  Gr = class extends yn {
    constructor(e = 0, t = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
      (super(),
        (this.isEllipseCurve = !0),
        (this.type = "EllipseCurve"),
        (this.aX = e),
        (this.aY = t),
        (this.xRadius = n),
        (this.yRadius = s),
        (this.aStartAngle = r),
        (this.aEndAngle = a),
        (this.aClockwise = o),
        (this.aRotation = l));
    }
    getPoint(e, t = new ce()) {
      let n = t,
        s = Math.PI * 2,
        r = this.aEndAngle - this.aStartAngle,
        a = Math.abs(r) < Number.EPSILON;
      for (; r < 0;) r += s;
      for (; r > s;) r -= s;
      (r < Number.EPSILON && (a ? (r = 0) : (r = s)),
        this.aClockwise === !0 && !a && (r === s ? (r = -s) : (r = r - s)));
      let o = this.aStartAngle + e * r,
        l = this.aX + this.xRadius * Math.cos(o),
        c = this.aY + this.yRadius * Math.sin(o);
      if (this.aRotation !== 0) {
        let h = Math.cos(this.aRotation),
          d = Math.sin(this.aRotation),
          u = l - this.aX,
          p = c - this.aY;
        ((l = u * h - p * d + this.aX), (c = u * d + p * h + this.aY));
      }
      return n.set(l, c);
    }
    copy(e) {
      return (
        super.copy(e),
        (this.aX = e.aX),
        (this.aY = e.aY),
        (this.xRadius = e.xRadius),
        (this.yRadius = e.yRadius),
        (this.aStartAngle = e.aStartAngle),
        (this.aEndAngle = e.aEndAngle),
        (this.aClockwise = e.aClockwise),
        (this.aRotation = e.aRotation),
        this
      );
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.aX = this.aX),
        (e.aY = this.aY),
        (e.xRadius = this.xRadius),
        (e.yRadius = this.yRadius),
        (e.aStartAngle = this.aStartAngle),
        (e.aEndAngle = this.aEndAngle),
        (e.aClockwise = this.aClockwise),
        (e.aRotation = this.aRotation),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        (this.aX = e.aX),
        (this.aY = e.aY),
        (this.xRadius = e.xRadius),
        (this.yRadius = e.yRadius),
        (this.aStartAngle = e.aStartAngle),
        (this.aEndAngle = e.aEndAngle),
        (this.aClockwise = e.aClockwise),
        (this.aRotation = e.aRotation),
        this
      );
    }
  },
  No = class extends Gr {
    constructor(e, t, n, s, r, a) {
      (super(e, t, n, n, s, r, a), (this.isArcCurve = !0), (this.type = "ArcCurve"));
    }
  };
function yh() {
  let i = 0,
    e = 0,
    t = 0,
    n = 0;
  function s(r, a, o, l) {
    ((i = r), (e = o), (t = -3 * r + 3 * a - 2 * o - l), (n = 2 * r - 2 * a + o + l));
  }
  return {
    initCatmullRom: function (r, a, o, l, c) {
      s(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function (r, a, o, l, c, h, d) {
      let u = (a - r) / c - (o - r) / (c + h) + (o - a) / h,
        p = (o - a) / h - (l - a) / (h + d) + (l - o) / d;
      ((u *= h), (p *= h), s(a, o, u, p));
    },
    calc: function (r) {
      let a = r * r,
        o = a * r;
      return i + e * r + t * a + n * o;
    },
  };
}
var Xu = new P(),
  qu = new P(),
  zc = new yh(),
  kc = new yh(),
  Gc = new yh(),
  Vs = class extends yn {
    constructor(e = [], t = !1, n = "centripetal", s = 0.5) {
      (super(),
        (this.isCatmullRomCurve3 = !0),
        (this.type = "CatmullRomCurve3"),
        (this.points = e),
        (this.closed = t),
        (this.curveType = n),
        (this.tension = s));
    }
    getPoint(e, t = new P()) {
      let n = t,
        s = this.points,
        r = s.length,
        a = (r - (this.closed ? 0 : 1)) * e,
        o = Math.floor(a),
        l = a - o;
      this.closed
        ? (o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r)
        : l === 0 && o === r - 1 && ((o = r - 2), (l = 1));
      let c, h;
      this.closed || o > 0 ? (c = s[(o - 1) % r]) : (qu.subVectors(s[0], s[1]).add(s[0]), (c = qu));
      let d = s[o % r],
        u = s[(o + 1) % r];
      if (
        (this.closed || o + 2 < r
          ? (h = s[(o + 2) % r])
          : (Xu.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (h = Xu)),
        this.curveType === "centripetal" || this.curveType === "chordal")
      ) {
        let p = this.curveType === "chordal" ? 0.5 : 0.25,
          g = Math.pow(c.distanceToSquared(d), p),
          x = Math.pow(d.distanceToSquared(u), p),
          m = Math.pow(u.distanceToSquared(h), p);
        (x < 1e-4 && (x = 1),
          g < 1e-4 && (g = x),
          m < 1e-4 && (m = x),
          zc.initNonuniformCatmullRom(c.x, d.x, u.x, h.x, g, x, m),
          kc.initNonuniformCatmullRom(c.y, d.y, u.y, h.y, g, x, m),
          Gc.initNonuniformCatmullRom(c.z, d.z, u.z, h.z, g, x, m));
      } else
        this.curveType === "catmullrom" &&
          (zc.initCatmullRom(c.x, d.x, u.x, h.x, this.tension),
          kc.initCatmullRom(c.y, d.y, u.y, h.y, this.tension),
          Gc.initCatmullRom(c.z, d.z, u.z, h.z, this.tension));
      return (n.set(zc.calc(l), kc.calc(l), Gc.calc(l)), n);
    }
    copy(e) {
      (super.copy(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        let s = e.points[t];
        this.points.push(s.clone());
      }
      return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
    }
    toJSON() {
      let e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        let s = this.points[t];
        e.points.push(s.toArray());
      }
      return ((e.closed = this.closed), (e.curveType = this.curveType), (e.tension = this.tension), e);
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        let s = e.points[t];
        this.points.push(new P().fromArray(s));
      }
      return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
    }
  };
function Yu(i, e, t, n, s) {
  let r = (n - e) * 0.5,
    a = (s - t) * 0.5,
    o = i * i,
    l = i * o;
  return (2 * t - 2 * n + r + a) * l + (-3 * t + 3 * n - 2 * r - a) * o + r * i + t;
}
function Bp(i, e) {
  let t = 1 - i;
  return t * t * e;
}
function zp(i, e) {
  return 2 * (1 - i) * i * e;
}
function kp(i, e) {
  return i * i * e;
}
function wr(i, e, t, n) {
  return Bp(i, e) + zp(i, t) + kp(i, n);
}
function Gp(i, e) {
  let t = 1 - i;
  return t * t * t * e;
}
function Hp(i, e) {
  let t = 1 - i;
  return 3 * t * t * i * e;
}
function Vp(i, e) {
  return 3 * (1 - i) * i * i * e;
}
function Wp(i, e) {
  return i * i * i * e;
}
function Ar(i, e, t, n, s) {
  return Gp(i, e) + Hp(i, t) + Vp(i, n) + Wp(i, s);
}
var Uo = class extends yn {
    constructor(e = new ce(), t = new ce(), n = new ce(), s = new ce()) {
      (super(),
        (this.isCubicBezierCurve = !0),
        (this.type = "CubicBezierCurve"),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n),
        (this.v3 = s));
    }
    getPoint(e, t = new ce()) {
      let n = t,
        s = this.v0,
        r = this.v1,
        a = this.v2,
        o = this.v3;
      return (n.set(Ar(e, s.x, r.x, a.x, o.x), Ar(e, s.y, r.y, a.y, o.y)), n);
    }
    copy(e) {
      return (
        super.copy(e),
        this.v0.copy(e.v0),
        this.v1.copy(e.v1),
        this.v2.copy(e.v2),
        this.v3.copy(e.v3),
        this
      );
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.v0 = this.v0.toArray()),
        (e.v1 = this.v1.toArray()),
        (e.v2 = this.v2.toArray()),
        (e.v3 = this.v3.toArray()),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this.v3.fromArray(e.v3),
        this
      );
    }
  },
  Fo = class extends yn {
    constructor(e = new P(), t = new P(), n = new P(), s = new P()) {
      (super(),
        (this.isCubicBezierCurve3 = !0),
        (this.type = "CubicBezierCurve3"),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n),
        (this.v3 = s));
    }
    getPoint(e, t = new P()) {
      let n = t,
        s = this.v0,
        r = this.v1,
        a = this.v2,
        o = this.v3;
      return (n.set(Ar(e, s.x, r.x, a.x, o.x), Ar(e, s.y, r.y, a.y, o.y), Ar(e, s.z, r.z, a.z, o.z)), n);
    }
    copy(e) {
      return (
        super.copy(e),
        this.v0.copy(e.v0),
        this.v1.copy(e.v1),
        this.v2.copy(e.v2),
        this.v3.copy(e.v3),
        this
      );
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.v0 = this.v0.toArray()),
        (e.v1 = this.v1.toArray()),
        (e.v2 = this.v2.toArray()),
        (e.v3 = this.v3.toArray()),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this.v3.fromArray(e.v3),
        this
      );
    }
  },
  Oo = class extends yn {
    constructor(e = new ce(), t = new ce()) {
      (super(), (this.isLineCurve = !0), (this.type = "LineCurve"), (this.v1 = e), (this.v2 = t));
    }
    getPoint(e, t = new ce()) {
      let n = t;
      return (
        e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)),
        n
      );
    }
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t = new ce()) {
      return t.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(e, t) {
      return this.getTangent(e, t);
    }
    copy(e) {
      return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  Bo = class extends yn {
    constructor(e = new P(), t = new P()) {
      (super(), (this.isLineCurve3 = !0), (this.type = "LineCurve3"), (this.v1 = e), (this.v2 = t));
    }
    getPoint(e, t = new P()) {
      let n = t;
      return (
        e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)),
        n
      );
    }
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t = new P()) {
      return t.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(e, t) {
      return this.getTangent(e, t);
    }
    copy(e) {
      return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  zo = class extends yn {
    constructor(e = new ce(), t = new ce(), n = new ce()) {
      (super(),
        (this.isQuadraticBezierCurve = !0),
        (this.type = "QuadraticBezierCurve"),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n));
    }
    getPoint(e, t = new ce()) {
      let n = t,
        s = this.v0,
        r = this.v1,
        a = this.v2;
      return (n.set(wr(e, s.x, r.x, a.x), wr(e, s.y, r.y, a.y)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this
      );
    }
  },
  Hr = class extends yn {
    constructor(e = new P(), t = new P(), n = new P()) {
      (super(),
        (this.isQuadraticBezierCurve3 = !0),
        (this.type = "QuadraticBezierCurve3"),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n));
    }
    getPoint(e, t = new P()) {
      let n = t,
        s = this.v0,
        r = this.v1,
        a = this.v2;
      return (n.set(wr(e, s.x, r.x, a.x), wr(e, s.y, r.y, a.y), wr(e, s.z, r.z, a.z)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this
      );
    }
  },
  ko = class extends yn {
    constructor(e = []) {
      (super(), (this.isSplineCurve = !0), (this.type = "SplineCurve"), (this.points = e));
    }
    getPoint(e, t = new ce()) {
      let n = t,
        s = this.points,
        r = (s.length - 1) * e,
        a = Math.floor(r),
        o = r - a,
        l = s[a === 0 ? a : a - 1],
        c = s[a],
        h = s[a > s.length - 2 ? s.length - 1 : a + 1],
        d = s[a > s.length - 3 ? s.length - 1 : a + 2];
      return (n.set(Yu(o, l.x, c.x, h.x, d.x), Yu(o, l.y, c.y, h.y, d.y)), n);
    }
    copy(e) {
      (super.copy(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        let s = e.points[t];
        this.points.push(s.clone());
      }
      return this;
    }
    toJSON() {
      let e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        let s = this.points[t];
        e.points.push(s.toArray());
      }
      return e;
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        let s = e.points[t];
        this.points.push(new ce().fromArray(s));
      }
      return this;
    }
  },
  Xp = Object.freeze({
    __proto__: null,
    ArcCurve: No,
    CatmullRomCurve3: Vs,
    CubicBezierCurve: Uo,
    CubicBezierCurve3: Fo,
    EllipseCurve: Gr,
    LineCurve: Oo,
    LineCurve3: Bo,
    QuadraticBezierCurve: zo,
    QuadraticBezierCurve3: Hr,
    SplineCurve: ko,
  });
var Vr = class i extends at {
    constructor(e = 1, t = 1, n = 1, s = 1) {
      (super(),
        (this.type = "PlaneGeometry"),
        (this.parameters = { width: e, height: t, widthSegments: n, heightSegments: s }));
      let r = e / 2,
        a = t / 2,
        o = Math.floor(n),
        l = Math.floor(s),
        c = o + 1,
        h = l + 1,
        d = e / o,
        u = t / l,
        p = [],
        g = [],
        x = [],
        m = [];
      for (let f = 0; f < h; f++) {
        let M = f * u - a;
        for (let w = 0; w < c; w++) {
          let T = w * d - r;
          (g.push(T, -M, 0), x.push(0, 0, 1), m.push(w / o), m.push(1 - f / l));
        }
      }
      for (let f = 0; f < l; f++)
        for (let M = 0; M < o; M++) {
          let w = M + c * f,
            T = M + c * (f + 1),
            A = M + 1 + c * (f + 1),
            S = M + 1 + c * f;
          (p.push(w, T, S), p.push(T, A, S));
        }
      (this.setIndex(p),
        this.setAttribute("position", new Je(g, 3)),
        this.setAttribute("normal", new Je(x, 3)),
        this.setAttribute("uv", new Je(m, 2)));
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(e) {
      return new i(e.width, e.height, e.widthSegments, e.heightSegments);
    }
  },
  Wr = class i extends at {
    constructor(e = 0.5, t = 1, n = 32, s = 1, r = 0, a = Math.PI * 2) {
      (super(),
        (this.type = "RingGeometry"),
        (this.parameters = {
          innerRadius: e,
          outerRadius: t,
          thetaSegments: n,
          phiSegments: s,
          thetaStart: r,
          thetaLength: a,
        }),
        (n = Math.max(3, n)),
        (s = Math.max(1, s)));
      let o = [],
        l = [],
        c = [],
        h = [],
        d = e,
        u = (t - e) / s,
        p = new P(),
        g = new ce();
      for (let x = 0; x <= s; x++) {
        for (let m = 0; m <= n; m++) {
          let f = r + (m / n) * a;
          ((p.x = d * Math.cos(f)),
            (p.y = d * Math.sin(f)),
            l.push(p.x, p.y, p.z),
            c.push(0, 0, 1),
            (g.x = (p.x / t + 1) / 2),
            (g.y = (p.y / t + 1) / 2),
            h.push(g.x, g.y));
        }
        d += u;
      }
      for (let x = 0; x < s; x++) {
        let m = x * (n + 1);
        for (let f = 0; f < n; f++) {
          let M = f + m,
            w = M,
            T = M + n + 1,
            A = M + n + 2,
            S = M + 1;
          (o.push(w, T, S), o.push(T, A, S));
        }
      }
      (this.setIndex(o),
        this.setAttribute("position", new Je(l, 3)),
        this.setAttribute("normal", new Je(c, 3)),
        this.setAttribute("uv", new Je(h, 2)));
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(e) {
      return new i(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
    }
  };
var Xt = class i extends at {
  constructor(e = 1, t = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    (super(),
      (this.type = "SphereGeometry"),
      (this.parameters = {
        radius: e,
        widthSegments: t,
        heightSegments: n,
        phiStart: s,
        phiLength: r,
        thetaStart: a,
        thetaLength: o,
      }),
      (t = Math.max(3, Math.floor(t))),
      (n = Math.max(2, Math.floor(n))));
    let l = Math.min(a + o, Math.PI),
      c = 0,
      h = [],
      d = new P(),
      u = new P(),
      p = [],
      g = [],
      x = [],
      m = [];
    for (let f = 0; f <= n; f++) {
      let M = [],
        w = f / n,
        T = a + w * o,
        A = e * Math.cos(T),
        S = Math.sqrt(e * e - A * A),
        _ = 0;
      f === 0 && a === 0 ? (_ = 0.5 / t) : f === n && l === Math.PI && (_ = -0.5 / t);
      for (let b = 0; b <= t; b++) {
        let N = b / t,
          R = s + N * r;
        ((d.x = -S * Math.cos(R)),
          (d.y = A),
          (d.z = S * Math.sin(R)),
          g.push(d.x, d.y, d.z),
          u.copy(d).normalize(),
          x.push(u.x, u.y, u.z),
          m.push(N + _, 1 - w),
          M.push(c++));
      }
      h.push(M);
    }
    for (let f = 0; f < n; f++)
      for (let M = 0; M < t; M++) {
        let w = h[f][M + 1],
          T = h[f][M],
          A = h[f + 1][M],
          S = h[f + 1][M + 1];
        ((f !== 0 || a > 0) && p.push(w, T, S), (f !== n - 1 || l < Math.PI) && p.push(T, A, S));
      }
    (this.setIndex(p),
      this.setAttribute("position", new Je(g, 3)),
      this.setAttribute("normal", new Je(x, 3)),
      this.setAttribute("uv", new Je(m, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new i(
      e.radius,
      e.widthSegments,
      e.heightSegments,
      e.phiStart,
      e.phiLength,
      e.thetaStart,
      e.thetaLength,
    );
  }
};
var Ws = class i extends at {
  constructor(e = 1, t = 0.4, n = 12, s = 48, r = Math.PI * 2, a = 0, o = Math.PI * 2) {
    (super(),
      (this.type = "TorusGeometry"),
      (this.parameters = {
        radius: e,
        tube: t,
        radialSegments: n,
        tubularSegments: s,
        arc: r,
        thetaStart: a,
        thetaLength: o,
      }),
      (n = Math.floor(n)),
      (s = Math.floor(s)));
    let l = [],
      c = [],
      h = [],
      d = [],
      u = new P(),
      p = new P(),
      g = new P();
    for (let x = 0; x <= n; x++) {
      let m = a + (x / n) * o;
      for (let f = 0; f <= s; f++) {
        let M = (f / s) * r;
        ((p.x = (e + t * Math.cos(m)) * Math.cos(M)),
          (p.y = (e + t * Math.cos(m)) * Math.sin(M)),
          (p.z = t * Math.sin(m)),
          c.push(p.x, p.y, p.z),
          (u.x = e * Math.cos(M)),
          (u.y = e * Math.sin(M)),
          g.subVectors(p, u).normalize(),
          h.push(g.x, g.y, g.z),
          d.push(f / s),
          d.push(x / n));
      }
    }
    for (let x = 1; x <= n; x++)
      for (let m = 1; m <= s; m++) {
        let f = (s + 1) * x + m - 1,
          M = (s + 1) * (x - 1) + m - 1,
          w = (s + 1) * (x - 1) + m,
          T = (s + 1) * x + m;
        (l.push(f, M, T), l.push(M, w, T));
      }
    (this.setIndex(l),
      this.setAttribute("position", new Je(c, 3)),
      this.setAttribute("normal", new Je(h, 3)),
      this.setAttribute("uv", new Je(d, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new i(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc, e.thetaStart, e.thetaLength);
  }
};
var Xr = class i extends at {
  constructor(e = new Hr(new P(-1, -1, 0), new P(-1, 1, 0), new P(1, 1, 0)), t = 64, n = 1, s = 8, r = !1) {
    (super(),
      (this.type = "TubeGeometry"),
      (this.parameters = { path: e, tubularSegments: t, radius: n, radialSegments: s, closed: r }));
    let a = e.computeFrenetFrames(t, r);
    ((this.tangents = a.tangents), (this.normals = a.normals), (this.binormals = a.binormals));
    let o = new P(),
      l = new P(),
      c = new ce(),
      h = new P(),
      d = [],
      u = [],
      p = [],
      g = [];
    (x(),
      this.setIndex(g),
      this.setAttribute("position", new Je(d, 3)),
      this.setAttribute("normal", new Je(u, 3)),
      this.setAttribute("uv", new Je(p, 2)));
    function x() {
      for (let w = 0; w < t; w++) m(w);
      (m(r === !1 ? t : 0), M(), f());
    }
    function m(w) {
      h = e.getPointAt(w / t, h);
      let T = a.normals[w],
        A = a.binormals[w];
      for (let S = 0; S <= s; S++) {
        let _ = (S / s) * Math.PI * 2,
          b = Math.sin(_),
          N = -Math.cos(_);
        ((l.x = N * T.x + b * A.x),
          (l.y = N * T.y + b * A.y),
          (l.z = N * T.z + b * A.z),
          l.normalize(),
          u.push(l.x, l.y, l.z),
          (o.x = h.x + n * l.x),
          (o.y = h.y + n * l.y),
          (o.z = h.z + n * l.z),
          d.push(o.x, o.y, o.z));
      }
    }
    function f() {
      for (let w = 1; w <= t; w++)
        for (let T = 1; T <= s; T++) {
          let A = (s + 1) * (w - 1) + (T - 1),
            S = (s + 1) * w + (T - 1),
            _ = (s + 1) * w + T,
            b = (s + 1) * (w - 1) + T;
          (g.push(A, S, b), g.push(S, _, b));
        }
    }
    function M() {
      for (let w = 0; w <= t; w++)
        for (let T = 0; T <= s; T++) ((c.x = w / t), (c.y = T / s), p.push(c.x, c.y));
    }
  }
  copy(e) {
    return (
      super.copy(e),
      (this.parameters = Object.assign({}, e.parameters)),
      (this.tangents = e.tangents),
      (this.normals = e.normals),
      (this.binormals = e.binormals),
      this
    );
  }
  toJSON() {
    let e = super.toJSON();
    return ((e.path = this.parameters.path.toJSON()), e);
  }
  static fromJSON(e) {
    return new i(
      new Xp[e.path.type]().fromJSON(e.path),
      e.tubularSegments,
      e.radius,
      e.radialSegments,
      e.closed,
    );
  }
};
function ss(i) {
  let e = {};
  for (let t in i) {
    e[t] = {};
    for (let n in i[t]) {
      let s = i[t][n];
      if (Zu(s))
        s.isRenderTargetTexture
          ? (Pe(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (e[t][n] = null))
          : (e[t][n] = s.clone());
      else if (Array.isArray(s))
        if (Zu(s[0])) {
          let r = [];
          for (let a = 0, o = s.length; a < o; a++) r[a] = s[a].clone();
          e[t][n] = r;
        } else e[t][n] = s.slice();
      else e[t][n] = s;
    }
  }
  return e;
}
function Yt(i) {
  let e = {};
  for (let t = 0; t < i.length; t++) {
    let n = ss(i[t]);
    for (let s in n) e[s] = n[s];
  }
  return e;
}
function Zu(i) {
  return (
    i &&
    (i.isColor ||
      i.isMatrix3 ||
      i.isMatrix4 ||
      i.isVector2 ||
      i.isVector3 ||
      i.isVector4 ||
      i.isTexture ||
      i.isQuaternion)
  );
}
function qp(i) {
  let e = [];
  for (let t = 0; t < i.length; t++) e.push(i[t].clone());
  return e;
}
function Mh(i) {
  let e = i.getRenderTarget();
  return e === null
    ? i.outputColorSpace
    : e.isXRRenderTarget === !0
      ? e.texture.colorSpace
      : Xe.workingColorSpace;
}
var ui = { clone: ss, merge: Yt },
  Yp = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  Zp = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
  nt = class extends Dn {
    constructor(e) {
      (super(),
        (this.isShaderMaterial = !0),
        (this.type = "ShaderMaterial"),
        (this.defines = {}),
        (this.uniforms = {}),
        (this.uniformsGroups = []),
        (this.vertexShader = Yp),
        (this.fragmentShader = Zp),
        (this.linewidth = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.fog = !1),
        (this.lights = !1),
        (this.clipping = !1),
        (this.forceSinglePass = !0),
        (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
        (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
        (this.index0AttributeName = void 0),
        (this.uniformsNeedUpdate = !1),
        (this.glslVersion = null),
        e !== void 0 && this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.fragmentShader = e.fragmentShader),
        (this.vertexShader = e.vertexShader),
        (this.uniforms = ss(e.uniforms)),
        (this.uniformsGroups = qp(e.uniformsGroups)),
        (this.defines = Object.assign({}, e.defines)),
        (this.linewidth = e.linewidth),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.fog = e.fog),
        (this.lights = e.lights),
        (this.clipping = e.clipping),
        (this.extensions = Object.assign({}, e.extensions)),
        (this.glslVersion = e.glslVersion),
        (this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues)),
        (this.index0AttributeName = e.index0AttributeName),
        (this.uniformsNeedUpdate = e.uniformsNeedUpdate),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      ((t.glslVersion = this.glslVersion), (t.uniforms = {}));
      for (let s in this.uniforms) {
        let a = this.uniforms[s].value;
        a && a.isTexture
          ? (t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid })
          : a && a.isColor
            ? (t.uniforms[s] = { type: "c", value: a.getHex() })
            : a && a.isVector2
              ? (t.uniforms[s] = { type: "v2", value: a.toArray() })
              : a && a.isVector3
                ? (t.uniforms[s] = { type: "v3", value: a.toArray() })
                : a && a.isVector4
                  ? (t.uniforms[s] = { type: "v4", value: a.toArray() })
                  : a && a.isMatrix3
                    ? (t.uniforms[s] = { type: "m3", value: a.toArray() })
                    : a && a.isMatrix4
                      ? (t.uniforms[s] = { type: "m4", value: a.toArray() })
                      : (t.uniforms[s] = { value: a });
      }
      (Object.keys(this.defines).length > 0 && (t.defines = this.defines),
        (t.vertexShader = this.vertexShader),
        (t.fragmentShader = this.fragmentShader),
        (t.lights = this.lights),
        (t.clipping = this.clipping));
      let n = {};
      for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
      return (Object.keys(n).length > 0 && (t.extensions = n), t);
    }
    fromJSON(e, t) {
      if ((super.fromJSON(e, t), e.uniforms !== void 0))
        for (let n in e.uniforms) {
          let s = e.uniforms[n];
          switch (((this.uniforms[n] = {}), s.type)) {
            case "t":
              this.uniforms[n].value = t[s.value] || null;
              break;
            case "c":
              this.uniforms[n].value = new Ce().setHex(s.value);
              break;
            case "v2":
              this.uniforms[n].value = new ce().fromArray(s.value);
              break;
            case "v3":
              this.uniforms[n].value = new P().fromArray(s.value);
              break;
            case "v4":
              this.uniforms[n].value = new rt().fromArray(s.value);
              break;
            case "m3":
              this.uniforms[n].value = new Oe().fromArray(s.value);
              break;
            case "m4":
              this.uniforms[n].value = new et().fromArray(s.value);
              break;
            default:
              this.uniforms[n].value = s.value;
          }
        }
      if (
        (e.defines !== void 0 && (this.defines = e.defines),
        e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader),
        e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader),
        e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion),
        e.extensions !== void 0)
      )
        for (let n in e.extensions) this.extensions[n] = e.extensions[n];
      return (
        e.lights !== void 0 && (this.lights = e.lights),
        e.clipping !== void 0 && (this.clipping = e.clipping),
        this
      );
    }
  },
  Xs = class extends nt {
    constructor(e) {
      (super(e), (this.isRawShaderMaterial = !0), (this.type = "RawShaderMaterial"));
    }
  },
  qn = class extends Dn {
    constructor(e) {
      (super(),
        (this.isMeshStandardMaterial = !0),
        (this.type = "MeshStandardMaterial"),
        (this.defines = { STANDARD: "" }),
        (this.color = new Ce(16777215)),
        (this.roughness = 1),
        (this.metalness = 0),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new Ce(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = Bl),
        (this.normalScale = new ce(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.roughnessMap = null),
        (this.metalnessMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Ln()),
        (this.envMapIntensity = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.defines = { STANDARD: "" }),
        this.color.copy(e.color),
        (this.roughness = e.roughness),
        (this.metalness = e.metalness),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.roughnessMap = e.roughnessMap),
        (this.metalnessMap = e.metalnessMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.envMapIntensity = e.envMapIntensity),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.flatShading = e.flatShading),
        (this.fog = e.fog),
        this
      );
    }
  };
var Go = class extends Dn {
    constructor(e) {
      (super(),
        (this.isMeshDepthMaterial = !0),
        (this.type = "MeshDepthMaterial"),
        (this.depthPacking = wd),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.depthPacking = e.depthPacking),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        this
      );
    }
  },
  Ho = class extends Dn {
    constructor(e) {
      (super(),
        (this.isMeshDistanceMaterial = !0),
        (this.type = "MeshDistanceMaterial"),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.map = e.map),
        (this.alphaMap = e.alphaMap),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        this
      );
    }
  };
function Es(i, e) {
  return !i || i.constructor === e
    ? i
    : typeof e.BYTES_PER_ELEMENT == "number"
      ? new e(i)
      : Array.prototype.slice.call(i);
}
function lo(i) {
  return i !== void 0 && i.inTangents !== void 0 && i.outTangents !== void 0;
}
var Ci = class {
    constructor(e, t, n, s) {
      ((this.parameterPositions = e),
        (this._cachedIndex = 0),
        (this.resultBuffer = s !== void 0 ? s : new t.constructor(n)),
        (this.sampleValues = t),
        (this.valueSize = n),
        (this.settings = null),
        (this.DefaultSettings_ = {}));
    }
    evaluate(e) {
      let t = this.parameterPositions,
        n = this._cachedIndex,
        s = t[n],
        r = t[n - 1];
      n: {
        e: {
          let a;
          t: {
            i: if (!(e < s)) {
              for (let o = n + 2; ;) {
                if (s === void 0) {
                  if (e < r) break i;
                  return ((n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
                }
                if (n === o) break;
                if (((r = s), (s = t[++n]), e < s)) break e;
              }
              a = t.length;
              break t;
            }
            if (!(e >= r)) {
              let o = t[1];
              e < o && ((n = 2), (r = o));
              for (let l = n - 2; ;) {
                if (r === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                if (n === l) break;
                if (((s = r), (r = t[--n - 1]), e >= r)) break e;
              }
              ((a = n), (n = 0));
              break t;
            }
            break n;
          }
          for (; n < a;) {
            let o = (n + a) >>> 1;
            e < t[o] ? (a = o) : (n = o + 1);
          }
          if (((s = t[n]), (r = t[n - 1]), r === void 0))
            return ((this._cachedIndex = 0), this.copySampleValue_(0));
          if (s === void 0) return ((n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
        }
        ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
      }
      return this.interpolate_(n, r, e, s);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      let t = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        r = e * s;
      for (let a = 0; a !== s; ++a) t[a] = n[r + a];
      return t;
    }
    interpolate_() {
      throw new Error("THREE.Interpolant: Call to abstract method.");
    }
    intervalChanged_() {}
  },
  Vo = class extends Ci {
    constructor(e, t, n, s) {
      (super(e, t, n, s),
        (this._weightPrev = -0),
        (this._offsetPrev = -0),
        (this._weightNext = -0),
        (this._offsetNext = -0),
        (this.DefaultSettings_ = { endingStart: Wc, endingEnd: Wc }));
    }
    intervalChanged_(e, t, n) {
      let s = this.parameterPositions,
        r = e - 2,
        a = e + 1,
        o = s[r],
        l = s[a];
      if (o === void 0)
        switch (this.getSettings_().endingStart) {
          case Xc:
            ((r = e), (o = 2 * t - n));
            break;
          case qc:
            ((r = s.length - 2), (o = t + s[r] - s[r + 1]));
            break;
          default:
            ((r = e), (o = n));
        }
      if (l === void 0)
        switch (this.getSettings_().endingEnd) {
          case Xc:
            ((a = e), (l = 2 * n - t));
            break;
          case qc:
            ((a = 1), (l = n + s[1] - s[0]));
            break;
          default:
            ((a = e - 1), (l = t));
        }
      let c = (n - t) * 0.5,
        h = this.valueSize;
      ((this._weightPrev = c / (t - o)),
        (this._weightNext = c / (l - n)),
        (this._offsetPrev = r * h),
        (this._offsetNext = a * h));
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        l = e * o,
        c = l - o,
        h = this._offsetPrev,
        d = this._offsetNext,
        u = this._weightPrev,
        p = this._weightNext,
        g = (n - t) / (s - t),
        x = g * g,
        m = x * g,
        f = -u * m + 2 * u * x - u * g,
        M = (1 + u) * m + (-1.5 - 2 * u) * x + (-0.5 + u) * g + 1,
        w = (-1 - p) * m + (1.5 + p) * x + 0.5 * g,
        T = p * m - p * x;
      for (let A = 0; A !== o; ++A) r[A] = f * a[h + A] + M * a[c + A] + w * a[l + A] + T * a[d + A];
      return r;
    }
  },
  Wo = class extends Ci {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        l = e * o,
        c = l - o,
        h = (n - t) / (s - t),
        d = 1 - h;
      for (let u = 0; u !== o; ++u) r[u] = a[c + u] * d + a[l + u] * h;
      return r;
    }
  },
  Xo = class extends Ci {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  },
  qo = class extends Ci {
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        l = e * o,
        c = l - o,
        h = this.inTangents,
        d = this.outTangents;
      if (!h || !d) {
        let g = (n - t) / (s - t),
          x = 1 - g;
        for (let m = 0; m !== o; ++m) r[m] = a[c + m] * x + a[l + m] * g;
        return r;
      }
      let u = o * 2,
        p = e - 1;
      for (let g = 0; g !== o; ++g) {
        let x = a[c + g],
          m = a[l + g],
          f = p * u + g * 2,
          M = d[f],
          w = d[f + 1],
          T = e * u + g * 2,
          A = h[T],
          S = h[T + 1],
          _ = $p(n, t, M, A, s);
        r[g] = kd(_, x, w, S, m);
      }
      return r;
    }
  };
function kd(i, e, t, n, s) {
  let r = 1 - i;
  return r * r * r * e + 3 * r * r * i * t + 3 * r * i * i * n + i * i * i * s;
}
function Jp(i, e, t, n, s) {
  let r = 1 - i;
  return 3 * r * r * (t - e) + 6 * r * i * (n - t) + 3 * i * i * (s - n);
}
function $p(i, e, t, n, s) {
  let r = (i - e) / (s - e);
  for (let a = 0; a < 8; a++) {
    let o = kd(r, e, t, n, s) - i;
    if (Math.abs(o) < 1e-10) break;
    let l = Jp(r, e, t, n, s);
    if (Math.abs(l) < 1e-10) break;
    r = Math.max(0, Math.min(1, r - o / l));
  }
  return r;
}
var cn = class {
  constructor(e, t, n, s) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0)
      throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    ((this.name = e),
      (this.times = Es(t, this.TimeBufferType)),
      (this.values = Es(n, this.ValueBufferType)),
      this.setInterpolation(s || this.DefaultInterpolation));
  }
  static toJSON(e) {
    let t = e.constructor,
      n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: Es(e.times, Array), values: Es(e.values, Array) };
      let s = e.getInterpolation();
      (s !== e.DefaultInterpolation && (n.interpolation = s),
        lo(e.settings) &&
          (n.settings = {
            inTangents: Es(e.settings.inTangents, Array),
            outTangents: Es(e.settings.outTangents, Array),
          }));
    }
    return ((n.type = e.ValueTypeName), n);
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new Xo(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Wo(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new Vo(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodBezier(e) {
    let t = new qo(this.times, this.values, this.getValueSize(), e);
    return (
      this.settings &&
        ((t.inTangents = this.settings.inTangents), (t.outTangents = this.settings.outTangents)),
      t
    );
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case Rr:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case To:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case fo:
        t = this.InterpolantFactoryMethodSmooth;
        break;
      case Vc:
        t = this.InterpolantFactoryMethodBezier;
        break;
    }
    if (t === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0)
        if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(n);
      return (Pe("KeyframeTrack:", n), this);
    }
    return ((this.createInterpolant = t), this);
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return Rr;
      case this.InterpolantFactoryMethodLinear:
        return To;
      case this.InterpolantFactoryMethodSmooth:
        return fo;
      case this.InterpolantFactoryMethodBezier:
        return Vc;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
      lo(this.settings) && (Ju(this.settings.inTangents, e), Ju(this.settings.outTangents, e));
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
      lo(this.settings) && ($u(this.settings.inTangents, e), $u(this.settings.outTangents, e));
    }
    return this;
  }
  trim(e, t) {
    let n = this.times,
      s = n.length,
      r = 0,
      a = s - 1;
    for (; r !== s && n[r] < e;) ++r;
    for (; a !== -1 && n[a] > t;) --a;
    if ((++a, r !== 0 || a !== s)) {
      r >= a && ((a = Math.max(a, 1)), (r = a - 1));
      let o = this.getValueSize();
      ((this.times = n.slice(r, a)), (this.values = this.values.slice(r * o, a * o)));
    }
    return this;
  }
  validate() {
    let e = !0,
      t = this.getValueSize();
    t - Math.floor(t) !== 0 && (Le("KeyframeTrack: Invalid value size in track.", this), (e = !1));
    let n = this.times,
      s = this.values,
      r = n.length;
    r === 0 && (Le("KeyframeTrack: Track is empty.", this), (e = !1));
    let a = null;
    for (let o = 0; o !== r; o++) {
      let l = n[o];
      if (typeof l == "number" && isNaN(l)) {
        (Le("KeyframeTrack: Time is not a valid number.", this, o, l), (e = !1));
        break;
      }
      if (a !== null && a > l) {
        (Le("KeyframeTrack: Out of order keys.", this, o, l, a), (e = !1));
        break;
      }
      a = l;
    }
    if (s !== void 0 && ip(s))
      for (let o = 0, l = s.length; o !== l; ++o) {
        let c = s[o];
        if (isNaN(c)) {
          (Le("KeyframeTrack: Value is not a valid number.", this, o, c), (e = !1));
          break;
        }
      }
    return e;
  }
  optimize() {
    let e = this.times.slice(),
      t = this.values.slice(),
      n = this.getValueSize(),
      s = this.getInterpolation() === fo,
      r = e.length - 1,
      a = 1;
    for (let o = 1; o < r; ++o) {
      let l = !1,
        c = e[o],
        h = e[o + 1];
      if (c !== h && (o !== 1 || c !== e[0]))
        if (s) l = !0;
        else {
          let d = o * n,
            u = d - n,
            p = d + n;
          for (let g = 0; g !== n; ++g) {
            let x = t[d + g];
            if (x !== t[u + g] || x !== t[p + g]) {
              l = !0;
              break;
            }
          }
        }
      if (l) {
        if (o !== a) {
          e[a] = e[o];
          let d = o * n,
            u = a * n;
          for (let p = 0; p !== n; ++p) t[u + p] = t[d + p];
        }
        ++a;
      }
    }
    if (r > 0) {
      e[a] = e[r];
      for (let o = r * n, l = a * n, c = 0; c !== n; ++c) t[l + c] = t[o + c];
      ++a;
    }
    return (
      a !== e.length
        ? ((this.times = e.slice(0, a)), (this.values = t.slice(0, a * n)))
        : ((this.times = e), (this.values = t)),
      this
    );
  }
  clone() {
    let e = this.times.slice(),
      t = this.values.slice(),
      n = this.constructor,
      s = new n(this.name, e, t);
    return (
      (s.createInterpolant = this.createInterpolant),
      lo(this.settings) &&
        (s.settings = {
          inTangents: this.settings.inTangents.slice(),
          outTangents: this.settings.outTangents.slice(),
        }),
      s
    );
  }
};
function Ju(i, e) {
  for (let t = 0, n = i.length; t !== n; t += 2) i[t] += e;
}
function $u(i, e) {
  for (let t = 0, n = i.length; t !== n; t += 2) i[t] *= e;
}
cn.prototype.ValueTypeName = "";
cn.prototype.TimeBufferType = Float32Array;
cn.prototype.ValueBufferType = Float32Array;
cn.prototype.DefaultInterpolation = To;
var Pi = class extends cn {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
Pi.prototype.ValueTypeName = "bool";
Pi.prototype.ValueBufferType = Array;
Pi.prototype.DefaultInterpolation = Rr;
Pi.prototype.InterpolantFactoryMethodLinear = void 0;
Pi.prototype.InterpolantFactoryMethodSmooth = void 0;
var Yo = class extends cn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
Yo.prototype.ValueTypeName = "color";
var Zo = class extends cn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
Zo.prototype.ValueTypeName = "number";
var Jo = class extends Ci {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    interpolate_(e, t, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        l = (n - t) / (s - t),
        c = e * o;
      for (let h = c + o; c !== h; c += 4) vn.slerpFlat(r, 0, a, c - o, a, c, l);
      return r;
    }
  },
  qr = class extends cn {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
    InterpolantFactoryMethodLinear(e) {
      return new Jo(this.times, this.values, this.getValueSize(), e);
    }
  };
qr.prototype.ValueTypeName = "quaternion";
qr.prototype.InterpolantFactoryMethodSmooth = void 0;
var Ii = class extends cn {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
Ii.prototype.ValueTypeName = "string";
Ii.prototype.ValueBufferType = Array;
Ii.prototype.DefaultInterpolation = Rr;
Ii.prototype.InterpolantFactoryMethodLinear = void 0;
Ii.prototype.InterpolantFactoryMethodSmooth = void 0;
var $o = class extends cn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
$o.prototype.ValueTypeName = "vector";
var mo = {
  enabled: !1,
  files: {},
  add: function (i, e) {
    this.enabled !== !1 && (Ku(i) || (this.files[i] = e));
  },
  get: function (i) {
    if (this.enabled !== !1 && !Ku(i)) return this.files[i];
  },
  remove: function (i) {
    delete this.files[i];
  },
  clear: function () {
    this.files = {};
  },
};
function Ku(i) {
  try {
    let e = i.slice(i.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch {
    return !1;
  }
}
var Ko = class {
    constructor(e, t, n) {
      let s = this,
        r = !1,
        a = 0,
        o = 0,
        l,
        c = [];
      ((this.onStart = void 0),
        (this.onLoad = e),
        (this.onProgress = t),
        (this.onError = n),
        (this._abortController = null),
        (this.itemStart = function (h) {
          (o++, r === !1 && s.onStart !== void 0 && s.onStart(h, a, o), (r = !0));
        }),
        (this.itemEnd = function (h) {
          (a++,
            s.onProgress !== void 0 && s.onProgress(h, a, o),
            a === o && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
        }),
        (this.itemError = function (h) {
          s.onError !== void 0 && s.onError(h);
        }),
        (this.resolveURL = function (h) {
          return ((h = h.normalize("NFC")), l ? l(h) : h);
        }),
        (this.setURLModifier = function (h) {
          return ((l = h), this);
        }),
        (this.addHandler = function (h, d) {
          return (c.push(h, d), this);
        }),
        (this.removeHandler = function (h) {
          let d = c.indexOf(h);
          return (d !== -1 && c.splice(d, 2), this);
        }),
        (this.getHandler = function (h) {
          for (let d = 0, u = c.length; d < u; d += 2) {
            let p = c[d],
              g = c[d + 1];
            if ((p.global && (p.lastIndex = 0), p.test(h))) return g;
          }
          return null;
        }),
        (this.abort = function () {
          return (this.abortController.abort(), (this._abortController = null), this);
        }));
    }
    get abortController() {
      return (
        this._abortController || (this._abortController = new AbortController()),
        this._abortController
      );
    }
  },
  Gd = new Ko(),
  qs = class {
    constructor(e) {
      ((this.manager = e !== void 0 ? e : Gd),
        (this.crossOrigin = "anonymous"),
        (this.withCredentials = !1),
        (this.path = ""),
        (this.resourcePath = ""),
        (this.requestHeader = {}),
        (this.priority = "auto"),
        (this.cache = "default"),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    load() {}
    loadAsync(e, t) {
      let n = this;
      return new Promise(function (s, r) {
        n.load(e, s, t, r);
      });
    }
    parse() {}
    setCrossOrigin(e) {
      return ((this.crossOrigin = e), this);
    }
    setWithCredentials(e) {
      return ((this.withCredentials = e), this);
    }
    setPath(e) {
      return ((this.path = e), this);
    }
    setResourcePath(e) {
      return ((this.resourcePath = e), this);
    }
    setRequestHeader(e) {
      return ((this.requestHeader = e), this);
    }
    setPriority(e) {
      return ((this.priority = e), this);
    }
    setCache(e) {
      return ((this.cache = e), this);
    }
    abort() {
      return this;
    }
  };
qs.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var ws = new WeakMap(),
  Qo = class extends qs {
    constructor(e) {
      super(e);
    }
    load(e, t, n, s) {
      (this.path !== void 0 && (e = this.path + e), (e = this.manager.resolveURL(e)));
      let r = this,
        a = mo.get(`image:${e}`);
      if (a !== void 0) {
        if (a.complete === !0)
          (r.manager.itemStart(e),
            setTimeout(function () {
              (t && t(a), r.manager.itemEnd(e));
            }, 0));
        else {
          let d = ws.get(a);
          (d === void 0 && ((d = []), ws.set(a, d)), d.push({ onLoad: t, onError: s }));
        }
        return a;
      }
      let o = Ds("img");
      function l() {
        (h(), t && t(this));
        let d = ws.get(this) || [];
        for (let u = 0; u < d.length; u++) {
          let p = d[u];
          p.onLoad && p.onLoad(this);
        }
        (ws.delete(this), r.manager.itemEnd(e));
      }
      function c(d) {
        (h(), s && s(d), mo.remove(`image:${e}`));
        let u = ws.get(this) || [];
        for (let p = 0; p < u.length; p++) {
          let g = u[p];
          g.onError && g.onError(d);
        }
        (ws.delete(this), r.manager.itemError(e), r.manager.itemEnd(e));
      }
      function h() {
        (o.removeEventListener("load", l, !1), o.removeEventListener("error", c, !1));
      }
      return (
        o.addEventListener("load", l, !1),
        o.addEventListener("error", c, !1),
        e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin),
        mo.add(`image:${e}`, o),
        r.manager.itemStart(e),
        (o.fetchPriority = this.priority),
        (o.src = e),
        o
      );
    }
  };
var Yr = class extends qs {
    constructor(e) {
      super(e);
    }
    load(e, t, n, s) {
      let r = new Wt(),
        a = new Qo(this.manager);
      return (
        a.setPriority(this.priority),
        a.setCache(this.cache),
        a.setCrossOrigin(this.crossOrigin),
        a.setPath(this.path),
        a.load(
          e,
          function (o) {
            ((r.image = o), (r.needsUpdate = !0), t !== void 0 && t(r));
          },
          n,
          s,
        ),
        r
      );
    }
  },
  Zr = class extends Ot {
    static registerNode(e) {
      this.prototype._lightNode = e;
    }
    constructor(e, t = 1) {
      (super(), (this.isLight = !0), (this.type = "Light"), (this.color = new Ce(e)), (this.intensity = t));
    }
    copy(e, t) {
      return (super.copy(e, t), this.color.copy(e.color), (this.intensity = e.intensity), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.color = this.color.getHex()), (t.object.intensity = this.intensity), t);
    }
  },
  Jr = class extends Zr {
    constructor(e, t, n) {
      (super(e, n),
        (this.isHemisphereLight = !0),
        (this.type = "HemisphereLight"),
        this.position.copy(Ot.DEFAULT_UP),
        this.updateMatrix(),
        (this.groundColor = new Ce(t)));
    }
    copy(e, t) {
      return (super.copy(e, t), this.groundColor.copy(e.groundColor), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.groundColor = this.groundColor.getHex()), t);
    }
  },
  Hc = new et(),
  Qu = new P(),
  ju = new P(),
  jo = class {
    constructor(e) {
      ((this.camera = e),
        (this.intensity = 1),
        (this.bias = 0),
        (this.biasNode = null),
        (this.filterNode = null),
        (this.shadowNode = null),
        (this.normalBias = 0),
        (this.radius = 1),
        (this.blurSamples = 8),
        (this.mapSize = new ce(512, 512)),
        (this.mapType = tn),
        (this.map = null),
        (this.mapPass = null),
        (this.matrix = new et()),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this._frustum = new Ei()),
        (this._frameExtents = new ce(1, 1)),
        (this._viewportCount = 1),
        (this._viewports = [new rt(0, 0, 1, 1)]));
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getCamera() {
      return this.camera;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      let t = this.camera;
      (Qu.setFromMatrixPosition(e.matrixWorld),
        t.position.copy(Qu),
        ju.setFromMatrixPosition(e.target.matrixWorld),
        t.lookAt(ju),
        t.updateMatrixWorld(),
        this._updateMatrix(t, this.matrix, this._frustum));
    }
    _updateMatrix(e, t, n, s) {
      (Hc.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
        n.setFromProjectionMatrix(Hc, e.coordinateSystem, e.reversedDepth));
      let r = this._frameExtents,
        a = s ? s.z / r.x : 1,
        o = s ? s.w / r.y : 1,
        l = s ? s.x / r.x : 0,
        c = s ? s.y / r.y : 0;
      (e.coordinateSystem === Ls || e.reversedDepth
        ? t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1)
        : t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        t.multiply(Hc));
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
    }
    copy(e) {
      return (
        (this.camera = e.camera.clone()),
        (this.intensity = e.intensity),
        (this.bias = e.bias),
        (this.radius = e.radius),
        (this.autoUpdate = e.autoUpdate),
        (this.needsUpdate = e.needsUpdate),
        (this.normalBias = e.normalBias),
        (this.blurSamples = e.blurSamples),
        this.mapSize.copy(e.mapSize),
        (this.mapType = e.mapType),
        (this.biasNode = e.biasNode),
        (this.filterNode = e.filterNode),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = {};
      return (
        (e.intensity = this.intensity),
        (e.bias = this.bias),
        (e.normalBias = this.normalBias),
        (e.radius = this.radius),
        (e.autoUpdate = this.autoUpdate),
        (e.blurSamples = this.blurSamples),
        (e.mapSize = this.mapSize.toArray()),
        (e.mapType = this.mapType),
        (e.camera = this.camera.toJSON(!1).object),
        delete e.camera.matrix,
        e
      );
    }
  },
  co = new P(),
  ho = new vn(),
  kn = new P(),
  $r = class extends Ot {
    constructor() {
      (super(),
        (this.isCamera = !0),
        (this.type = "Camera"),
        (this.matrixWorldInverse = new et()),
        (this.projectionMatrix = new et()),
        (this.projectionMatrixInverse = new et()),
        (this.coordinateSystem = xn),
        (this._reversedDepth = !1));
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        this.matrixWorldInverse.copy(e.matrixWorldInverse),
        this.projectionMatrix.copy(e.projectionMatrix),
        this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
        (this.coordinateSystem = e.coordinateSystem),
        this
      );
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      (super.updateMatrixWorld(e),
        this.matrixWorld.decompose(co, ho, kn),
        kn.x === 1 && kn.y === 1 && kn.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(co, ho, kn.set(1, 1, 1)).invert());
    }
    updateWorldMatrix(e, t, n = !1) {
      let s = super.updateWorldMatrix(e, t, n);
      return (
        this.matrixWorld.decompose(co, ho, kn),
        kn.x === 1 && kn.y === 1 && kn.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(co, ho, kn.set(1, 1, 1)).invert(),
        s
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Mi = new P(),
  ed = new ce(),
  td = new ce(),
  Qt = class extends $r {
    constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
      (super(),
        (this.isPerspectiveCamera = !0),
        (this.type = "PerspectiveCamera"),
        (this.fov = e),
        (this.zoom = 1),
        (this.near = n),
        (this.far = s),
        (this.focus = 10),
        (this.aspect = t),
        (this.view = null),
        (this.filmGauge = 35),
        (this.filmOffset = 0),
        this.updateProjectionMatrix());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.fov = e.fov),
        (this.zoom = e.zoom),
        (this.near = e.near),
        (this.far = e.far),
        (this.focus = e.focus),
        (this.aspect = e.aspect),
        (this.view = e.view === null ? null : Object.assign({}, e.view)),
        (this.filmGauge = e.filmGauge),
        (this.filmOffset = e.filmOffset),
        this
      );
    }
    setFocalLength(e) {
      let t = (0.5 * this.getFilmHeight()) / e;
      ((this.fov = Us * 2 * Math.atan(t)), this.updateProjectionMatrix());
    }
    getFocalLength() {
      let e = Math.tan(Tr * 0.5 * this.fov);
      return (0.5 * this.getFilmHeight()) / e;
    }
    getEffectiveFOV() {
      return Us * 2 * Math.atan(Math.tan(Tr * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(e, t, n) {
      (Mi.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        t.set(Mi.x, Mi.y).multiplyScalar(-e / Mi.z),
        Mi.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        n.set(Mi.x, Mi.y).multiplyScalar(-e / Mi.z));
    }
    getViewSize(e, t) {
      return (this.getViewBounds(e, ed, td), t.subVectors(td, ed));
    }
    setViewOffset(e, t, n, s, r, a) {
      ((this.aspect = e / t),
        this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
        (this.view.enabled = !0),
        (this.view.fullWidth = e),
        (this.view.fullHeight = t),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = a),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let e = this.near,
        t = (e * Math.tan(Tr * 0.5 * this.fov)) / this.zoom,
        n = 2 * t,
        s = this.aspect * n,
        r = -0.5 * s,
        a = this.view;
      if (this.view !== null && this.view.enabled) {
        let l = a.fullWidth,
          c = a.fullHeight;
        ((r += (a.offsetX * s) / l), (t -= (a.offsetY * n) / c), (s *= a.width / l), (n *= a.height / c));
      }
      let o = this.filmOffset;
      (o !== 0 && (r += (e * o) / this.getFilmWidth()),
        this.projectionMatrix.makePerspective(
          r,
          r + s,
          t,
          t - n,
          e,
          this.far,
          this.coordinateSystem,
          this.reversedDepth,
        ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        (t.object.fov = this.fov),
        (t.object.zoom = this.zoom),
        (t.object.near = this.near),
        (t.object.far = this.far),
        (t.object.focus = this.focus),
        (t.object.aspect = this.aspect),
        this.view !== null && (t.object.view = Object.assign({}, this.view)),
        (t.object.filmGauge = this.filmGauge),
        (t.object.filmOffset = this.filmOffset),
        t
      );
    }
  };
var $i = class extends $r {
    constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
      (super(),
        (this.isOrthographicCamera = !0),
        (this.type = "OrthographicCamera"),
        (this.zoom = 1),
        (this.view = null),
        (this.left = e),
        (this.right = t),
        (this.top = n),
        (this.bottom = s),
        (this.near = r),
        (this.far = a),
        this.updateProjectionMatrix());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.left = e.left),
        (this.right = e.right),
        (this.top = e.top),
        (this.bottom = e.bottom),
        (this.near = e.near),
        (this.far = e.far),
        (this.zoom = e.zoom),
        (this.view = e.view === null ? null : Object.assign({}, e.view)),
        this
      );
    }
    setViewOffset(e, t, n, s, r, a) {
      (this.view === null &&
        (this.view = {
          enabled: !0,
          fullWidth: 1,
          fullHeight: 1,
          offsetX: 0,
          offsetY: 0,
          width: 1,
          height: 1,
        }),
        (this.view.enabled = !0),
        (this.view.fullWidth = e),
        (this.view.fullHeight = t),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = a),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let e = (this.right - this.left) / (2 * this.zoom),
        t = (this.top - this.bottom) / (2 * this.zoom),
        n = (this.right + this.left) / 2,
        s = (this.top + this.bottom) / 2,
        r = n - e,
        a = n + e,
        o = s + t,
        l = s - t;
      if (this.view !== null && this.view.enabled) {
        let c = (this.right - this.left) / this.view.fullWidth / this.zoom,
          h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        ((r += c * this.view.offsetX),
          (a = r + c * this.view.width),
          (o -= h * this.view.offsetY),
          (l = o - h * this.view.height));
      }
      (this.projectionMatrix.makeOrthographic(
        r,
        a,
        o,
        l,
        this.near,
        this.far,
        this.coordinateSystem,
        this.reversedDepth,
      ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        (t.object.zoom = this.zoom),
        (t.object.left = this.left),
        (t.object.right = this.right),
        (t.object.top = this.top),
        (t.object.bottom = this.bottom),
        (t.object.near = this.near),
        (t.object.far = this.far),
        this.view !== null && (t.object.view = Object.assign({}, this.view)),
        t
      );
    }
  },
  Zc = class extends jo {
    constructor() {
      (super(new $i(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
    }
  },
  Ki = class extends Zr {
    constructor(e, t) {
      (super(e, t),
        (this.isDirectionalLight = !0),
        (this.type = "DirectionalLight"),
        this.position.copy(Ot.DEFAULT_UP),
        this.updateMatrix(),
        (this.target = new Ot()),
        (this.shadow = new Zc()));
    }
    dispose() {
      (super.dispose(), this.shadow.dispose());
    }
    copy(e, t) {
      return (super.copy(e, t), (this.target = e.target.clone()), (this.shadow = e.shadow.clone()), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.shadow = this.shadow.toJSON()), (t.object.target = this.target.uuid), t);
    }
  };
var As = -90,
  Rs = 1,
  Ys = class extends Ot {
    constructor(e, t, n) {
      (super(),
        (this.type = "CubeCamera"),
        (this.renderTarget = n),
        (this.coordinateSystem = null),
        (this.activeMipmapLevel = 0));
      let s = new Qt(As, Rs, e, t);
      ((s.layers = this.layers), this.add(s));
      let r = new Qt(As, Rs, e, t);
      ((r.layers = this.layers), this.add(r));
      let a = new Qt(As, Rs, e, t);
      ((a.layers = this.layers), this.add(a));
      let o = new Qt(As, Rs, e, t);
      ((o.layers = this.layers), this.add(o));
      let l = new Qt(As, Rs, e, t);
      ((l.layers = this.layers), this.add(l));
      let c = new Qt(As, Rs, e, t);
      ((c.layers = this.layers), this.add(c));
    }
    updateCoordinateSystem() {
      let e = this.coordinateSystem,
        t = this.children.concat(),
        [n, s, r, a, o, l] = t;
      for (let c of t) this.remove(c);
      if (e === xn)
        (n.up.set(0, 1, 0),
          n.lookAt(1, 0, 0),
          s.up.set(0, 1, 0),
          s.lookAt(-1, 0, 0),
          r.up.set(0, 0, -1),
          r.lookAt(0, 1, 0),
          a.up.set(0, 0, 1),
          a.lookAt(0, -1, 0),
          o.up.set(0, 1, 0),
          o.lookAt(0, 0, 1),
          l.up.set(0, 1, 0),
          l.lookAt(0, 0, -1));
      else if (e === Ls)
        (n.up.set(0, -1, 0),
          n.lookAt(-1, 0, 0),
          s.up.set(0, -1, 0),
          s.lookAt(1, 0, 0),
          r.up.set(0, 0, 1),
          r.lookAt(0, 1, 0),
          a.up.set(0, 0, -1),
          a.lookAt(0, -1, 0),
          o.up.set(0, -1, 0),
          o.lookAt(0, 0, 1),
          l.up.set(0, -1, 0),
          l.lookAt(0, 0, -1));
      else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
      for (let c of t) (this.add(c), c.updateMatrixWorld());
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: n, activeMipmapLevel: s } = this;
      this.coordinateSystem !== e.coordinateSystem &&
        ((this.coordinateSystem = e.coordinateSystem), this.updateCoordinateSystem());
      let [r, a, o, l, c, h] = this.children,
        d = e.getRenderTarget(),
        u = e.getActiveCubeFace(),
        p = e.getActiveMipmapLevel(),
        g = e.xr.enabled;
      e.xr.enabled = !1;
      let x = n.texture.mipmapsAutoUpdate;
      n.texture.mipmapsAutoUpdate = !1;
      let m = !1;
      (e.isWebGLRenderer === !0 ? (m = e.state.buffers.depth.getReversed()) : (m = e.reversedDepthBuffer),
        e.setRenderTarget(n, 0, s),
        m && e.autoClear === !1 && e.clearDepth(),
        e.render(t, r),
        e.setRenderTarget(n, 1, s),
        m && e.autoClear === !1 && e.clearDepth(),
        e.render(t, a),
        e.setRenderTarget(n, 2, s),
        m && e.autoClear === !1 && e.clearDepth(),
        e.render(t, o),
        e.setRenderTarget(n, 3, s),
        m && e.autoClear === !1 && e.clearDepth(),
        e.render(t, l),
        e.setRenderTarget(n, 4, s),
        m && e.autoClear === !1 && e.clearDepth(),
        e.render(t, c),
        (n.texture.mipmapsAutoUpdate = x),
        e.setRenderTarget(n, 5, s),
        m && e.autoClear === !1 && e.clearDepth(),
        e.render(t, h),
        e.setRenderTarget(d, u, p),
        (e.xr.enabled = g),
        (n.texture.needsPMREMUpdate = !0));
    }
  },
  el = class extends Qt {
    constructor(e = []) {
      (super(),
        (this.isArrayCamera = !0),
        (this.isMultiViewCamera = !1),
        (this.cameras = e),
        (this.perCameraFrustumCulled = !1));
    }
  },
  Qi = class {
    constructor() {
      ((this._previousTime = 0),
        (this._currentTime = 0),
        (this._startTime = performance.now()),
        (this._delta = 0),
        (this._elapsed = 0),
        (this._timescale = 1),
        (this._document = null),
        (this._pageVisibilityHandler = null));
    }
    connect(e) {
      ((this._document = e),
        e.hidden !== void 0 &&
          ((this._pageVisibilityHandler = Kp.bind(this)),
          e.addEventListener("visibilitychange", this._pageVisibilityHandler, !1)));
    }
    disconnect() {
      (this._pageVisibilityHandler !== null &&
        (this._document.removeEventListener("visibilitychange", this._pageVisibilityHandler),
        (this._pageVisibilityHandler = null)),
        (this._document = null));
    }
    getDelta() {
      return this._delta / 1e3;
    }
    getElapsed() {
      return this._elapsed / 1e3;
    }
    getTimescale() {
      return this._timescale;
    }
    setTimescale(e) {
      return ((this._timescale = e), this);
    }
    reset() {
      return ((this._currentTime = performance.now() - this._startTime), this);
    }
    dispose() {
      this.disconnect();
    }
    update(e) {
      return (
        this._pageVisibilityHandler !== null && this._document.hidden === !0
          ? (this._delta = 0)
          : ((this._previousTime = this._currentTime),
            (this._currentTime = (e !== void 0 ? e : performance.now()) - this._startTime),
            (this._delta = (this._currentTime - this._previousTime) * this._timescale),
            (this._elapsed += this._delta)),
        this
      );
    }
  };
function Kp() {
  this._document.hidden === !1 && this.reset();
}
var Sh = "\\[\\]\\.:\\/",
  Qp = new RegExp("[" + Sh + "]", "g"),
  bh = "[^" + Sh + "]",
  jp = "[^" + Sh.replace("\\.", "") + "]",
  em = /((?:WC+[\/:])*)/.source.replace("WC", bh),
  tm = /(WCOD+)?/.source.replace("WCOD", jp),
  nm = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", bh),
  im = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", bh),
  sm = new RegExp("^" + em + tm + nm + im + "$"),
  rm = ["material", "materials", "bones", "map"],
  uo = ["__proto__", "constructor", "prototype"],
  Jc = class {
    constructor(e, t, n) {
      let s = n || lt.parseTrackName(t);
      ((this._targetGroup = e), (this._bindings = e.subscribe_(t, s)));
    }
    getValue(e, t) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_,
        s = this._bindings[n];
      s !== void 0 && s.getValue(e, t);
    }
    setValue(e, t) {
      let n = this._bindings;
      for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(e, t);
    }
    bind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
    }
    unbind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
    }
  },
  lt = class i {
    constructor(e, t, n) {
      ((this.path = t),
        (this.parsedPath = n || i.parseTrackName(t)),
        (this.node = i.findNode(e, this.parsedPath.nodeName)),
        (this.rootNode = e),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
    static create(e, t, n) {
      return e && e.isAnimationObjectGroup ? new i.Composite(e, t, n) : new i(e, t, n);
    }
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, "_").replace(Qp, "");
    }
    static parseTrackName(e) {
      let t = sm.exec(e);
      if (t === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
      let n = {
          nodeName: t[2],
          objectName: t[3],
          objectIndex: t[4],
          propertyName: t[5],
          propertyIndex: t[6],
        },
        s = n.nodeName && n.nodeName.lastIndexOf(".");
      if (s !== void 0 && s !== -1) {
        let r = n.nodeName.substring(s + 1);
        rm.indexOf(r) !== -1 && ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
      }
      if (n.propertyName === null || n.propertyName.length === 0)
        throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
      return n;
    }
    static findNode(e, t) {
      if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
      if (e.skeleton) {
        let n = e.skeleton.getBoneByName(t);
        if (n !== void 0) return n;
      }
      if (e.children) {
        let n = function (r) {
            for (let a = 0; a < r.length; a++) {
              let o = r[a];
              if (o.name === t || o.uuid === t) return o;
              let l = n(o.children);
              if (l) return l;
            }
            return null;
          },
          s = n(e.children);
        if (s) return s;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(e, t) {
      e[t] = this.targetObject[this.propertyName];
    }
    _getValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
    }
    _getValue_arrayElement(e, t) {
      e[t] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, t) {
      this.resolvedProperty.toArray(e, t);
    }
    _setValue_direct(e, t) {
      this.targetObject[this.propertyName] = e[t];
    }
    _setValue_direct_setNeedsUpdate(e, t) {
      ((this.targetObject[this.propertyName] = e[t]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
      ((this.targetObject[this.propertyName] = e[t]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
    }
    _setValue_array_setNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t];
    }
    _setValue_arrayElement_setNeedsUpdate(e, t) {
      ((this.resolvedProperty[this.propertyIndex] = e[t]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
      ((this.resolvedProperty[this.propertyIndex] = e[t]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_fromArray(e, t) {
      this.resolvedProperty.fromArray(e, t);
    }
    _setValue_fromArray_setNeedsUpdate(e, t) {
      (this.resolvedProperty.fromArray(e, t), (this.targetObject.needsUpdate = !0));
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
      (this.resolvedProperty.fromArray(e, t), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _getValue_unbound(e, t) {
      (this.bind(), this.getValue(e, t));
    }
    _setValue_unbound(e, t) {
      (this.bind(), this.setValue(e, t));
    }
    bind() {
      let e = this.node,
        t = this.parsedPath,
        n = t.objectName,
        s = t.propertyName,
        r = t.propertyIndex;
      if (
        (e || ((e = i.findNode(this.rootNode, t.nodeName)), (this.node = e)),
        (this.getValue = this._getValue_unavailable),
        (this.setValue = this._setValue_unavailable),
        !e)
      ) {
        Pe("PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (uo.includes(n) || uo.includes(t.objectIndex) || uo.includes(s) || uo.includes(r)) {
        Le("PropertyBinding: Can not bind to unsafe property for track: " + this.path + ".");
        return;
      }
      if (n) {
        let c = t.objectIndex;
        switch (n) {
          case "materials":
            if (!e.material) {
              Le("PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.materials) {
              Le(
                "PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                this,
              );
              return;
            }
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) {
              Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            e = e.skeleton.bones;
            for (let h = 0; h < e.length; h++)
              if (e[h].name === c) {
                c = h;
                break;
              }
            break;
          case "map":
            if ("map" in e) {
              e = e.map;
              break;
            }
            if (!e.material) {
              Le("PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.map) {
              Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            e = e.material.map;
            break;
          default:
            if (e[n] === void 0) {
              Le("PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            e = e[n];
        }
        if (c !== void 0) {
          if (e[c] === void 0) {
            Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
            return;
          }
          e = e[c];
        }
      }
      let a = e[s];
      if (a === void 0) {
        let c = t.nodeName;
        Le(
          "PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.",
          e,
        );
        return;
      }
      let o = this.Versioning.None;
      ((this.targetObject = e),
        e.isMaterial === !0
          ? (o = this.Versioning.NeedsUpdate)
          : e.isObject3D === !0 && (o = this.Versioning.MatrixWorldNeedsUpdate));
      let l = this.BindingType.Direct;
      if (r !== void 0) {
        if (s === "morphTargetInfluences") {
          if (!e.geometry) {
            Le(
              "PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
              this,
            );
            return;
          }
          if (!e.geometry.morphAttributes) {
            Le(
              "PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
              this,
            );
            return;
          }
          e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
        }
        if (a[r] === void 0) {
          Le(
            "PropertyBinding: Trying to update property index for track: " +
              this.path +
              " but it wasn't found.",
            e,
          );
          return;
        }
        ((l = this.BindingType.ArrayElement), (this.resolvedProperty = a), (this.propertyIndex = r));
      } else
        a.fromArray !== void 0 && a.toArray !== void 0
          ? ((l = this.BindingType.HasFromToArray), (this.resolvedProperty = a))
          : Array.isArray(a)
            ? ((l = this.BindingType.EntireArray), (this.resolvedProperty = a))
            : (this.propertyName = s);
      ((this.getValue = this.GetterByBindingType[l]),
        (this.setValue = this.SetterByBindingTypeAndVersioning[l][o]));
    }
    unbind() {
      ((this.node = null),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
  };
lt.Composite = Jc;
lt.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
lt.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
lt.prototype.GetterByBindingType = [
  lt.prototype._getValue_direct,
  lt.prototype._getValue_array,
  lt.prototype._getValue_arrayElement,
  lt.prototype._getValue_toArray,
];
lt.prototype.SetterByBindingTypeAndVersioning = [
  [
    lt.prototype._setValue_direct,
    lt.prototype._setValue_direct_setNeedsUpdate,
    lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    lt.prototype._setValue_array,
    lt.prototype._setValue_array_setNeedsUpdate,
    lt.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    lt.prototype._setValue_arrayElement,
    lt.prototype._setValue_arrayElement_setNeedsUpdate,
    lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    lt.prototype._setValue_fromArray,
    lt.prototype._setValue_fromArray_setNeedsUpdate,
    lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
var uv = new Float32Array(1);
var $c = class {
  static {
    this.prototype.isMatrix2 = !0;
  }
  constructor(e, t, n, s) {
    ((this.elements = [1, 0, 0, 1]), e !== void 0 && this.set(e, t, n, s));
  }
  identity() {
    return (this.set(1, 0, 0, 1), this);
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
    return this;
  }
  set(e, t, n, s) {
    let r = this.elements;
    return ((r[0] = e), (r[2] = t), (r[1] = n), (r[3] = s), this);
  }
};
function Th(i, e, t, n) {
  let s = am(n);
  switch (t) {
    case ch:
      return i * e;
    case uh:
      return ((i * e) / s.components) * s.byteLength;
    case rl:
      return ((i * e) / s.components) * s.byteLength;
    case Ni:
      return ((i * e * 2) / s.components) * s.byteLength;
    case al:
      return ((i * e * 2) / s.components) * s.byteLength;
    case hh:
      return ((i * e * 3) / s.components) * s.byteLength;
    case Fn:
      return ((i * e * 4) / s.components) * s.byteLength;
    case ol:
      return ((i * e * 4) / s.components) * s.byteLength;
    case ra:
    case aa:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case oa:
    case la:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case cl:
    case ul:
      return (Math.max(i, 16) * Math.max(e, 8)) / 4;
    case ll:
    case hl:
      return (Math.max(i, 8) * Math.max(e, 8)) / 2;
    case dl:
    case fl:
    case ml:
    case gl:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case pl:
    case ca:
    case _l:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case xl:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case vl:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case yl:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Ml:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Sl:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case bl:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Tl:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case El:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case wl:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Al:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Rl:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Cl:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Pl:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Il:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Ll:
    case Dl:
    case Nl:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case Ul:
    case Fl:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case ha:
    case Ol:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function am(i) {
  switch (i) {
    case tn:
    case rh:
      return { byteLength: 1, components: 1 };
    case $s:
    case ah:
    case Rt:
      return { byteLength: 2, components: 1 };
    case il:
    case sl:
      return { byteLength: 2, components: 4 };
    case Un:
    case nl:
    case Mn:
      return { byteLength: 4, components: 1 };
    case oh:
    case lh:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } }));
typeof window < "u" &&
  (window.__THREE__
    ? Pe("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = "188"));
function hf() {
  let i = null,
    e = !1,
    t = null,
    n = null;
  function s(r, a) {
    ((n = i.requestAnimationFrame(s)), t(r, a));
  }
  return {
    start: function () {
      e !== !0 && t !== null && i !== null && ((n = i.requestAnimationFrame(s)), (e = !0));
    },
    stop: function () {
      (i !== null && i.cancelAnimationFrame(n), (e = !1));
    },
    setAnimationLoop: function (r) {
      t = r;
    },
    setContext: function (r) {
      i = r;
    },
  };
}
function lm(i) {
  let e = new WeakMap();
  function t(l, c) {
    let h = l.array,
      d = l.usage,
      u = h.byteLength,
      p = i.createBuffer();
    (i.bindBuffer(c, p), i.bufferData(c, h, d), l.onUploadCallback());
    let g;
    if (h instanceof Float32Array) g = i.FLOAT;
    else if (typeof Float16Array < "u" && h instanceof Float16Array) g = i.HALF_FLOAT;
    else if (h instanceof Uint16Array) g = i.UNSIGNED_SHORT;
    else if (h instanceof Int16Array) g = i.SHORT;
    else if (h instanceof Uint32Array) g = i.UNSIGNED_INT;
    else if (h instanceof Int32Array) g = i.INT;
    else if (h instanceof Int8Array) g = i.BYTE;
    else if (h instanceof Uint8Array) g = i.UNSIGNED_BYTE;
    else if (h instanceof Uint8ClampedArray) g = i.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
    return { buffer: p, type: g, bytesPerElement: h.BYTES_PER_ELEMENT, version: l.version, size: u };
  }
  function n(l, c, h) {
    let d = c.array,
      u = c.updateRanges;
    if ((i.bindBuffer(h, l), u.length === 0)) i.bufferSubData(h, 0, d);
    else {
      u.sort(s);
      let p = 0;
      for (let g = 1; g < u.length; g++) {
        let x = u[p],
          m = u[g];
        m.start <= x.start + x.count + 1
          ? (x.count = Math.max(x.count, m.start + m.count - x.start))
          : (++p, (u[p] = m));
      }
      u.length = p + 1;
      for (let g = 0, x = u.length; g < x; g++) {
        let m = u[g];
        i.bufferSubData(h, m.start * d.BYTES_PER_ELEMENT, d, m.start, m.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(l, c) {
    return l.start - c.start;
  }
  function r(l) {
    return (l.isInterleavedBufferAttribute && (l = l.data), e.get(l));
  }
  function a(l) {
    l.isInterleavedBufferAttribute && (l = l.data);
    let c = e.get(l);
    c && (i.deleteBuffer(c.buffer), e.delete(l));
  }
  function o(l, c) {
    if ((l.isInterleavedBufferAttribute && (l = l.data), l.isGLBufferAttribute)) {
      let d = e.get(l);
      (!d || d.version < l.version) &&
        e.set(l, { buffer: l.buffer, type: l.type, bytesPerElement: l.elementSize, version: l.version });
      return;
    }
    let h = e.get(l);
    if (h === void 0) e.set(l, t(l, c));
    else if (h.version < l.version) {
      if (h.size !== l.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (n(h.buffer, l, c), (h.version = l.version));
    }
  }
  return { get: r, remove: a, update: o };
}
var cm = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  hm = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  um = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  dm = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  fm = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  pm = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  mm = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,
  gm = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  _m = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,
  xm = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  vm = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  ym = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  Mm = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  Sm = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  bm = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  Tm = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  Em = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  wm = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  Am = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  Rm = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,
  Cm = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,
  Pm = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,
  Im = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,
  Lm = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  Dm = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,
  Nm = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  Um = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  Fm = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  Om = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  Bm = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  zm = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  km = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,
  Gm = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,
  Hm = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  Vm = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  Wm = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  Xm = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  qm = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  Ym = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  Zm = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  Jm = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  $m = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  Km = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  Qm = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  jm = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,
  eg = `#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,
  tg = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  ng = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  ig = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  sg = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  rg = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  ag = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,
  og = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  lg = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  cg = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  hg = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,
  ug = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  dg = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  fg = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  pg = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  mg = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  gg = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  _g = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  xg = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  vg = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  yg = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  Mg = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  Sg = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  bg = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Tg = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  Eg = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  wg = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  Ag = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  Rg = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Cg = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Pg = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,
  Ig = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  Lg = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  Dg = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  Ng = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  Ug = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  Fg = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  Og = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,
  Bg = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  zg = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  kg = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  Gg = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Hg = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  Vg = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  Wg = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,
  Xg = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  qg = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  Yg = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  Zg = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  Jg = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  $g = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  Kg = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  Qg = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  jg = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  e0 = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  t0 = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  n0 = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  i0 = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  s0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  r0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  a0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  o0 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  l0 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  c0 = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  h0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  u0 = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  d0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  f0 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  p0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  m0 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  g0 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  _0 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,
  x0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  v0 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  y0 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  M0 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  S0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  b0 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  T0 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  E0 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  w0 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  A0 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  R0 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  C0 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  P0 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  I0 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  L0 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  D0 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  N0 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  U0 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  F0 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  O0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  B0 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  z0 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  k0 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  G0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  He = {
    alphahash_fragment: cm,
    alphahash_pars_fragment: hm,
    alphamap_fragment: um,
    alphamap_pars_fragment: dm,
    alphatest_fragment: fm,
    alphatest_pars_fragment: pm,
    aomap_fragment: mm,
    aomap_pars_fragment: gm,
    batching_pars_vertex: _m,
    batching_vertex: xm,
    begin_vertex: vm,
    beginnormal_vertex: ym,
    bsdfs: Mm,
    iridescence_fragment: Sm,
    bumpmap_pars_fragment: bm,
    clipping_planes_fragment: Tm,
    clipping_planes_pars_fragment: Em,
    clipping_planes_pars_vertex: wm,
    clipping_planes_vertex: Am,
    color_fragment: Rm,
    color_pars_fragment: Cm,
    color_pars_vertex: Pm,
    color_vertex: Im,
    common: Lm,
    defaultnormal_vertex: Dm,
    displacementmap_pars_vertex: Nm,
    displacementmap_vertex: Um,
    emissivemap_fragment: Fm,
    emissivemap_pars_fragment: Om,
    colorspace_fragment: Bm,
    colorspace_pars_fragment: zm,
    envmap_fragment: km,
    envmap_common_pars_fragment: Gm,
    envmap_pars_fragment: Hm,
    envmap_pars_vertex: Vm,
    envmap_physical_pars_fragment: eg,
    envmap_vertex: Wm,
    fog_vertex: Xm,
    fog_pars_vertex: qm,
    fog_fragment: Ym,
    fog_pars_fragment: Zm,
    gradientmap_pars_fragment: Jm,
    lightmap_pars_fragment: $m,
    lights_lambert_fragment: Km,
    lights_lambert_pars_fragment: Qm,
    lights_pars_begin: jm,
    lights_toon_fragment: tg,
    lights_toon_pars_fragment: ng,
    lights_phong_fragment: ig,
    lights_phong_pars_fragment: sg,
    lights_physical_fragment: rg,
    lights_physical_pars_fragment: ag,
    lights_fragment_begin: og,
    lights_fragment_maps: lg,
    lights_fragment_end: cg,
    lightprobes_pars_fragment: hg,
    logdepthbuf_fragment: ug,
    logdepthbuf_pars_fragment: dg,
    logdepthbuf_pars_vertex: fg,
    logdepthbuf_vertex: pg,
    map_fragment: mg,
    map_pars_fragment: gg,
    map_particle_fragment: _g,
    map_particle_pars_fragment: xg,
    metalnessmap_fragment: vg,
    metalnessmap_pars_fragment: yg,
    morphinstance_vertex: Mg,
    morphcolor_vertex: Sg,
    morphnormal_vertex: bg,
    morphtarget_pars_vertex: Tg,
    morphtarget_vertex: Eg,
    normal_fragment_begin: wg,
    normal_fragment_maps: Ag,
    normal_pars_fragment: Rg,
    normal_pars_vertex: Cg,
    normal_vertex: Pg,
    normalmap_pars_fragment: Ig,
    clearcoat_normal_fragment_begin: Lg,
    clearcoat_normal_fragment_maps: Dg,
    clearcoat_pars_fragment: Ng,
    iridescence_pars_fragment: Ug,
    opaque_fragment: Fg,
    packing: Og,
    premultiplied_alpha_fragment: Bg,
    project_vertex: zg,
    dithering_fragment: kg,
    dithering_pars_fragment: Gg,
    roughnessmap_fragment: Hg,
    roughnessmap_pars_fragment: Vg,
    shadowmap_pars_fragment: Wg,
    shadowmap_pars_vertex: Xg,
    shadowmap_vertex: qg,
    shadowmask_pars_fragment: Yg,
    skinbase_vertex: Zg,
    skinning_pars_vertex: Jg,
    skinning_vertex: $g,
    skinnormal_vertex: Kg,
    specularmap_fragment: Qg,
    specularmap_pars_fragment: jg,
    tonemapping_fragment: e0,
    tonemapping_pars_fragment: t0,
    transmission_fragment: n0,
    transmission_pars_fragment: i0,
    uv_pars_fragment: s0,
    uv_pars_vertex: r0,
    uv_vertex: a0,
    worldpos_vertex: o0,
    background_vert: l0,
    background_frag: c0,
    backgroundCube_vert: h0,
    backgroundCube_frag: u0,
    cube_vert: d0,
    cube_frag: f0,
    depth_vert: p0,
    depth_frag: m0,
    distance_vert: g0,
    distance_frag: _0,
    equirect_vert: x0,
    equirect_frag: v0,
    linedashed_vert: y0,
    linedashed_frag: M0,
    meshbasic_vert: S0,
    meshbasic_frag: b0,
    meshlambert_vert: T0,
    meshlambert_frag: E0,
    meshmatcap_vert: w0,
    meshmatcap_frag: A0,
    meshnormal_vert: R0,
    meshnormal_frag: C0,
    meshphong_vert: P0,
    meshphong_frag: I0,
    meshphysical_vert: L0,
    meshphysical_frag: D0,
    meshtoon_vert: N0,
    meshtoon_frag: U0,
    points_vert: F0,
    points_frag: O0,
    shadow_vert: B0,
    shadow_frag: z0,
    sprite_vert: k0,
    sprite_frag: G0,
  },
  pa = class extends Mt {
    constructor(e = 1, t = {}) {
      (super(e, e, t), (this.isWebGLCubeRenderTarget = !0));
      let n = { width: e, height: e, depth: 1 },
        s = [n, n, n, n, n, n];
      ((this.texture = new Br(s)), this._setTextureOptions(t), (this.texture.isRenderTargetTexture = !0));
    }
    fromEquirectangularTexture(e, t) {
      ((this.texture.type = t.type),
        (this.texture.colorSpace = t.colorSpace),
        (this.texture.generateMipmaps = t.generateMipmaps),
        (this.texture.minFilter = t.minFilter),
        (this.texture.magFilter = t.magFilter));
      let n = {
          uniforms: { tEquirect: { value: null } },
          vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
          fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
        },
        s = new oi(5, 5, 5),
        r = new nt({
          name: "CubemapFromEquirect",
          uniforms: ss(n.uniforms),
          vertexShader: n.vertexShader,
          fragmentShader: n.fragmentShader,
          side: Et,
          blending: li,
        });
      r.uniforms.tEquirect.value = t;
      let a = new $e(s, r),
        o = t.minFilter;
      return (
        t.minFilter === ns && (t.minFilter = jt),
        new Ys(1, 10, this).update(e, a),
        (t.minFilter = o),
        a.geometry.dispose(),
        a.material.dispose(),
        this
      );
    }
    clear(e, t = !0, n = !0, s = !0) {
      let r = e.getRenderTarget();
      for (let a = 0; a < 6; a++) (e.setRenderTarget(this, a), e.clear(t, n, s));
      e.setRenderTarget(r);
    }
  },
  Vl = class {
    constructor(e, t) {
      ((this._renderer = e),
        (this._name = t),
        (this._cubeCamera = new Ys(1, 10, null)),
        (this._boxMesh = new $e(new oi(5, 5, 5), null)),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null));
    }
    fromTexture(e, t) {
      let n;
      return (
        e.mapping === ci || e.mapping === Di
          ? (this._cubemapMaterial === null && (this._cubemapMaterial = Vd(this._name)),
            (n = this._cubemapMaterial),
            (n.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1))
          : (this._equirectMaterial === null && (this._equirectMaterial = Hd(this._name)),
            (n = this._equirectMaterial)),
        (n.uniforms.envMap.value = e),
        this.render(t, 0, n),
        t
      );
    }
    render(e, t, n) {
      let s = this._boxMesh,
        r = this._cubeCamera;
      ((s.material = n), (r.renderTarget = e), (r.activeMipmapLevel = t));
      let a = e.width >> t;
      (e.viewport.set(0, 0, a, a), r.update(this._renderer, s), e.viewport.set(0, 0, e.width, e.height));
    }
    compileCubemapShader() {
      this._cubemapMaterial === null &&
        ((this._cubemapMaterial = Vd(this._name)), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null &&
        ((this._equirectMaterial = Hd(this._name)), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      (this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose(),
        this._boxMesh.geometry.dispose());
    }
    _compileMaterial(e) {
      ((this._boxMesh.material = e), this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]));
    }
  };
function Wl(i, e, t) {
  return new pa(i, { minFilter: ns, generateMipmaps: e, type: Rt, colorSpace: Cr, depthBuffer: t });
}
function js(i, e, t) {
  return new nt({
    name: i,
    uniforms: e,
    vertexShader: He.cube_vert,
    fragmentShader: t,
    side: Et,
    blending: li,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Hd(i) {
  return js(
    i + "EquirectangularToCubemap",
    { envMap: { value: null } },
    `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`,
  );
}
function Vd(i) {
  return js(
    i + "CubemapToCubemap",
    { envMap: { value: null }, flipEnvMap: { value: -1 } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`,
  );
}
var H0 = 256,
  Wd = 256,
  V0 = 512,
  Ah = class {
    constructor(e) {
      ((this._cubeMapGenerator = new Vl(e, "BackgroundBlur")),
        (this._sourceTarget = null),
        (this._blurMaterial = null));
    }
    fromTexture(e, t, n = null) {
      let s = t * 9 - 1,
        r = (s < 0 ? Math.max(s + 1, 0) : Math.pow(2, s)) / 64,
        a = Math.min(Math.max(ua(6 / r), 16), H0),
        o = Math.min(2 * a, Wd),
        l = 2 / o,
        c = 2 / a,
        h = Math.max(Math.sqrt(Math.max(r * r - (c * c) / 3 - (l * l) / 6, 0)), 0.25 * c);
      (n !== null && n.width !== a && (n.dispose(), (n = null)),
        n === null && ((n = Wl(a, !1, !1)), (n.texture.minFilter = jt)));
      let d = this._getSourceTarget(e);
      this._blurMaterial === null && (this._blurMaterial = W0());
      let u = this._blurMaterial.uniforms;
      return (
        (u.envMap.value = d.texture),
        (u.falloff.value = -0.5 / (h * h)),
        (u.level.value = Math.log2(d.width / o)),
        (u.sourceSize.value = o),
        (u.radius.value = a > 16 ? Math.ceil((4 * h) / l) : 0),
        this._cubeMapGenerator.render(n, 0, this._blurMaterial),
        n
      );
    }
    dispose() {
      (this._sourceTarget !== null && this._sourceTarget.dispose(),
        this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._cubeMapGenerator.dispose());
    }
    _getSourceTarget(e) {
      let t = e.image,
        s = e.mapping === ci || e.mapping === Di ? t[0].width || t[0].image.width : t.width / 8,
        r = Math.min(Math.max(ua(s), Wd), V0);
      return (
        this._sourceTarget !== null &&
          this._sourceTarget.width !== r &&
          (this._sourceTarget.dispose(), (this._sourceTarget = null)),
        this._sourceTarget === null && (this._sourceTarget = Wl(r, !0, !1)),
        this._cubeMapGenerator.fromTexture(e, this._sourceTarget),
        this._sourceTarget
      );
    }
  };
function W0() {
  return js(
    "BackgroundBlur",
    {
      envMap: { value: null },
      falloff: { value: 0 },
      level: { value: 0 },
      sourceSize: { value: 0 },
      radius: { value: 0 },
    },
    `

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`,
  );
}
var fe = {
    common: {
      diffuse: { value: new Ce(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new Oe() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Oe() },
      alphaTest: { value: 0 },
    },
    specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Oe() } },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new Oe() },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
      dfgLUT: { value: null },
    },
    aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Oe() } },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new Oe() },
    },
    bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Oe() }, bumpScale: { value: 1 } },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new Oe() },
      normalScale: { value: new ce(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new Oe() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Oe() } },
    metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Oe() } },
    roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Oe() } },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new Ce(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      sunLights: { value: [], properties: { direction: {}, color: {} } },
      sunLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      sunShadowMatrix: { value: [] },
      sunShadowCascade: { value: [] },
      directionalLights: { value: [], properties: { direction: {}, color: {} } },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
      rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
      ltc_1: { value: null },
      ltc_2: { value: null },
      probesSH: { value: [] },
      probesMin: { value: [] },
      probesMax: { value: [] },
      probesResolution: { value: [] },
      probesIntensity: { value: [] },
    },
    points: {
      diffuse: { value: new Ce(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Oe() },
      alphaTest: { value: 0 },
      uvTransform: { value: new Oe() },
    },
    sprite: {
      diffuse: { value: new Ce(16777215) },
      opacity: { value: 1 },
      center: { value: new ce(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new Oe() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Oe() },
      alphaTest: { value: 0 },
    },
  },
  $n = {
    basic: {
      uniforms: Yt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.fog]),
      vertexShader: He.meshbasic_vert,
      fragmentShader: He.meshbasic_frag,
    },
    lambert: {
      uniforms: Yt([
        fe.common,
        fe.specularmap,
        fe.envmap,
        fe.aomap,
        fe.lightmap,
        fe.emissivemap,
        fe.bumpmap,
        fe.normalmap,
        fe.displacementmap,
        fe.fog,
        fe.lights,
        { emissive: { value: new Ce(0) }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: He.meshlambert_vert,
      fragmentShader: He.meshlambert_frag,
    },
    phong: {
      uniforms: Yt([
        fe.common,
        fe.specularmap,
        fe.envmap,
        fe.aomap,
        fe.lightmap,
        fe.emissivemap,
        fe.bumpmap,
        fe.normalmap,
        fe.displacementmap,
        fe.fog,
        fe.lights,
        {
          emissive: { value: new Ce(0) },
          specular: { value: new Ce(1118481) },
          shininess: { value: 30 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: He.meshphong_vert,
      fragmentShader: He.meshphong_frag,
    },
    standard: {
      uniforms: Yt([
        fe.common,
        fe.envmap,
        fe.aomap,
        fe.lightmap,
        fe.emissivemap,
        fe.bumpmap,
        fe.normalmap,
        fe.displacementmap,
        fe.roughnessmap,
        fe.metalnessmap,
        fe.fog,
        fe.lights,
        {
          emissive: { value: new Ce(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: He.meshphysical_vert,
      fragmentShader: He.meshphysical_frag,
    },
    toon: {
      uniforms: Yt([
        fe.common,
        fe.aomap,
        fe.lightmap,
        fe.emissivemap,
        fe.bumpmap,
        fe.normalmap,
        fe.displacementmap,
        fe.gradientmap,
        fe.fog,
        fe.lights,
        { emissive: { value: new Ce(0) } },
      ]),
      vertexShader: He.meshtoon_vert,
      fragmentShader: He.meshtoon_frag,
    },
    matcap: {
      uniforms: Yt([
        fe.common,
        fe.bumpmap,
        fe.normalmap,
        fe.displacementmap,
        fe.fog,
        { matcap: { value: null } },
      ]),
      vertexShader: He.meshmatcap_vert,
      fragmentShader: He.meshmatcap_frag,
    },
    points: {
      uniforms: Yt([fe.points, fe.fog]),
      vertexShader: He.points_vert,
      fragmentShader: He.points_frag,
    },
    dashed: {
      uniforms: Yt([
        fe.common,
        fe.fog,
        { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } },
      ]),
      vertexShader: He.linedashed_vert,
      fragmentShader: He.linedashed_frag,
    },
    depth: {
      uniforms: Yt([fe.common, fe.displacementmap]),
      vertexShader: He.depth_vert,
      fragmentShader: He.depth_frag,
    },
    normal: {
      uniforms: Yt([fe.common, fe.bumpmap, fe.normalmap, fe.displacementmap, { opacity: { value: 1 } }]),
      vertexShader: He.meshnormal_vert,
      fragmentShader: He.meshnormal_frag,
    },
    sprite: {
      uniforms: Yt([fe.sprite, fe.fog]),
      vertexShader: He.sprite_vert,
      fragmentShader: He.sprite_frag,
    },
    background: {
      uniforms: { uvTransform: { value: new Oe() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
      vertexShader: He.background_vert,
      fragmentShader: He.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new Oe() },
      },
      vertexShader: He.backgroundCube_vert,
      fragmentShader: He.backgroundCube_frag,
    },
    cube: {
      uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
      vertexShader: He.cube_vert,
      fragmentShader: He.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: He.equirect_vert,
      fragmentShader: He.equirect_frag,
    },
    distance: {
      uniforms: Yt([
        fe.common,
        fe.displacementmap,
        { referencePosition: { value: new P() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
      ]),
      vertexShader: He.distance_vert,
      fragmentShader: He.distance_frag,
    },
    shadow: {
      uniforms: Yt([fe.lights, fe.fog, { color: { value: new Ce(0) }, opacity: { value: 1 } }]),
      vertexShader: He.shadow_vert,
      fragmentShader: He.shadow_frag,
    },
  };
$n.physical = {
  uniforms: Yt([
    $n.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new Oe() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new Oe() },
      clearcoatNormalScale: { value: new ce(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new Oe() },
      diffuseRoughness: { value: 0 },
      diffuseRoughnessMap: { value: null },
      diffuseRoughnessMapTransform: { value: new Oe() },
      dispersion: { value: 0 },
      retroreflectivity: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new Oe() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new Oe() },
      sheen: { value: 0 },
      sheenColor: { value: new Ce(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new Oe() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new Oe() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new Oe() },
      transmissionSamplerSize: { value: new ce() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new Oe() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Ce(0) },
      specularColor: { value: new Ce(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new Oe() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new Oe() },
      anisotropyVector: { value: new ce() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new Oe() },
    },
  ]),
  vertexShader: He.meshphysical_vert,
  fragmentShader: He.meshphysical_frag,
};
var Gl = { r: 0, b: 0, g: 0 },
  X0 = new et(),
  uf = new Oe();
uf.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function q0(i, e, t, n, s, r) {
  let a = new Ce(0),
    o = s === !0 ? 0 : 1,
    l,
    c,
    h = null,
    d = 0,
    u = null,
    p = new WeakMap(),
    g = null;
  function x(A) {
    let S = A.isScene === !0 ? A.background : null;
    if (S && S.isTexture) {
      let _ = S.mapping;
      (_ === ci || _ === Di || _ === ia || _ === sa) && A.backgroundBlurriness > 0 && S.isPMREMTexture === !1
        ? (S = m(A))
        : (S = e.get(S));
    }
    return S;
  }
  function m(A) {
    let S = A.background,
      _ = p.get(A);
    _ === void 0 &&
      ((_ = {
        texture: null,
        version: 0,
        blurriness: 0,
        renderTarget: null,
        onTextureDispose: function () {
          (_.texture.removeEventListener("dispose", _.onTextureDispose),
            (_.texture = null),
            _.renderTarget.dispose(),
            (_.renderTarget = null));
        },
      }),
      p.set(A, _));
    let b = A.backgroundBlurriness;
    if (_.texture !== S || _.version !== S.pmremVersion || _.blurriness !== b) {
      let N = S.image;
      if (!(N && (S.isCubeTexture === !0 ? N.length === 6 && N.includes(void 0) === !1 : N.height > 0)))
        return null;
      (g === null && (g = new Ah(i)),
        (_.renderTarget = g.fromTexture(S, b, _.renderTarget)),
        _.texture !== S &&
          (_.texture !== null && _.texture.removeEventListener("dispose", _.onTextureDispose),
          S.addEventListener("dispose", _.onTextureDispose),
          (_.texture = S)),
        (_.version = S.pmremVersion),
        (_.blurriness = b));
    }
    return _.renderTarget.texture;
  }
  function f(A) {
    let S = !1,
      _ = x(A);
    _ === null ? w(a, o) : _ && _.isColor && (w(_, 1), (S = !0));
    let b = i.xr.getEnvironmentBlendMode();
    (b === "additive"
      ? t.buffers.color.setClear(0, 0, 0, 1, r)
      : b === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r),
      (i.autoClear || S) &&
        (t.buffers.depth.setTest(!0),
        t.buffers.depth.setMask(!0),
        t.buffers.color.setMask(!0),
        i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
  }
  function M(A, S) {
    let _ = x(S);
    _ && _.isCubeTexture
      ? (c === void 0 &&
          ((c = new $e(
            new oi(1, 1, 1),
            new nt({
              name: "BackgroundCubeMaterial",
              uniforms: ss($n.backgroundCube.uniforms),
              vertexShader: $n.backgroundCube.vertexShader,
              fragmentShader: $n.backgroundCube.fragmentShader,
              side: Et,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          c.geometry.deleteAttribute("normal"),
          c.geometry.deleteAttribute("uv"),
          (c.onBeforeRender = function (b, N, R) {
            this.matrixWorld.copyPosition(R.matrixWorld);
          }),
          Object.defineProperty(c.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          n.update(c)),
        (c.material.uniforms.envMap.value = _),
        (c.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness),
        (c.material.uniforms.backgroundIntensity.value = S.backgroundIntensity),
        c.material.uniforms.backgroundRotation.value
          .setFromMatrix4(X0.makeRotationFromEuler(S.backgroundRotation))
          .transpose(),
        _.isRenderTargetTexture === !1 && c.material.uniforms.backgroundRotation.value.premultiply(uf),
        (c.material.toneMapped = Xe.getTransfer(_.colorSpace) !== Qe),
        (h !== _ || d !== _.version || u !== i.toneMapping) &&
          ((c.material.needsUpdate = !0), (h = _), (d = _.version), (u = i.toneMapping)),
        c.layers.enableAll(),
        A.unshift(c, c.geometry, c.material, 0, 0, null))
      : _ &&
        _.isTexture &&
        (l === void 0 &&
          ((l = new $e(
            new Vr(2, 2),
            new nt({
              name: "BackgroundMaterial",
              uniforms: ss($n.background.uniforms),
              vertexShader: $n.background.vertexShader,
              fragmentShader: $n.background.fragmentShader,
              side: Li,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          l.geometry.deleteAttribute("normal"),
          Object.defineProperty(l.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          n.update(l)),
        (l.material.uniforms.t2D.value = _),
        (l.material.uniforms.backgroundIntensity.value = S.backgroundIntensity),
        (l.material.toneMapped = Xe.getTransfer(_.colorSpace) !== Qe),
        _.matrixAutoUpdate === !0 && _.updateMatrix(),
        l.material.uniforms.uvTransform.value.copy(_.matrix),
        (h !== _ || d !== _.version || u !== i.toneMapping) &&
          ((l.material.needsUpdate = !0), (h = _), (d = _.version), (u = i.toneMapping)),
        l.layers.enableAll(),
        A.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function w(A, S) {
    (A.getRGB(Gl, Mh(i)), t.buffers.color.setClear(Gl.r, Gl.g, Gl.b, S, r));
  }
  function T() {
    (c !== void 0 && (c.geometry.dispose(), c.material.dispose(), (c = void 0)),
      l !== void 0 && (l.geometry.dispose(), l.material.dispose(), (l = void 0)),
      (p = new WeakMap()),
      g !== null && (g.dispose(), (g = null)));
  }
  return {
    getClearColor: function () {
      return a;
    },
    setClearColor: function (A, S = 1) {
      (a.set(A), (o = S), w(a, o));
    },
    getClearAlpha: function () {
      return o;
    },
    setClearAlpha: function (A) {
      ((o = A), w(a, o));
    },
    render: f,
    addToRenderList: M,
    dispose: T,
  };
}
function Y0(i, e) {
  let t = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    n = {},
    s = u(null),
    r = s,
    a = !1;
  function o(L, F, D, O, V) {
    let J = !1,
      H = d(L, O, D, F);
    (r !== H && ((r = H), c(r.object)),
      (J = p(L, O, D, V)),
      J && g(L, O, D, V),
      V !== null && e.update(V, i.ELEMENT_ARRAY_BUFFER),
      (J || a) &&
        ((a = !1), T(L, F, D, O), V !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(V).buffer)));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(L) {
    return i.bindVertexArray(L);
  }
  function h(L) {
    return i.deleteVertexArray(L);
  }
  function d(L, F, D, O) {
    let V = O.wireframe === !0,
      J = n[F.id];
    J === void 0 && ((J = {}), (n[F.id] = J));
    let H = L.isInstancedMesh === !0 ? L.id : 0,
      K = J[H];
    K === void 0 && ((K = {}), (J[H] = K));
    let W = K[D.id];
    W === void 0 && ((W = {}), (K[D.id] = W));
    let Q = W[V];
    return (Q === void 0 && ((Q = u(l())), (W[V] = Q)), Q);
  }
  function u(L) {
    let F = [],
      D = [],
      O = [];
    for (let V = 0; V < t; V++) ((F[V] = 0), (D[V] = 0), (O[V] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: F,
      enabledAttributes: D,
      attributeDivisors: O,
      object: L,
      attributes: {},
      index: null,
    };
  }
  function p(L, F, D, O) {
    let V = r.attributes,
      J = F.attributes,
      H = 0,
      K = D.getAttributes();
    for (let W in K)
      if (K[W].location >= 0) {
        let xe = V[W],
          ye = J[W];
        if (
          (ye === void 0 &&
            (W === "instanceMatrix" && L.instanceMatrix && (ye = L.instanceMatrix),
            W === "instanceColor" && L.instanceColor && (ye = L.instanceColor)),
          xe === void 0 || xe.attribute !== ye || (ye && xe.data !== ye.data))
        )
          return !0;
        H++;
      }
    return r.attributesNum !== H || r.index !== O;
  }
  function g(L, F, D, O) {
    let V = {},
      J = F.attributes,
      H = 0,
      K = D.getAttributes();
    for (let W in K)
      if (K[W].location >= 0) {
        let xe = J[W];
        xe === void 0 &&
          (W === "instanceMatrix" && L.instanceMatrix && (xe = L.instanceMatrix),
          W === "instanceColor" && L.instanceColor && (xe = L.instanceColor));
        let ye = {};
        ((ye.attribute = xe), xe && xe.data && (ye.data = xe.data), (V[W] = ye), H++);
      }
    ((r.attributes = V), (r.attributesNum = H), (r.index = O));
  }
  function x() {
    let L = r.newAttributes;
    for (let F = 0, D = L.length; F < D; F++) L[F] = 0;
  }
  function m(L) {
    f(L, 0);
  }
  function f(L, F) {
    let D = r.newAttributes,
      O = r.enabledAttributes,
      V = r.attributeDivisors;
    ((D[L] = 1),
      O[L] === 0 && (i.enableVertexAttribArray(L), (O[L] = 1)),
      V[L] !== F && (i.vertexAttribDivisor(L, F), (V[L] = F)));
  }
  function M() {
    let L = r.newAttributes,
      F = r.enabledAttributes;
    for (let D = 0, O = F.length; D < O; D++) F[D] !== L[D] && (i.disableVertexAttribArray(D), (F[D] = 0));
  }
  function w(L, F, D, O, V, J, H) {
    H === !0 ? i.vertexAttribIPointer(L, F, D, V, J) : i.vertexAttribPointer(L, F, D, O, V, J);
  }
  function T(L, F, D, O) {
    x();
    let V = O.attributes,
      J = D.getAttributes(),
      H = F.defaultAttributeValues;
    for (let K in J) {
      let W = J[K];
      if (W.location >= 0) {
        let Q = V[K];
        if (
          (Q === void 0 &&
            (K === "instanceMatrix" && L.instanceMatrix && (Q = L.instanceMatrix),
            K === "instanceColor" && L.instanceColor && (Q = L.instanceColor)),
          Q !== void 0)
        ) {
          let xe = Q.normalized,
            ye = Q.itemSize,
            qe = e.get(Q);
          if (qe === void 0) continue;
          let Z = qe.buffer,
            pe = qe.type,
            Se = qe.bytesPerElement,
            Ie = pe === i.INT || pe === i.UNSIGNED_INT || Q.gpuType === nl;
          if (Q.isInterleavedBufferAttribute) {
            let me = Q.data,
              ze = me.isInterleavedBuffer === !0 ? me.stride : me.itemSize,
              St = Q.offset;
            if (me.isInstancedInterleavedBuffer || me.isInstancedBufferAttribute) {
              for (let De = 0; De < W.locationSize; De++) f(W.location + De, me.meshPerAttribute);
              L.isInstancedMesh !== !0 &&
                O._maxInstanceCount === void 0 &&
                (O._maxInstanceCount = me.meshPerAttribute * me.count);
            } else for (let De = 0; De < W.locationSize; De++) m(W.location + De);
            i.bindBuffer(i.ARRAY_BUFFER, Z);
            for (let De = 0; De < W.locationSize; De++)
              w(
                W.location + De,
                ye / W.locationSize,
                pe,
                xe,
                ze * Se,
                (St + (ye / W.locationSize) * De) * Se,
                Ie,
              );
          } else {
            if (Q.isInstancedBufferAttribute) {
              for (let me = 0; me < W.locationSize; me++) f(W.location + me, Q.meshPerAttribute);
              L.isInstancedMesh !== !0 &&
                O._maxInstanceCount === void 0 &&
                (O._maxInstanceCount = Q.meshPerAttribute * Q.count);
            } else for (let me = 0; me < W.locationSize; me++) m(W.location + me);
            i.bindBuffer(i.ARRAY_BUFFER, Z);
            for (let me = 0; me < W.locationSize; me++)
              w(W.location + me, ye / W.locationSize, pe, xe, ye * Se, (ye / W.locationSize) * me * Se, Ie);
          }
        } else if (H !== void 0) {
          let xe = H[K];
          if (xe !== void 0)
            switch (xe.length) {
              case 2:
                i.vertexAttrib2fv(W.location, xe);
                break;
              case 3:
                i.vertexAttrib3fv(W.location, xe);
                break;
              case 4:
                i.vertexAttrib4fv(W.location, xe);
                break;
              default:
                i.vertexAttrib1fv(W.location, xe);
            }
        }
      }
    }
    M();
  }
  function A() {
    N();
    for (let L in n) {
      let F = n[L];
      for (let D in F) {
        let O = F[D];
        for (let V in O) {
          let J = O[V];
          for (let H in J) (h(J[H].object), delete J[H]);
          delete O[V];
        }
      }
      delete n[L];
    }
  }
  function S(L) {
    if (n[L.id] === void 0) return;
    let F = n[L.id];
    for (let D in F) {
      let O = F[D];
      for (let V in O) {
        let J = O[V];
        for (let H in J) (h(J[H].object), delete J[H]);
        delete O[V];
      }
    }
    delete n[L.id];
  }
  function _(L) {
    for (let F in n) {
      let D = n[F];
      for (let O in D) {
        let V = D[O];
        if (V[L.id] === void 0) continue;
        let J = V[L.id];
        for (let H in J) (h(J[H].object), delete J[H]);
        delete V[L.id];
      }
    }
  }
  function b(L) {
    for (let F in n) {
      let D = n[F],
        O = L.isInstancedMesh === !0 ? L.id : 0,
        V = D[O];
      if (V !== void 0) {
        for (let J in V) {
          let H = V[J];
          for (let K in H) (h(H[K].object), delete H[K]);
          delete V[J];
        }
        (delete D[O], Object.keys(D).length === 0 && delete n[F]);
      }
    }
  }
  function N() {
    (R(), (a = !0), r !== s && ((r = s), c(r.object)));
  }
  function R() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: o,
    reset: N,
    resetDefaultState: R,
    dispose: A,
    releaseStatesOfGeometry: S,
    releaseStatesOfObject: b,
    releaseStatesOfProgram: _,
    initAttributes: x,
    enableAttribute: m,
    disableUnusedAttributes: M,
  };
}
function Z0(i, e, t) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, c) {
    (i.drawArrays(n, l, c), t.update(c, n, 1));
  }
  function a(l, c, h) {
    h !== 0 && (i.drawArraysInstanced(n, l, c, h), t.update(c, n, h));
  }
  function o(l, c, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, c, 0, h);
    let u = 0;
    for (let p = 0; p < h; p++) u += c[p];
    t.update(u, n, 1);
  }
  ((this.setMode = s), (this.render = r), (this.renderInstances = a), (this.renderMultiDraw = o));
}
function J0(i, e, t, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      let _ = e.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(_) {
    return !(_ !== Fn && n.convert(_) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(_) {
    let b = _ === Rt && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(_ !== tn && _ !== Mn && !b && n.convert(_) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function l(_) {
    if (_ === "highp") {
      if (
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0
      )
        return "highp";
      _ = "mediump";
    }
    return _ === "mediump" &&
      i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 &&
      i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp",
    h = l(c);
  h !== c && (Pe("WebGLRenderer:", c, "not supported, using", h, "instead."), (c = h));
  let d = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control"),
    u = t.logarithmicDepthBuffer === !0 && d === !1;
  (t.reversedDepthBuffer === !0 &&
    d === !1 &&
    Pe(
      "WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.",
    ),
    t.logarithmicDepthBuffer === !0 &&
      d === !0 &&
      Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."));
  let p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
    g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    x = i.getParameter(i.MAX_TEXTURE_SIZE),
    m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
    f = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    M = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
    w = i.getParameter(i.MAX_VARYING_VECTORS),
    T = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
    A = i.getParameter(i.MAX_SAMPLES),
    S = i.getParameter(i.SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: u,
    reversedDepthBuffer: d,
    maxTextures: p,
    maxVertexTextures: g,
    maxTextureSize: x,
    maxCubemapSize: m,
    maxAttributes: f,
    maxVertexUniforms: M,
    maxVaryings: w,
    maxFragmentUniforms: T,
    maxSamples: A,
    samples: S,
  };
}
function $0(i) {
  let e = this,
    t = null,
    n = 0,
    s = !1,
    r = !1,
    a = new In(),
    o = new Oe(),
    l = { value: null, needsUpdate: !1 };
  ((this.uniform = l),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (d, u) {
      let p = d.length !== 0 || u || n !== 0 || s;
      return ((s = u), (n = d.length), p);
    }),
    (this.beginShadows = function () {
      ((r = !0), h(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (d, u) {
      t = h(d, u, 0);
    }),
    (this.setState = function (d, u, p) {
      let g = d.clippingPlanes,
        x = d.clipIntersection,
        m = d.clipShadows,
        f = i.get(d);
      if (!s || g === null || g.length === 0 || (r && !m)) r ? h(null) : c();
      else {
        let M = r ? 0 : n,
          w = M * 4,
          T = f.clippingState || null;
        ((l.value = T), (T = h(g, u, w, p)));
        for (let A = 0; A !== w; ++A) T[A] = t[A];
        ((f.clippingState = T), (this.numIntersection = x ? this.numPlanes : 0), (this.numPlanes += M));
      }
    }));
  function c() {
    (l.value !== t && ((l.value = t), (l.needsUpdate = n > 0)), (e.numPlanes = n), (e.numIntersection = 0));
  }
  function h(d, u, p, g) {
    let x = d !== null ? d.length : 0,
      m = null;
    if (x !== 0) {
      if (((m = l.value), g !== !0 || m === null)) {
        let f = p + x * 4,
          M = u.matrixWorldInverse;
        (o.getNormalMatrix(M), (m === null || m.length < f) && (m = new Float32Array(f)));
        for (let w = 0, T = p; w !== x; ++w, T += 4)
          (a.copy(d[w]).applyMatrix4(M, o), a.normal.toArray(m, T), (m[T + 3] = a.constant));
      }
      ((l.value = m), (l.needsUpdate = !0));
    }
    return ((e.numPlanes = x), (e.numIntersection = 0), m);
  }
}
var Xd = 256,
  K0 = 3,
  Q0 = 20,
  df = 256,
  ff = 16,
  j0 = 3,
  e_ = new P(),
  t_ = new Ce(),
  Qs = class i {
    constructor(e) {
      ((this._renderer = e),
        (this._cubeSize = 0),
        (this._sourceTarget = null),
        (this._cubeMapGenerator = new Vl(e, "PMREM")),
        (this._blurMaterial = null),
        (this._ggxMaterial = null),
        (this._integrationMaterial = null));
    }
    fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
      let { size: a = 256, position: o = e_ } = r,
        l = this._renderer;
      this._setSize(a);
      let c = this._allocateTarget(),
        h = this._getSourceTarget(!0);
      t > 0 && (h.texture.mipmapsAutoUpdate = !1);
      let d = l.autoClear,
        u = l.autoClearColor,
        p = l.autoClearDepth,
        g = l.autoClearStencil,
        x = e.background;
      ((l.autoClear = !0),
        (l.autoClearColor = !0),
        (l.autoClearDepth = !0),
        (l.autoClearStencil = !0),
        x === null && (e.background = l.getClearColor(t_)));
      let m = new Ys(n, s, h);
      return (
        m.position.copy(o),
        m.update(l, e),
        (l.autoClear = d),
        (l.autoClearColor = u),
        (l.autoClearDepth = p),
        (l.autoClearStencil = g),
        (e.background = x),
        t > 0 && ((h.texture.mipmapsAutoUpdate = !0), this._blur(c, t)),
        this._applyPMREM(c),
        c
      );
    }
    fromEquirectangular(e, t = null) {
      return this._fromTexture(e, t);
    }
    fromCubemap(e, t = null) {
      return this._fromTexture(e, t);
    }
    compileCubemapShader() {
      this._cubeMapGenerator.compileCubemapShader();
    }
    compileEquirectangularShader() {
      this._cubeMapGenerator.compileEquirectangularShader();
    }
    dispose() {
      (this._sourceTarget !== null && this._sourceTarget.dispose(),
        this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._ggxMaterial !== null && this._ggxMaterial.dispose(),
        this._integrationMaterial !== null && this._integrationMaterial.dispose(),
        this._cubeMapGenerator.dispose());
    }
    static lodToRoughness(e, t) {
      return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
    }
    _setSize(e) {
      this._cubeSize = Math.max(Xd, ua(e));
    }
    _fromTexture(e, t) {
      e.mapping === ci || e.mapping === Di
        ? this._setSize(e.image.length === 0 ? Xd : e.image[0].width || e.image[0].image.width)
        : this._setSize(e.image.width / 4);
      let n = t || this._allocateTarget();
      return (this._cubeMapGenerator.fromTexture(e, this._getSourceTarget()), this._applyPMREM(n), n);
    }
    _allocateTarget() {
      let e = this._cubeSize,
        t = Wl(e, !1, !1),
        n = Math.log2(e) - K0;
      for (let s = 0; s <= n; s++) t.texture.mipmaps.push({ width: e >> s, height: e >> s });
      return ((t.texture.name = "PMREM"), (t.texture.isPMREMTexture = !0), t);
    }
    _getSourceTarget(e = !1) {
      let t = this._cubeSize,
        n = this._sourceTarget;
      return (
        (n === null || n.width !== t || (e && n.depthBuffer === !1)) &&
          (n !== null && n.dispose(), (this._sourceTarget = Wl(t, !0, e))),
        this._sourceTarget
      );
    }
    _applyPMREM(e) {
      this._ggxMaterial === null && ((this._ggxMaterial = n_()), (this._integrationMaterial = i_()));
      let t = this._cubeSize,
        n = e.texture.mipmaps.length - 1,
        s = this._ggxMaterial.uniforms;
      s.envMap.value = this._sourceTarget.texture;
      let r = this._integrationMaterial.uniforms;
      ((r.envMap.value = this._sourceTarget.texture), (r.sourceLod.value = Math.log2(t / ff)));
      for (let a = 0; a <= n; a++) {
        let o = i.lodToRoughness(a, n);
        if (a > n - j0)
          ((r.roughness.value = o), this._cubeMapGenerator.render(e, a, this._integrationMaterial));
        else {
          let l = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (df * Math.pow(o, 4))) + 0.5 : 0;
          ((s.roughness.value = o),
            (s.lodBias.value = l),
            this._cubeMapGenerator.render(e, a, this._ggxMaterial));
        }
      }
    }
    _blur(e, t) {
      this._blurMaterial === null && (this._blurMaterial = s_());
      let n = this._blurMaterial,
        s = n.uniforms,
        r = this._sourceTarget;
      ((s.sigma.value = Math.min(t, Math.PI) / Math.SQRT2),
        (s.envMap.value = r.texture),
        this._cubeMapGenerator.render(e, 0, n),
        (s.envMap.value = e.texture),
        this._cubeMapGenerator.render(r, 0, n));
    }
  };
function n_() {
  return js(
    "PMREMGGXConvolution",
    { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } },
    `

		#define GGX_SAMPLES ${df}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function i_() {
  return js(
    "PMREMGGXIntegration",
    { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: ff } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function s_() {
  return js(
    "PMREMSphericalGaussianBlur",
    { envMap: { value: null }, sigma: { value: 0 } },
    `

		#define SAMPLES ${Q0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`,
  );
}
function r_(i) {
  let e = new WeakMap(),
    t = new WeakMap(),
    n = null;
  function s(u, p = !1) {
    return u == null ? null : p ? a(u) : r(u);
  }
  function r(u) {
    if (u && u.isTexture) {
      let p = u.mapping;
      if (p === ia || p === sa)
        if (e.has(u)) {
          let g = e.get(u).texture;
          return o(g, u.mapping);
        } else {
          let g = u.image;
          if (g && g.height > 0) {
            let x = new pa(g.height);
            return (
              x.fromEquirectangularTexture(i, u),
              e.set(u, x),
              u.addEventListener("dispose", c),
              o(x.texture, u.mapping)
            );
          } else return null;
        }
    }
    return u;
  }
  function a(u) {
    if (u && u.isTexture && u.isPMREMTexture !== !0) {
      let p = u.mapping,
        g = p === ia || p === sa,
        x = p === ci || p === Di;
      if (g || x) {
        let m = t.get(u),
          f = m !== void 0 ? m.texture.pmremVersion : 0;
        if (u.isRenderTargetTexture && u.pmremVersion !== f)
          return (
            n === null && (n = new Qs(i)),
            (m = g ? n.fromEquirectangular(u, m) : n.fromCubemap(u, m)),
            (m.texture.pmremVersion = u.pmremVersion),
            t.set(u, m),
            m.texture
          );
        if (m !== void 0) return m.texture;
        {
          let M = u.image;
          return (g && M && M.height > 0) || (x && M && l(M))
            ? (n === null && (n = new Qs(i)),
              (m = g ? n.fromEquirectangular(u) : n.fromCubemap(u)),
              (m.texture.pmremVersion = u.pmremVersion),
              t.set(u, m),
              u.addEventListener("dispose", h),
              m.texture)
            : null;
        }
      }
    }
    return u;
  }
  function o(u, p) {
    return (p === ia ? (u.mapping = ci) : p === sa && (u.mapping = Di), u);
  }
  function l(u) {
    let p = 0,
      g = 6;
    for (let x = 0; x < g; x++) u[x] !== void 0 && p++;
    return p === g;
  }
  function c(u) {
    let p = u.target;
    p.removeEventListener("dispose", c);
    let g = e.get(p);
    g !== void 0 && (e.delete(p), g.dispose());
  }
  function h(u) {
    let p = u.target;
    p.removeEventListener("dispose", h);
    let g = t.get(p);
    g !== void 0 && (t.delete(p), g.dispose());
  }
  function d() {
    ((e = new WeakMap()), (t = new WeakMap()), n !== null && (n.dispose(), (n = null)));
  }
  return { get: s, dispose: d };
}
function a_(i) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let s = i.getExtension(n);
    return ((e[n] = s), s);
  }
  return {
    has: function (n) {
      return t(n) !== null;
    },
    init: function () {
      (t("EXT_color_buffer_float"),
        t("WEBGL_clip_cull_distance"),
        t("OES_texture_float_linear"),
        t("EXT_color_buffer_half_float"),
        t("WEBGL_multisampled_render_to_texture"),
        t("WEBGL_render_shared_exponent"));
    },
    get: function (n) {
      let s = t(n);
      return (s === null && Hn("WebGLRenderer: " + n + " extension not supported."), s);
    },
  };
}
function o_(i, e, t, n) {
  let s = {},
    r = new WeakMap(),
    a = new FinalizationRegistry((g) => delete s[g]);
  function o(g) {
    l(g.target);
  }
  function l(g) {
    g.index !== null && e.remove(g.index);
    for (let m in g.attributes) e.remove(g.attributes[m]);
    (g.removeEventListener("dispose", o), delete s[g.id], a.unregister(g));
    let x = r.get(g);
    (x && (e.remove(x), r.delete(g)),
      n.releaseStatesOfGeometry(g),
      g.isInstancedBufferGeometry === !0 && delete g._maxInstanceCount,
      t.memory.geometries--);
  }
  function c(g, x) {
    return (
      s[x.id] !== void 0 ||
        (x.addEventListener("dispose", o),
        (s[x.id] = new WeakRef(x)),
        a.register(x, x.id, x),
        t.memory.geometries++),
      x
    );
  }
  function h(g) {
    let x = g.attributes;
    for (let m in x) e.update(x[m], i.ARRAY_BUFFER);
  }
  function d(g) {
    let x = g.index,
      m = g.attributes.position,
      f = 0;
    if (m === void 0) return;
    let M = x !== null ? x.count : m.count - 1,
      w = m.count >= 65535 ? Ur : Nr,
      T = new w(Math.ceil(M / 3) * 6, 1),
      A = T.array;
    if (x !== null) {
      let _ = x.array;
      f = x.version;
      for (let b = 0, N = 0; b < M; b += 3) {
        let R = _[b + 0],
          L = _[b + 1],
          F = _[b + 2];
        ((A[N++] = R), (A[N++] = L), (A[N++] = L), (A[N++] = F), (A[N++] = F), (A[N++] = R));
      }
    } else {
      f = m.version;
      for (let _ = 0, b = 0; _ < M; _ += 3) {
        let N = _ + 0,
          R = _ + 1,
          L = _ + 2;
        ((A[b++] = N), (A[b++] = R), (A[b++] = R), (A[b++] = L), (A[b++] = L), (A[b++] = N));
      }
    }
    T.version = f;
    let S = r.get(g);
    (S && e.remove(S), r.set(g, T));
  }
  function u(g) {
    let x = r.get(g);
    if (x) {
      let m = g.index;
      m !== null && x.version < m.version && d(g);
    } else d(g);
    return r.get(g);
  }
  function p() {
    for (let g in s) {
      let x = s[g].deref();
      x !== void 0 && l(x);
    }
  }
  return { get: c, update: h, getWireframeAttribute: u, dispose: p };
}
function l_(i, e, t) {
  let n;
  function s(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    ((r = d.type), (a = d.bytesPerElement));
  }
  function l(d, u) {
    (i.drawElements(n, u, r, d * a), t.update(u, n, 1));
  }
  function c(d, u, p) {
    p !== 0 && (i.drawElementsInstanced(n, u, r, d * a, p), t.update(u, n, p));
  }
  function h(d, u, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, u, 0, r, d, 0, p);
    let x = 0;
    for (let m = 0; m < p; m++) x += u[m];
    t.update(x, n, 1);
  }
  ((this.setMode = s),
    (this.setIndex = o),
    (this.render = l),
    (this.renderInstances = c),
    (this.renderMultiDraw = h));
}
function c_(i) {
  let e = { geometries: 0, textures: 0 },
    t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch ((t.calls++, a)) {
      case i.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case i.LINES:
        t.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * r;
        break;
      case i.POINTS:
        t.points += o * r;
        break;
      default:
        Le("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    ((t.calls = 0), (t.triangles = 0), (t.points = 0), (t.lines = 0));
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: s, update: n };
}
function h_(i, e, t) {
  let n = new WeakMap(),
    s = new rt();
  function r(a, o, l) {
    let c = a.morphTargetInfluences,
      h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
      d = h !== void 0 ? h.length : 0,
      u = n.get(o);
    if (u === void 0 || u.count !== d) {
      let N = function () {
        (_.dispose(), n.delete(o), o.removeEventListener("dispose", N));
      };
      u !== void 0 && u.texture.dispose();
      let p = o.morphAttributes.position !== void 0,
        g = o.morphAttributes.normal !== void 0,
        x = o.morphAttributes.color !== void 0,
        m = o.morphAttributes.position || [],
        f = o.morphAttributes.normal || [],
        M = o.morphAttributes.color || [],
        w = 0;
      (p === !0 && (w = 1), g === !0 && (w = 2), x === !0 && (w = 3));
      let T = o.attributes.position.count * w,
        A = 1;
      T > e.maxTextureSize && ((A = Math.ceil(T / e.maxTextureSize)), (T = e.maxTextureSize));
      let S = new Float32Array(T * A * 4 * d),
        _ = new Lr(S, T, A, d);
      ((_.type = Mn), (_.needsUpdate = !0));
      let b = w * 4;
      for (let R = 0; R < d; R++) {
        let L = m[R],
          F = f[R],
          D = M[R],
          O = T * A * 4 * R;
        for (let V = 0; V < L.count; V++) {
          let J = V * b;
          (p === !0 &&
            (s.fromBufferAttribute(L, V),
            (S[O + J + 0] = s.x),
            (S[O + J + 1] = s.y),
            (S[O + J + 2] = s.z),
            (S[O + J + 3] = 0)),
            g === !0 &&
              (s.fromBufferAttribute(F, V),
              (S[O + J + 4] = s.x),
              (S[O + J + 5] = s.y),
              (S[O + J + 6] = s.z),
              (S[O + J + 7] = 0)),
            x === !0 &&
              (s.fromBufferAttribute(D, V),
              (S[O + J + 8] = s.x),
              (S[O + J + 9] = s.y),
              (S[O + J + 10] = s.z),
              (S[O + J + 11] = D.itemSize === 4 ? s.w : 1)));
        }
      }
      ((u = { count: d, texture: _, size: new ce(T, A) }), n.set(o, u), o.addEventListener("dispose", N));
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
    else {
      let p = 0;
      for (let x = 0; x < c.length; x++) p += c[x];
      let g = o.morphTargetsRelative ? 1 : 1 - p;
      (l.getUniforms().setValue(i, "morphTargetBaseInfluence", g),
        l.getUniforms().setValue(i, "morphTargetInfluences", c));
    }
    (l.getUniforms().setValue(i, "morphTargetsTexture", u.texture, t),
      l.getUniforms().setValue(i, "morphTargetsTextureSize", u.size));
  }
  return { update: r };
}
function u_(i, e, t, n, s) {
  let r = new WeakMap();
  function a(c) {
    let h = s.render.frame,
      d = c.geometry,
      u = e.get(c, d);
    if (
      (r.get(u) !== h && (e.update(u), r.set(u, h)),
      c.isInstancedMesh &&
        (c.hasEventListener("dispose", l) === !1 && c.addEventListener("dispose", l),
        r.get(c) !== h &&
          (t.update(c.instanceMatrix, i.ARRAY_BUFFER),
          c.instanceColor !== null && t.update(c.instanceColor, i.ARRAY_BUFFER),
          r.set(c, h))),
      c.isSkinnedMesh)
    ) {
      let p = c.skeleton;
      r.get(p) !== h && (p.update(), r.set(p, h));
    }
    return u;
  }
  function o() {
    r = new WeakMap();
  }
  function l(c) {
    let h = c.target;
    (h.removeEventListener("dispose", l),
      n.releaseStatesOfObject(h),
      t.remove(h.instanceMatrix),
      h.instanceColor !== null && t.remove(h.instanceColor));
  }
  return { update: a, dispose: o };
}
var d_ = {
  [Kr]: "LINEAR_TONE_MAPPING",
  [Qr]: "REINHARD_TONE_MAPPING",
  [jr]: "CINEON_TONE_MAPPING",
  [ts]: "ACES_FILMIC_TONE_MAPPING",
  [ta]: "AGX_TONE_MAPPING",
  [na]: "NEUTRAL_TONE_MAPPING",
  [ea]: "CUSTOM_TONE_MAPPING",
};
function f_(i, e, t, n, s, r) {
  let a = new Mt(e, t, {
      type: i,
      depthBuffer: s,
      stencilBuffer: r,
      samples: n ? 4 : 0,
      storeMultisampledDepthBuffer: !1,
      storeMultisampledStencilBuffer: !1,
      resolveDepthBuffer: !1,
      resolveStencilBuffer: !1,
    }),
    o = null,
    l = null,
    c = null,
    h = new at();
  (h.setAttribute("position", new Je([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
    h.setAttribute("uv", new Je([0, 2, 0, 0, 2, 0], 2)));
  let d = new Xs({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
      fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
      depthTest: !1,
      depthWrite: !1,
    }),
    u = new $e(h, d),
    p = new $i(-1, 1, 1, -1, 0, 1),
    g = null,
    x = null,
    m = !1,
    f,
    M = null,
    w = [],
    T = !1,
    A = performance.now();
  ((this.setSize = function (S, _) {
    (a.setSize(S, _), o !== null && o.setSize(S, _), l !== null && l.setSize(S, _));
    for (let b = 0; b < w.length; b++) {
      let N = w[b];
      N.setSize && N.setSize(S, _);
    }
  }),
    (this.setEffects = function (S) {
      ((w = S), (T = w.length > 0 && w[0].isRenderPass === !0));
      let _ = a.width,
        b = a.height;
      w.length > 0 &&
        o === null &&
        ((o = new Mt(_, b, { type: Rt, depthBuffer: !1, stencilBuffer: !1 })),
        (l = new Mt(_, b, { type: Rt, depthBuffer: !1, stencilBuffer: !1 })));
      let N = s === !0 && w.some((R) => R.needsDepthTexture === !0);
      N !== (a.depthTexture !== null) &&
        (N === !0 && c === null && ((c = new ai(_, b)), r === !0 && ((c.format = Zn), (c.type = is))),
        a.dispose(),
        (a.depthTexture = N ? c : null),
        (a.resolveDepthBuffer = N),
        (a.storeMultisampledDepthBuffer = N));
      for (let R = 0; R < w.length; R++) {
        let L = w[R];
        (L.setSize && L.setSize(_, b),
          N && L.needsDepthTexture === !0 && L.setDepthTexture && L.setDepthTexture(c));
      }
    }),
    (this.begin = function (S, _) {
      if (m || (S.toneMapping === Yn && w.length === 0)) return !1;
      if (((M = _), _ !== null)) {
        let b = _.width,
          N = _.height;
        (a.width !== b || a.height !== N) && this.setSize(b, N);
      }
      return (T === !1 && S.setRenderTarget(a), (f = S.toneMapping), (S.toneMapping = Yn), !0);
    }),
    (this.hasRenderPass = function () {
      return T;
    }),
    (this.end = function (S) {
      ((S.toneMapping = f), (m = !0));
      let _ = performance.now(),
        b = (_ - A) / 1e3;
      A = _;
      let N = a,
        R = o;
      for (let L = 0; L < w.length; L++) {
        let F = w[L];
        F.enabled !== !1 && (F.render(S, R, N, b), F.needsSwap !== !1 && ((N = R), (R = R === o ? l : o)));
      }
      if (g !== S.outputColorSpace || x !== S.toneMapping) {
        ((g = S.outputColorSpace),
          (x = S.toneMapping),
          (d.defines = {}),
          Xe.getTransfer(g) === Qe && (d.defines.SRGB_TRANSFER = ""));
        let L = d_[x];
        (L && (d.defines[L] = ""), (d.needsUpdate = !0));
      }
      ((d.uniforms.tDiffuse.value = N.texture), S.setRenderTarget(M), S.render(u, p), (M = null), (m = !1));
    }),
    (this.isCompositing = function () {
      return m;
    }),
    (this.dispose = function () {
      (a.dispose(),
        o !== null && o.dispose(),
        l !== null && l.dispose(),
        c !== null && c.dispose(),
        h.dispose(),
        d.dispose());
    }));
}
var pf = new Wt(),
  mf = new ai(1, 1),
  gf = new zr(1),
  _f = new Lr(),
  xf = new Ao(),
  vf = new Br(),
  qd = [],
  Yd = [],
  Zd = new Float32Array(16),
  Jd = new Float32Array(9),
  $d = new Float32Array(4);
function er(i, e, t) {
  let n = i[0];
  if (n <= 0 || n > 0) return i;
  let s = e * t,
    r = qd[s];
  if ((r === void 0 && ((r = new Float32Array(s)), (qd[s] = r)), e !== 0)) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) ((o += t), i[a].toArray(r, o));
  }
  return r;
}
function Ct(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++) if (i[t] !== e[t]) return !1;
  return !0;
}
function Pt(i, e) {
  for (let t = 0, n = e.length; t < n; t++) i[t] = e[t];
}
function ql(i, e) {
  let t = Yd[e];
  t === void 0 && ((t = new Int32Array(e)), (Yd[e] = t));
  for (let n = 0; n !== e; ++n) t[n] = i.allocateTextureUnit();
  return t;
}
function p_(i, e) {
  let t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), (t[0] = e));
}
function m_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (Ct(t, e)) return;
    (i.uniform2fv(this.addr, e), Pt(t, e));
  }
}
function g_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (i.uniform3f(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) &&
      (i.uniform3f(this.addr, e.r, e.g, e.b), (t[0] = e.r), (t[1] = e.g), (t[2] = e.b));
  else {
    if (Ct(t, e)) return;
    (i.uniform3fv(this.addr, e), Pt(t, e));
  }
}
function __(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z), (t[3] = e.w));
  else {
    if (Ct(t, e)) return;
    (i.uniform4fv(this.addr, e), Pt(t, e));
  }
}
function x_(i, e) {
  let t = this.cache,
    n = e.elements;
  if (n === void 0) {
    if (Ct(t, e)) return;
    (i.uniformMatrix2fv(this.addr, !1, e), Pt(t, e));
  } else {
    if (Ct(t, n)) return;
    ($d.set(n), i.uniformMatrix2fv(this.addr, !1, $d), Pt(t, n));
  }
}
function v_(i, e) {
  let t = this.cache,
    n = e.elements;
  if (n === void 0) {
    if (Ct(t, e)) return;
    (i.uniformMatrix3fv(this.addr, !1, e), Pt(t, e));
  } else {
    if (Ct(t, n)) return;
    (Jd.set(n), i.uniformMatrix3fv(this.addr, !1, Jd), Pt(t, n));
  }
}
function y_(i, e) {
  let t = this.cache,
    n = e.elements;
  if (n === void 0) {
    if (Ct(t, e)) return;
    (i.uniformMatrix4fv(this.addr, !1, e), Pt(t, e));
  } else {
    if (Ct(t, n)) return;
    (Zd.set(n), i.uniformMatrix4fv(this.addr, !1, Zd), Pt(t, n));
  }
}
function M_(i, e) {
  let t = this.cache;
  ((e = Number(e)), t[0] !== e && (i.uniform1i(this.addr, e), (t[0] = e)));
}
function S_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (Ct(t, e)) return;
    (i.uniform2iv(this.addr, e), Pt(t, e));
  }
}
function b_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (i.uniform3i(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else {
    if (Ct(t, e)) return;
    (i.uniform3iv(this.addr, e), Pt(t, e));
  }
}
function T_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z), (t[3] = e.w));
  else {
    if (Ct(t, e)) return;
    (i.uniform4iv(this.addr, e), Pt(t, e));
  }
}
function E_(i, e) {
  let t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), (t[0] = e));
}
function w_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (Ct(t, e)) return;
    (i.uniform2uiv(this.addr, e), Pt(t, e));
  }
}
function A_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (i.uniform3ui(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else {
    if (Ct(t, e)) return;
    (i.uniform3uiv(this.addr, e), Pt(t, e));
  }
}
function R_(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z), (t[3] = e.w));
  else {
    if (Ct(t, e)) return;
    (i.uniform4uiv(this.addr, e), Pt(t, e));
  }
}
function Yl(i) {
  return (i.version === 0 && ((i.compareFunction = ph), (i.needsUpdate = !0)), i);
}
function C_(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_2D_SHADOW ? (r = Yl(mf)) : (r = pf), t.setTexture2D(e || r, s));
}
function P_(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), t.setTexture3D(e || xf, s));
}
function I_(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_CUBE_SHADOW ? (r = Yl(gf)) : (r = vf), t.setTextureCube(e || r, s));
}
function L_(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), t.setTexture2DArray(e || _f, s));
}
function D_(i) {
  switch (i) {
    case 5126:
      return p_;
    case 35664:
      return m_;
    case 35665:
      return g_;
    case 35666:
      return __;
    case 35674:
      return x_;
    case 35675:
      return v_;
    case 35676:
      return y_;
    case 5124:
    case 35670:
      return M_;
    case 35667:
    case 35671:
      return S_;
    case 35668:
    case 35672:
      return b_;
    case 35669:
    case 35673:
      return T_;
    case 5125:
      return E_;
    case 36294:
      return w_;
    case 36295:
      return A_;
    case 36296:
      return R_;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return C_;
    case 35679:
    case 36299:
    case 36307:
      return P_;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return I_;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return L_;
  }
}
function N_(i, e) {
  i.uniform1fv(this.addr, e);
}
function U_(i, e) {
  let t = er(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function F_(i, e) {
  let t = er(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function O_(i, e) {
  let t = er(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function B_(i, e) {
  let t = er(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function z_(i, e) {
  let t = er(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function k_(i, e) {
  let t = er(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function G_(i, e) {
  i.uniform1iv(this.addr, e);
}
function H_(i, e) {
  i.uniform2iv(this.addr, e);
}
function V_(i, e) {
  i.uniform3iv(this.addr, e);
}
function W_(i, e) {
  i.uniform4iv(this.addr, e);
}
function X_(i, e) {
  i.uniform1uiv(this.addr, e);
}
function q_(i, e) {
  i.uniform2uiv(this.addr, e);
}
function Y_(i, e) {
  i.uniform3uiv(this.addr, e);
}
function Z_(i, e) {
  i.uniform4uiv(this.addr, e);
}
function J_(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = ql(t, s);
  Ct(n, r) || (i.uniform1iv(this.addr, r), Pt(n, r));
  let a;
  this.type === i.SAMPLER_2D_SHADOW ? (a = Yl(mf)) : (a = pf);
  for (let o = 0; o !== s; ++o) t.setTexture2D(e[o] || a, r[o]);
}
function $_(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = ql(t, s);
  Ct(n, r) || (i.uniform1iv(this.addr, r), Pt(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || xf, r[a]);
}
function K_(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = ql(t, s);
  Ct(n, r) || (i.uniform1iv(this.addr, r), Pt(n, r));
  let a;
  this.type === i.SAMPLER_CUBE_SHADOW ? (a = Yl(gf)) : (a = vf);
  for (let o = 0; o !== s; ++o) t.setTextureCube(e[o] || a, r[o]);
}
function Q_(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = ql(t, s);
  Ct(n, r) || (i.uniform1iv(this.addr, r), Pt(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || _f, r[a]);
}
function j_(i) {
  switch (i) {
    case 5126:
      return N_;
    case 35664:
      return U_;
    case 35665:
      return F_;
    case 35666:
      return O_;
    case 35674:
      return B_;
    case 35675:
      return z_;
    case 35676:
      return k_;
    case 5124:
    case 35670:
      return G_;
    case 35667:
    case 35671:
      return H_;
    case 35668:
    case 35672:
      return V_;
    case 35669:
    case 35673:
      return W_;
    case 5125:
      return X_;
    case 36294:
      return q_;
    case 36295:
      return Y_;
    case 36296:
      return Z_;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return J_;
    case 35679:
    case 36299:
    case 36307:
      return $_;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return K_;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Q_;
  }
}
var Rh = class {
    constructor(e, t, n) {
      ((this.id = e), (this.addr = n), (this.cache = []), (this.type = t.type), (this.setValue = D_(t.type)));
    }
  },
  Ch = class {
    constructor(e, t, n) {
      ((this.id = e),
        (this.addr = n),
        (this.cache = []),
        (this.type = t.type),
        (this.size = t.size),
        (this.setValue = j_(t.type)));
    }
  },
  Ph = class {
    constructor(e) {
      ((this.id = e), (this.seq = []), (this.map = {}));
    }
    setValue(e, t, n) {
      let s = this.seq;
      for (let r = 0, a = s.length; r !== a; ++r) {
        let o = s[r];
        o.setValue(e, t[o.id], n);
      }
    }
  },
  Eh = /(\w+)(\])?(\[|\.)?/g;
function Kd(i, e) {
  (i.seq.push(e), (i.map[e.id] = e));
}
function ex(i, e, t) {
  let n = i.name,
    s = n.length;
  for (Eh.lastIndex = 0; ;) {
    let r = Eh.exec(n),
      a = Eh.lastIndex,
      o = r[1],
      l = r[2] === "]",
      c = r[3];
    if ((l && (o = o | 0), c === void 0 || (c === "[" && a + 2 === s))) {
      Kd(t, c === void 0 ? new Rh(o, i, e) : new Ch(o, i, e));
      break;
    } else {
      let d = t.map[o];
      (d === void 0 && ((d = new Ph(o)), Kd(t, d)), (t = d));
    }
  }
}
var Ks = class {
  constructor(e, t) {
    ((this.seq = []), (this.map = {}));
    let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < n; ++a) {
      let o = e.getActiveUniform(t, a),
        l = e.getUniformLocation(t, o.name);
      ex(o, l, this);
    }
    let s = [],
      r = [];
    for (let a of this.seq)
      a.type === e.SAMPLER_2D_SHADOW ||
      a.type === e.SAMPLER_CUBE_SHADOW ||
      a.type === e.SAMPLER_2D_ARRAY_SHADOW
        ? s.push(a)
        : r.push(a);
    s.length > 0 && (this.seq = s.concat(r));
  }
  setValue(e, t, n, s) {
    let r = this.map[t];
    r !== void 0 && r.setValue(e, n, s);
  }
  setOptional(e, t, n) {
    let s = t[n];
    s !== void 0 && this.setValue(e, n, s);
  }
  static upload(e, t, n, s) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      let o = t[r],
        l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, t) {
    let n = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      let a = e[s];
      a.id in t && n.push(a);
    }
    return n;
  }
};
function Qd(i, e, t) {
  let n = i.createShader(e);
  return (i.shaderSource(n, t), i.compileShader(n), n);
}
var tx = 37297,
  nx = 0;
function ix(i, e) {
  let t = i.split(`
`),
    n = [],
    s = Math.max(e - 6, 0),
    r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
var jd = new Oe();
function sx(i) {
  Xe._getMatrix(jd, Xe.workingColorSpace, i);
  let e = `mat3( ${jd.elements.map((t) => t.toFixed(4))} )`;
  switch (Xe.getTransfer(i)) {
    case Pr:
      return [e, "LinearTransferOETF"];
    case Qe:
      return [e, "sRGBTransferOETF"];
    default:
      return (Pe("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"]);
  }
}
function ef(i, e, t) {
  let n = i.getShaderParameter(e, i.COMPILE_STATUS),
    r = (i.getShaderInfoLog(e) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return (
      t.toUpperCase() +
      `

` +
      r +
      `

` +
      ix(i.getShaderSource(e), o)
    );
  } else return r;
}
function rx(i, e) {
  let t = sx(e);
  return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
var ax = {
  [Kr]: "Linear",
  [Qr]: "Reinhard",
  [jr]: "Cineon",
  [ts]: "ACESFilmic",
  [ta]: "AgX",
  [na]: "Neutral",
  [ea]: "Custom",
};
function ox(i, e) {
  let t = ax[e];
  return t === void 0
    ? (Pe("WebGLProgram: Unsupported toneMapping:", e),
      "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }")
    : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var Hl = new P();
function lx() {
  Xe.getLuminanceCoefficients(Hl);
  let i = Hl.x.toFixed(4),
    e = Hl.y.toFixed(4),
    t = Hl.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function cx(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(fa).join(`
`);
}
function hx(i) {
  let e = [];
  for (let t in i) {
    let n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function ux(i, e) {
  let t = {},
    n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i.getActiveAttrib(e, s),
      a = r.name,
      o = 1;
    (r.type === i.FLOAT_MAT2 && (o = 2),
      r.type === i.FLOAT_MAT3 && (o = 3),
      r.type === i.FLOAT_MAT4 && (o = 4),
      (t[a] = { type: r.type, location: i.getAttribLocation(e, a), locationSize: o }));
  }
  return t;
}
function fa(i) {
  return i !== "";
}
function tf(i, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i
    .replace(/NUM_SUN_LIGHTS/g, e.numSunLights)
    .replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, t)
    .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
    .replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows)
    .replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function nf(i, e) {
  return i
    .replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var dx = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ih(i) {
  return i.replace(dx, fx);
}
function fx(i, e) {
  let t = He[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return Ih(t);
}
var px =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function sf(i) {
  return i.replace(px, mx);
}
function mx(i, e, t, n) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function rf(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return (
    i.precision === "highp"
      ? (e += `
#define HIGH_PRECISION`)
      : i.precision === "mediump"
        ? (e += `
#define MEDIUM_PRECISION`)
        : i.precision === "lowp" &&
          (e += `
#define LOW_PRECISION`),
    e
  );
}
var gx = { [ji]: "SHADOWMAP_TYPE_PCF", [Zs]: "SHADOWMAP_TYPE_VSM" };
function _x(i) {
  return gx[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var xx = { [Di]: "ENVMAP_MODE_REFRACTION" };
function vx(i) {
  return i.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : xx[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var yx = { [nh]: "ENVMAP_BLENDING_MULTIPLY", [bd]: "ENVMAP_BLENDING_MIX", [Td]: "ENVMAP_BLENDING_ADD" };
function Mx(i) {
  return i.envMap === !1 ? "ENVMAP_BLENDING_NONE" : yx[i.combine] || "ENVMAP_BLENDING_NONE";
}
function Sx(i, e, t, n) {
  let s = i.getContext(),
    r = t.defines,
    a = t.vertexShader,
    o = t.fragmentShader,
    l = _x(t),
    c = t.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE",
    h = vx(t),
    d = Mx(t),
    u = cx(t),
    p = hx(r),
    g = s.createProgram(),
    x,
    m,
    f = t.glslVersion
      ? "#version " +
        t.glslVersion +
        `
`
      : "";
  (t.isRawShaderMaterial
    ? ((x = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p].filter(fa)
        .join(`
`)),
      x.length > 0 &&
        (x += `
`),
      (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p].filter(fa).join(`
`)),
      m.length > 0 &&
        (m += `
`))
    : ((x = [
        rf(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        p,
        t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        t.batching ? "#define USE_BATCHING" : "",
        t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        t.instancing ? "#define USE_INSTANCING" : "",
        t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.map ? "#define USE_MAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + h : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.mapUv ? "#define MAP_UV " + t.mapUv : "",
        t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
        t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
        t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
        t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
        t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
        t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
        t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
        t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
        t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
        t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
        t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
        t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
        t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
        t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "",
        t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
        t.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv
          : "",
        t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
        t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
        t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
        t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
        t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
        t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
        t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexNormals ? "#define HAS_NORMAL" : "",
        t.vertexColors ? "#define USE_COLOR" : "",
        t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.skinning ? "#define USE_SKINNING" : "",
        t.morphTargets ? "#define USE_MORPHTARGETS" : "",
        t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        t.morphColors ? "#define USE_MORPHCOLORS" : "",
        t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
        t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + l : "",
        t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(fa).join(`
`)),
      (m = [
        rf(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        p,
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        t.map ? "#define USE_MAP" : "",
        t.matcap ? "#define USE_MATCAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + c : "",
        t.envMap ? "#define " + h : "",
        t.envMap ? "#define " + d : "",
        t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "",
        t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoat ? "#define USE_CLEARCOAT" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "",
        t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
        t.dispersion ? "#define USE_DISPERSION" : "",
        t.retroreflection ? "#define USE_RETROREFLECTION" : "",
        t.iridescence ? "#define USE_IRIDESCENCE" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaTest ? "#define USE_ALPHATEST" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.sheen ? "#define USE_SHEEN" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "",
        t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.gradientMap ? "#define USE_GRADIENTMAP" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + l : "",
        t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        t.toneMapping !== Yn ? "#define TONE_MAPPING" : "",
        t.toneMapping !== Yn ? He.tonemapping_pars_fragment : "",
        t.toneMapping !== Yn ? ox("toneMapping", t.toneMapping) : "",
        t.dithering ? "#define DITHERING" : "",
        t.opaque ? "#define OPAQUE" : "",
        He.colorspace_pars_fragment,
        rx("linearToOutputTexel", t.outputColorSpace),
        lx(),
        t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
        `
`,
      ].filter(fa).join(`
`))),
    (a = Ih(a)),
    (a = tf(a, t)),
    (a = nf(a, t)),
    (o = Ih(o)),
    (o = tf(o, t)),
    (o = nf(o, t)),
    (a = sf(a)),
    (o = sf(o)),
    t.isRawShaderMaterial !== !0 &&
      ((f = `#version 300 es
`),
      (x =
        [u, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        x),
      (m =
        [
          "#define varying in",
          t.glslVersion === gh ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          t.glslVersion === gh ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        m)));
  let M = f + x + a,
    w = f + m + o,
    T = Qd(s, s.VERTEX_SHADER, M),
    A = Qd(s, s.FRAGMENT_SHADER, w);
  (s.attachShader(g, T),
    s.attachShader(g, A),
    t.index0AttributeName !== void 0
      ? s.bindAttribLocation(g, 0, t.index0AttributeName)
      : t.hasPositionAttribute === !0 && s.bindAttribLocation(g, 0, "position"),
    s.linkProgram(g));
  function S(R) {
    if (i.debug.checkShaderErrors) {
      let L = s.getProgramInfoLog(g) || "",
        F = s.getShaderInfoLog(T) || "",
        D = s.getShaderInfoLog(A) || "",
        O = L.trim(),
        V = F.trim(),
        J = D.trim(),
        H = !0,
        K = !0;
      if (s.getProgramParameter(g, s.LINK_STATUS) === !1)
        if (((H = !1), typeof i.debug.onShaderError == "function")) i.debug.onShaderError(s, g, T, A);
        else {
          let W = ef(s, T, "vertex"),
            Q = ef(s, A, "fragment");
          Le(
            "WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(g, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              R.name +
              `
Material Type: ` +
              R.type +
              `

Program Info Log: ` +
              O +
              `
` +
              W +
              `
` +
              Q,
          );
        }
      else O !== "" ? Pe("WebGLProgram: Program Info Log:", O) : (V === "" || J === "") && (K = !1);
      K &&
        (R.diagnostics = {
          runnable: H,
          programLog: O,
          vertexShader: { log: V, prefix: x },
          fragmentShader: { log: J, prefix: m },
        });
    }
    (s.deleteShader(T), s.deleteShader(A), (_ = new Ks(s, g)), (b = ux(s, g)));
  }
  let _;
  this.getUniforms = function () {
    return (_ === void 0 && S(this), _);
  };
  let b;
  this.getAttributes = function () {
    return (b === void 0 && S(this), b);
  };
  let N = t.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (N === !1 && (N = s.getProgramParameter(g, tx)), N);
    }),
    (this.destroy = function () {
      (n.releaseStatesOfProgram(this), s.deleteProgram(g), (this.program = void 0));
    }),
    (this.type = t.shaderType),
    (this.name = t.shaderName),
    (this.id = nx++),
    (this.cacheKey = e),
    (this.usedTimes = 1),
    (this.program = g),
    (this.vertexShader = T),
    (this.fragmentShader = A),
    this
  );
}
var bx = 0,
  Lh = class {
    constructor() {
      ((this.shaderCache = new Map()), (this.materialCache = new Map()));
    }
    update(e, t, n) {
      let s = this._getShaderCacheForMaterial(e);
      return (
        s.has(t) === !1 && (s.add(t), t.usedTimes++),
        s.has(n) === !1 && (s.add(n), n.usedTimes++),
        this
      );
    }
    remove(e) {
      let t = this.materialCache.get(e);
      for (let n of t) (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
      return (this.materialCache.delete(e), this);
    }
    getVertexShaderStage(e) {
      return this._getShaderStage(e.vertexShader);
    }
    getFragmentShaderStage(e) {
      return this._getShaderStage(e.fragmentShader);
    }
    dispose() {
      (this.shaderCache.clear(), this.materialCache.clear());
    }
    _getShaderCacheForMaterial(e) {
      let t = this.materialCache,
        n = t.get(e);
      return (n === void 0 && ((n = new Set()), t.set(e, n)), n);
    }
    _getShaderStage(e) {
      let t = this.shaderCache,
        n = t.get(e);
      return (n === void 0 && ((n = new Dh(e)), t.set(e, n)), n);
    }
  },
  Dh = class {
    constructor(e) {
      ((this.id = bx++), (this.code = e), (this.usedTimes = 0));
    }
  };
function Tx(i) {
  return i === Ni || i === ca || i === ha;
}
function Ex(i, e, t, n, s, r) {
  let a = new Dr(),
    o = new Lh(),
    l = new Set(),
    c = [],
    h = new Map(),
    d = n.logarithmicDepthBuffer,
    u = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distance",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite",
    };
  function p(_) {
    return (l.add(_), _ === 0 ? "uv" : `uv${_}`);
  }
  function g(_, b, N, R, L, F) {
    let D = R.fog,
      O = L.geometry,
      V = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? R.environment : null,
      J =
        _.isMeshStandardMaterial ||
        (_.isMeshLambertMaterial && !_.envMap) ||
        (_.isMeshPhongMaterial && !_.envMap),
      H = e.get(_.envMap || V, J),
      K = u[_.type],
      W = n.precision;
    _.precision !== null &&
      ((W = n.getMaxPrecision(_.precision)),
      W !== _.precision &&
        Pe("WebGLProgram.getParameters:", _.precision, "not supported, using", W, "instead."));
    let Q = O.morphAttributes.position || O.morphAttributes.normal || O.morphAttributes.color,
      xe = Q !== void 0 ? Q.length : 0,
      ye = 0;
    (O.morphAttributes.position !== void 0 && (ye = 1),
      O.morphAttributes.normal !== void 0 && (ye = 2),
      O.morphAttributes.color !== void 0 && (ye = 3));
    let qe, Z, pe, Se;
    if (K) {
      let de = $n[K];
      ((qe = de.vertexShader), (Z = de.fragmentShader));
    } else {
      ((qe = _.vertexShader), (Z = _.fragmentShader));
      let de = o.getVertexShaderStage(_),
        Ge = o.getFragmentShaderStage(_);
      (o.update(_, de, Ge), (pe = de.id), (Se = Ge.id));
    }
    let Ie = i.getRenderTarget(),
      me = i.state.buffers.depth.getReversed(),
      ze = L.isInstancedMesh === !0,
      St = L.isBatchedMesh === !0,
      De = !!_.map,
      tt = !!_.matcap,
      ct = !!H,
      Ye = ct && H.isPMREMTexture === !0,
      Ut = !!_.aoMap,
      xt = !!_.lightMap,
      fn = !!_.bumpMap && _.wireframe === !1,
      ht = !!_.normalMap,
      Tn = !!_.displacementMap,
      Ft = !!_.emissiveMap,
      rn = !!_.metalnessMap,
      pn = !!_.roughnessMap,
      mn = _.anisotropy > 0,
      U = _.clearcoat > 0,
      gn = _.diffuseRoughness > 0,
      ut = _.dispersion > 0,
      dt = _.retroreflectivity > 0,
      re = _.iridescence > 0,
      wt = _.sheen > 0,
      Ne = _.transmission > 0,
      Be = mn && !!_.anisotropyMap,
      E = U && !!_.clearcoatMap,
      v = U && !!_.clearcoatNormalMap,
      B = U && !!_.clearcoatRoughnessMap,
      j = gn && !!_.diffuseRoughnessMap,
      $ = re && !!_.iridescenceMap,
      ie = re && !!_.iridescenceThicknessMap,
      ae = wt && !!_.sheenColorMap,
      q = wt && !!_.sheenRoughnessMap,
      Y = !!_.specularMap,
      se = !!_.specularColorMap,
      Me = !!_.specularIntensityMap,
      C = Ne && !!_.transmissionMap,
      X = Ne && !!_.thicknessMap,
      ee = !!_.gradientMap,
      ne = !!_.alphaMap,
      he = _.alphaTest > 0,
      ue = !!_.alphaHash,
      Ue = !!_.extensions,
      te = Yn;
    _.toneMapped && (Ie === null || Ie.isXRRenderTarget === !0) && (te = i.toneMapping);
    let ke = Ye ? (H.isCompressedCubeTexture ? H.image[0].mipmaps : H.mipmaps) : null,
      we = {
        shaderID: K,
        shaderType: _.type,
        shaderName: _.name,
        vertexShader: qe,
        fragmentShader: Z,
        defines: _.defines,
        customVertexShaderID: pe,
        customFragmentShaderID: Se,
        isRawShaderMaterial: _.isRawShaderMaterial === !0,
        glslVersion: _.glslVersion,
        precision: W,
        batching: St,
        batchingColor: St && L._colorsTexture !== null,
        instancing: ze,
        instancingColor: ze && L.instanceColor !== null,
        instancingMorph: ze && L.morphTexture !== null,
        outputColorSpace:
          Ie === null
            ? i.outputColorSpace
            : Ie.isXRRenderTarget === !0
              ? Ie.texture.colorSpace
              : Xe.workingColorSpace,
        alphaToCoverage: !!_.alphaToCoverage,
        map: De,
        matcap: tt,
        envMap: ct,
        envMapMode: ct && H.mapping,
        envMapPMREM: Ye,
        envMapMaxLod: Ye ? ke.length - 1 : null,
        envMapSize: Ye ? ke[0].width : null,
        aoMap: Ut,
        lightMap: xt,
        bumpMap: fn,
        normalMap: ht,
        displacementMap: Tn,
        emissiveMap: Ft,
        normalMapObjectSpace: ht && _.normalMapType === Ad,
        normalMapTangentSpace: ht && _.normalMapType === Bl,
        packedNormalMap: ht && _.normalMapType === Bl && Tx(_.normalMap.format),
        metalnessMap: rn,
        roughnessMap: pn,
        anisotropy: mn,
        anisotropyMap: Be,
        clearcoat: U,
        clearcoatMap: E,
        clearcoatNormalMap: v,
        clearcoatRoughnessMap: B,
        diffuseRoughness: gn,
        diffuseRoughnessMap: j,
        dispersion: ut,
        retroreflection: dt,
        iridescence: re,
        iridescenceMap: $,
        iridescenceThicknessMap: ie,
        sheen: wt,
        sheenColorMap: ae,
        sheenRoughnessMap: q,
        specularMap: Y,
        specularColorMap: se,
        specularIntensityMap: Me,
        transmission: Ne,
        transmissionMap: C,
        thicknessMap: X,
        gradientMap: ee,
        opaque: _.transparent === !1 && _.blending === Js && _.alphaToCoverage === !1,
        alphaMap: ne,
        alphaTest: he,
        alphaHash: ue,
        combine: _.combine,
        mapUv: De && p(_.map.channel),
        aoMapUv: Ut && p(_.aoMap.channel),
        lightMapUv: xt && p(_.lightMap.channel),
        bumpMapUv: fn && p(_.bumpMap.channel),
        normalMapUv: ht && p(_.normalMap.channel),
        displacementMapUv: Tn && p(_.displacementMap.channel),
        emissiveMapUv: Ft && p(_.emissiveMap.channel),
        metalnessMapUv: rn && p(_.metalnessMap.channel),
        roughnessMapUv: pn && p(_.roughnessMap.channel),
        anisotropyMapUv: Be && p(_.anisotropyMap.channel),
        clearcoatMapUv: E && p(_.clearcoatMap.channel),
        clearcoatNormalMapUv: v && p(_.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: B && p(_.clearcoatRoughnessMap.channel),
        diffuseRoughnessMapUv: j && p(_.diffuseRoughnessMap.channel),
        iridescenceMapUv: $ && p(_.iridescenceMap.channel),
        iridescenceThicknessMapUv: ie && p(_.iridescenceThicknessMap.channel),
        sheenColorMapUv: ae && p(_.sheenColorMap.channel),
        sheenRoughnessMapUv: q && p(_.sheenRoughnessMap.channel),
        specularMapUv: Y && p(_.specularMap.channel),
        specularColorMapUv: se && p(_.specularColorMap.channel),
        specularIntensityMapUv: Me && p(_.specularIntensityMap.channel),
        transmissionMapUv: C && p(_.transmissionMap.channel),
        thicknessMapUv: X && p(_.thicknessMap.channel),
        alphaMapUv: ne && p(_.alphaMap.channel),
        vertexTangents: !!O.attributes.tangent && (ht || mn),
        vertexNormals: !!O.attributes.normal,
        vertexColors: _.vertexColors,
        vertexAlphas: _.vertexColors === !0 && !!O.attributes.color && O.attributes.color.itemSize === 4,
        pointsUvs: L.isPoints === !0 && !!O.attributes.uv && (De || ne),
        fog: !!D,
        useFog: _.fog === !0,
        fogExp2: !!D && D.isFogExp2,
        flatShading:
          _.wireframe === !1 &&
          (_.flatShading === !0 ||
            (O.attributes.normal === void 0 &&
              ht === !1 &&
              (_.isMeshLambertMaterial ||
                _.isMeshPhongMaterial ||
                _.isMeshStandardMaterial ||
                _.isMeshPhysicalMaterial))),
        sizeAttenuation: _.sizeAttenuation === !0,
        logarithmicDepthBuffer: d,
        reversedDepthBuffer: me,
        skinning: L.isSkinnedMesh === !0,
        hasPositionAttribute: O.attributes.position !== void 0,
        morphTargets: O.morphAttributes.position !== void 0,
        morphNormals: O.morphAttributes.normal !== void 0,
        morphColors: O.morphAttributes.color !== void 0,
        morphTargetsCount: xe,
        morphTextureStride: ye,
        numSunLights: b.sun.length,
        numDirLights: b.directional.length,
        numPointLights: b.point.length,
        numSpotLights: b.spot.length,
        numSpotLightMaps: b.spotLightMap.length,
        numRectAreaLights: b.rectArea.length,
        numHemiLights: b.hemi.length,
        numSunLightShadows: b.sunShadowMap.length,
        numDirLightShadows: b.directionalShadowMap.length,
        numPointLightShadows: b.pointShadowMap.length,
        numSpotLightShadows: b.spotShadowMap.length,
        numSpotLightShadowsWithMaps: b.numSpotLightShadowsWithMaps,
        numLightProbeGrids: F.filter((de) => de.texture !== null).length,
        numClippingPlanes: r.numPlanes,
        numClipIntersection: r.numIntersection,
        dithering: _.dithering,
        shadowMapEnabled: i.shadowMap.enabled && N.length > 0,
        shadowMapType: i.shadowMap.type,
        toneMapping: te,
        decodeVideoTexture: De && _.map.isVideoTexture === !0 && Xe.getTransfer(_.map.colorSpace) === Qe,
        decodeVideoTextureEmissive:
          Ft && _.emissiveMap.isVideoTexture === !0 && Xe.getTransfer(_.emissiveMap.colorSpace) === Qe,
        premultipliedAlpha: _.premultipliedAlpha,
        doubleSided: _.side === qt,
        flipSided: _.side === Et,
        useDepthPacking: _.depthPacking >= 0,
        depthPacking: _.depthPacking || 0,
        index0AttributeName: _.index0AttributeName,
        extensionClipCullDistance:
          Ue && _.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw: ((Ue && _.extensions.multiDraw === !0) || St) && t.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"),
        customProgramCacheKey: _.customProgramCacheKey(),
      };
    return (
      (we.vertexUv1s = l.has(1)),
      (we.vertexUv2s = l.has(2)),
      (we.vertexUv3s = l.has(3)),
      l.clear(),
      we
    );
  }
  function x(_) {
    let b = [];
    if (
      (_.shaderID ? b.push(_.shaderID) : (b.push(_.customVertexShaderID), b.push(_.customFragmentShaderID)),
      _.defines !== void 0)
    )
      for (let N in _.defines) (b.push(N), b.push(_.defines[N]));
    return (_.isRawShaderMaterial === !1 && (m(b, _), f(b, _)), b.push(_.customProgramCacheKey), b.join());
  }
  function m(_, b) {
    (_.push(b.precision),
      _.push(b.outputColorSpace),
      _.push(b.envMapMode),
      _.push(b.envMapPMREM),
      _.push(b.envMapMaxLod),
      _.push(b.envMapSize),
      _.push(b.mapUv),
      _.push(b.alphaMapUv),
      _.push(b.lightMapUv),
      _.push(b.aoMapUv),
      _.push(b.bumpMapUv),
      _.push(b.normalMapUv),
      _.push(b.displacementMapUv),
      _.push(b.emissiveMapUv),
      _.push(b.metalnessMapUv),
      _.push(b.roughnessMapUv),
      _.push(b.anisotropyMapUv),
      _.push(b.clearcoatMapUv),
      _.push(b.clearcoatNormalMapUv),
      _.push(b.clearcoatRoughnessMapUv),
      _.push(b.diffuseRoughnessMapUv),
      _.push(b.iridescenceMapUv),
      _.push(b.iridescenceThicknessMapUv),
      _.push(b.sheenColorMapUv),
      _.push(b.sheenRoughnessMapUv),
      _.push(b.specularMapUv),
      _.push(b.specularColorMapUv),
      _.push(b.specularIntensityMapUv),
      _.push(b.transmissionMapUv),
      _.push(b.thicknessMapUv),
      _.push(b.combine),
      _.push(b.fogExp2),
      _.push(b.sizeAttenuation),
      _.push(b.morphTargetsCount),
      _.push(b.numSunLights),
      _.push(b.numDirLights),
      _.push(b.numPointLights),
      _.push(b.numSpotLights),
      _.push(b.numSpotLightMaps),
      _.push(b.numHemiLights),
      _.push(b.numRectAreaLights),
      _.push(b.numSunLightShadows),
      _.push(b.numDirLightShadows),
      _.push(b.numPointLightShadows),
      _.push(b.numSpotLightShadows),
      _.push(b.numSpotLightShadowsWithMaps),
      _.push(b.numLightProbeGrids),
      _.push(b.shadowMapType),
      _.push(b.toneMapping),
      _.push(b.numClippingPlanes),
      _.push(b.numClipIntersection),
      _.push(b.depthPacking));
  }
  function f(_, b) {
    (a.disableAll(),
      b.instancing && a.enable(0),
      b.instancingColor && a.enable(1),
      b.instancingMorph && a.enable(2),
      b.matcap && a.enable(3),
      b.envMap && a.enable(4),
      b.normalMapObjectSpace && a.enable(5),
      b.normalMapTangentSpace && a.enable(6),
      b.clearcoat && a.enable(7),
      b.iridescence && a.enable(8),
      b.alphaTest && a.enable(9),
      b.vertexColors && a.enable(10),
      b.vertexAlphas && a.enable(11),
      b.vertexUv1s && a.enable(12),
      b.vertexUv2s && a.enable(13),
      b.vertexUv3s && a.enable(14),
      b.vertexTangents && a.enable(15),
      b.anisotropy && a.enable(16),
      b.alphaHash && a.enable(17),
      b.batching && a.enable(18),
      b.dispersion && a.enable(19),
      b.retroreflection && a.enable(24),
      b.diffuseRoughness && a.enable(25),
      b.batchingColor && a.enable(20),
      b.gradientMap && a.enable(21),
      b.packedNormalMap && a.enable(22),
      b.vertexNormals && a.enable(23),
      _.push(a.mask),
      a.disableAll(),
      b.fog && a.enable(0),
      b.useFog && a.enable(1),
      b.flatShading && a.enable(2),
      b.logarithmicDepthBuffer && a.enable(3),
      b.reversedDepthBuffer && a.enable(4),
      b.skinning && a.enable(5),
      b.morphTargets && a.enable(6),
      b.morphNormals && a.enable(7),
      b.morphColors && a.enable(8),
      b.premultipliedAlpha && a.enable(9),
      b.shadowMapEnabled && a.enable(10),
      b.doubleSided && a.enable(11),
      b.flipSided && a.enable(12),
      b.useDepthPacking && a.enable(13),
      b.dithering && a.enable(14),
      b.transmission && a.enable(15),
      b.sheen && a.enable(16),
      b.opaque && a.enable(17),
      b.pointsUvs && a.enable(18),
      b.decodeVideoTexture && a.enable(19),
      b.decodeVideoTextureEmissive && a.enable(20),
      b.alphaToCoverage && a.enable(21),
      b.numLightProbeGrids > 0 && a.enable(22),
      b.hasPositionAttribute && a.enable(23),
      _.push(a.mask));
  }
  function M(_) {
    let b = u[_.type],
      N;
    if (b) {
      let R = $n[b];
      N = ui.clone(R.uniforms);
    } else N = _.uniforms;
    return N;
  }
  function w(_, b) {
    let N = h.get(b);
    return (N !== void 0 ? ++N.usedTimes : ((N = new Sx(i, b, _, s)), c.push(N), h.set(b, N)), N);
  }
  function T(_) {
    if (--_.usedTimes === 0) {
      let b = c.indexOf(_);
      ((c[b] = c[c.length - 1]), c.pop(), h.delete(_.cacheKey), _.destroy());
    }
  }
  function A(_) {
    o.remove(_);
  }
  function S() {
    o.dispose();
  }
  return {
    getParameters: g,
    getProgramCacheKey: x,
    getUniforms: M,
    acquireProgram: w,
    releaseProgram: T,
    releaseShaderCache: A,
    programs: c,
    dispose: S,
  };
}
function wx() {
  let i = new WeakMap();
  function e(a) {
    return i.has(a);
  }
  function t(a) {
    let o = i.get(a);
    return (o === void 0 && ((o = {}), i.set(a, o)), o);
  }
  function n(a) {
    i.delete(a);
  }
  function s(a, o, l) {
    i.get(a)[o] = l;
  }
  function r() {
    i = new WeakMap();
  }
  return { has: e, get: t, remove: n, update: s, dispose: r };
}
function Ax(i, e) {
  return i.groupOrder !== e.groupOrder
    ? i.groupOrder - e.groupOrder
    : i.renderOrder !== e.renderOrder
      ? i.renderOrder - e.renderOrder
      : i.material.id !== e.material.id
        ? i.material.id - e.material.id
        : i.materialVariant !== e.materialVariant
          ? i.materialVariant - e.materialVariant
          : i.z !== e.z
            ? i.z - e.z
            : i.id - e.id;
}
function af(i, e) {
  return i.groupOrder !== e.groupOrder
    ? i.groupOrder - e.groupOrder
    : i.renderOrder !== e.renderOrder
      ? i.renderOrder - e.renderOrder
      : i.z !== e.z
        ? e.z - i.z
        : i.id - e.id;
}
function of() {
  let i = [],
    e = 0,
    t = [],
    n = [],
    s = [];
  function r() {
    ((e = 0), (t.length = 0), (n.length = 0), (s.length = 0));
  }
  function a(u) {
    let p = 0;
    return (u.isInstancedMesh && (p += 2), u.isSkinnedMesh && (p += 1), p);
  }
  function o(u, p, g, x, m, f) {
    let M = i[e];
    return (
      M === void 0
        ? ((M = {
            id: u.id,
            object: u,
            geometry: p,
            material: g,
            materialVariant: a(u),
            groupOrder: x,
            renderOrder: u.renderOrder,
            z: m,
            group: f,
          }),
          (i[e] = M))
        : ((M.id = u.id),
          (M.object = u),
          (M.geometry = p),
          (M.material = g),
          (M.materialVariant = a(u)),
          (M.groupOrder = x),
          (M.renderOrder = u.renderOrder),
          (M.z = m),
          (M.group = f)),
      e++,
      M
    );
  }
  function l(u, p, g, x, m, f, M) {
    M.reversedDepth === !0 && (m = -m);
    let w = o(u, p, g, x, m, f);
    g.transmission > 0 ? n.push(w) : g.transparent === !0 ? s.push(w) : t.push(w);
  }
  function c(u, p, g, x, m, f) {
    let M = o(u, p, g, x, m, f);
    g.transmission > 0 ? n.unshift(M) : g.transparent === !0 ? s.unshift(M) : t.unshift(M);
  }
  function h(u, p) {
    (t.length > 1 && t.sort(u || Ax), n.length > 1 && n.sort(p || af), s.length > 1 && s.sort(p || af));
  }
  function d() {
    for (let u = e, p = i.length; u < p; u++) {
      let g = i[u];
      if (g.id === null) break;
      ((g.id = null), (g.object = null), (g.geometry = null), (g.material = null), (g.group = null));
    }
  }
  return { opaque: t, transmissive: n, transparent: s, init: r, push: l, unshift: c, finish: d, sort: h };
}
function Rx() {
  let i = new WeakMap();
  function e(n, s) {
    let r = i.get(n),
      a;
    return (
      r === void 0
        ? ((a = new of()), i.set(n, [a]))
        : s >= r.length
          ? ((a = new of()), r.push(a))
          : (a = r[s]),
      a
    );
  }
  function t() {
    i = new WeakMap();
  }
  return { get: e, dispose: t };
}
function Cx() {
  let i = {};
  return {
    get: function (e) {
      if (i[e.id] !== void 0) return i[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = { direction: new P(), color: new Ce() };
          break;
        case "SpotLight":
          t = {
            position: new P(),
            direction: new P(),
            color: new Ce(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          t = { position: new P(), color: new Ce(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          t = { direction: new P(), skyColor: new Ce(), groundColor: new Ce() };
          break;
        case "RectAreaLight":
          t = { color: new Ce(), position: new P(), halfWidth: new P(), halfHeight: new P() };
          break;
      }
      return ((i[e.id] = t), t);
    },
  };
}
function Px() {
  let i = {};
  return {
    get: function (e) {
      if (i[e.id] !== void 0) return i[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ce(),
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ce(),
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ce(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((i[e.id] = t), t);
    },
  };
}
var Ix = 0;
function Lx(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Dx(i) {
  let e = new Cx(),
    t = Px(),
    n = {
      version: 0,
      hash: {
        sunLength: -1,
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numSunShadows: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
      },
      ambient: [0, 0, 0],
      sun: [],
      sunShadow: [],
      sunShadowMap: [],
      sunShadowMatrix: [],
      sunShadowCascade: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
    },
    s = new P(),
    r = new et(),
    a = new et();
  function o(c) {
    let h = 0,
      d = 0,
      u = 0,
      p = 0,
      g = 0,
      x = 0,
      m = 0,
      f = 0,
      M = 0,
      w = 0,
      T = 0,
      A = 0,
      S = 0,
      _ = 0,
      b = 0,
      N = 0;
    c.sort(Lx);
    for (let L = 0, F = c.length; L < F; L++) {
      let D = c[L],
        O = D.color,
        V = D.intensity,
        J = D.distance,
        H = null;
      if (
        (D.shadow &&
          D.shadow.map &&
          (D.shadow.map.texture.format === Ni
            ? (H = D.shadow.map.texture)
            : (H = D.shadow.map.depthTexture || D.shadow.map.texture)),
        D.isAmbientLight)
      )
        ((h += O.r * V), (d += O.g * V), (u += O.b * V));
      else if (D.isSunLight) {
        let K = e.get(D);
        if ((K.color.copy(D.color).multiplyScalar(D.intensity), D.castShadow)) {
          let W = D.shadow,
            Q = t.get(D);
          ((Q.shadowIntensity = W.intensity),
            (Q.shadowBias = W.bias),
            (Q.shadowNormalBias = W.normalBias),
            (Q.shadowRadius = W.radius),
            Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),
            (n.sunShadow[g] = Q),
            (n.sunShadowMap[g] = H));
          let xe = W.getViewportCount();
          for (let ye = 0; ye < xe; ye++)
            ((n.sunShadowMatrix[x + ye] = W.getMatrix(ye)),
              (n.sunShadowCascade[x + ye] = W._cascadeData[ye]));
          ((x += xe), g++);
        }
        ((n.sun[p] = K), p++);
      } else if (D.isDirectionalLight) {
        let K = e.get(D);
        if ((K.color.copy(D.color).multiplyScalar(D.intensity), D.castShadow)) {
          let W = D.shadow,
            Q = t.get(D);
          ((Q.shadowIntensity = W.intensity),
            (Q.shadowBias = W.bias),
            (Q.shadowNormalBias = W.normalBias),
            (Q.shadowRadius = W.radius),
            (Q.shadowMapSize = W.mapSize),
            (n.directionalShadow[m] = Q),
            (n.directionalShadowMap[m] = H),
            (n.directionalShadowMatrix[m] = D.shadow.matrix),
            A++);
        }
        ((n.directional[m] = K), m++);
      } else if (D.isSpotLight) {
        let K = e.get(D);
        (K.position.setFromMatrixPosition(D.matrixWorld),
          K.color.copy(O).multiplyScalar(V),
          (K.distance = J),
          (K.coneCos = Math.cos(D.angle)),
          (K.penumbraCos = Math.cos(D.angle * (1 - D.penumbra))),
          (K.decay = D.decay),
          (n.spot[M] = K));
        let W = D.shadow;
        if (
          (D.map && ((n.spotLightMap[b] = D.map), b++, W.updateMatrices(D), D.castShadow && N++),
          (n.spotLightMatrix[M] = W.matrix),
          D.castShadow)
        ) {
          let Q = t.get(D);
          ((Q.shadowIntensity = W.intensity),
            (Q.shadowBias = W.bias),
            (Q.shadowNormalBias = W.normalBias),
            (Q.shadowRadius = W.radius),
            (Q.shadowMapSize = W.mapSize),
            (n.spotShadow[M] = Q),
            (n.spotShadowMap[M] = H),
            _++);
        }
        M++;
      } else if (D.isRectAreaLight) {
        let K = e.get(D);
        (K.color.copy(O).multiplyScalar(V),
          K.halfWidth.set(D.width * 0.5, 0, 0),
          K.halfHeight.set(0, D.height * 0.5, 0),
          (n.rectArea[w] = K),
          w++);
      } else if (D.isPointLight) {
        let K = e.get(D);
        if (
          (K.color.copy(D.color).multiplyScalar(D.intensity),
          (K.distance = D.distance),
          (K.decay = D.decay),
          D.castShadow)
        ) {
          let W = D.shadow,
            Q = t.get(D);
          ((Q.shadowIntensity = W.intensity),
            (Q.shadowBias = W.bias),
            (Q.shadowNormalBias = W.normalBias),
            (Q.shadowRadius = W.radius),
            (Q.shadowMapSize = W.mapSize),
            (Q.shadowCameraNear = W.camera.near),
            (Q.shadowCameraFar = W.camera.far),
            (n.pointShadow[f] = Q),
            (n.pointShadowMap[f] = H),
            (n.pointShadowMatrix[f] = D.shadow.matrix),
            S++);
        }
        ((n.point[f] = K), f++);
      } else if (D.isHemisphereLight) {
        let K = e.get(D);
        (K.skyColor.copy(D.color).multiplyScalar(V),
          K.groundColor.copy(D.groundColor).multiplyScalar(V),
          (n.hemi[T] = K),
          T++);
      }
    }
    (w > 0 &&
      (i.has("OES_texture_float_linear") === !0
        ? ((n.rectAreaLTC1 = fe.LTC_FLOAT_1), (n.rectAreaLTC2 = fe.LTC_FLOAT_2))
        : ((n.rectAreaLTC1 = fe.LTC_HALF_1), (n.rectAreaLTC2 = fe.LTC_HALF_2))),
      (n.ambient[0] = h),
      (n.ambient[1] = d),
      (n.ambient[2] = u));
    let R = n.hash;
    (R.sunLength !== p ||
      R.directionalLength !== m ||
      R.pointLength !== f ||
      R.spotLength !== M ||
      R.rectAreaLength !== w ||
      R.hemiLength !== T ||
      R.numSunShadows !== g ||
      R.numDirectionalShadows !== A ||
      R.numPointShadows !== S ||
      R.numSpotShadows !== _ ||
      R.numSpotMaps !== b) &&
      ((n.sun.length = p),
      (n.directional.length = m),
      (n.spot.length = M),
      (n.rectArea.length = w),
      (n.point.length = f),
      (n.hemi.length = T),
      (n.sunShadow.length = g),
      (n.sunShadowMap.length = g),
      (n.sunShadowMatrix.length = x),
      (n.sunShadowCascade.length = x),
      (n.directionalShadow.length = A),
      (n.directionalShadowMap.length = A),
      (n.directionalShadowMatrix.length = A),
      (n.pointShadow.length = S),
      (n.pointShadowMap.length = S),
      (n.pointShadowMatrix.length = S),
      (n.spotShadow.length = _),
      (n.spotShadowMap.length = _),
      (n.spotLightMatrix.length = _ + b - N),
      (n.spotLightMap.length = b),
      (n.numSpotLightShadowsWithMaps = N),
      (R.sunLength = p),
      (R.directionalLength = m),
      (R.pointLength = f),
      (R.spotLength = M),
      (R.rectAreaLength = w),
      (R.hemiLength = T),
      (R.numSunShadows = g),
      (R.numDirectionalShadows = A),
      (R.numPointShadows = S),
      (R.numSpotShadows = _),
      (R.numSpotMaps = b),
      (n.version = Ix++));
  }
  function l(c, h) {
    let d = 0,
      u = 0,
      p = 0,
      g = 0,
      x = 0,
      m = 0,
      f = h.matrixWorldInverse;
    for (let M = 0, w = c.length; M < w; M++) {
      let T = c[M];
      if (T.isSunLight) {
        let A = n.sun[d];
        (A.direction.setFromMatrixPosition(T.matrixWorld), A.direction.transformDirection(f), d++);
      } else if (T.isDirectionalLight) {
        let A = n.directional[u];
        (A.direction.setFromMatrixPosition(T.matrixWorld),
          s.setFromMatrixPosition(T.target.matrixWorld),
          A.direction.sub(s),
          A.direction.transformDirection(f),
          u++);
      } else if (T.isSpotLight) {
        let A = n.spot[g];
        (A.position.setFromMatrixPosition(T.matrixWorld),
          A.position.applyMatrix4(f),
          A.direction.setFromMatrixPosition(T.matrixWorld),
          s.setFromMatrixPosition(T.target.matrixWorld),
          A.direction.sub(s),
          A.direction.transformDirection(f),
          g++);
      } else if (T.isRectAreaLight) {
        let A = n.rectArea[x];
        (A.position.setFromMatrixPosition(T.matrixWorld),
          A.position.applyMatrix4(f),
          a.identity(),
          r.copy(T.matrixWorld),
          r.premultiply(f),
          a.extractRotation(r),
          A.halfWidth.set(T.width * 0.5, 0, 0),
          A.halfHeight.set(0, T.height * 0.5, 0),
          A.halfWidth.applyMatrix4(a),
          A.halfHeight.applyMatrix4(a),
          x++);
      } else if (T.isPointLight) {
        let A = n.point[p];
        (A.position.setFromMatrixPosition(T.matrixWorld), A.position.applyMatrix4(f), p++);
      } else if (T.isHemisphereLight) {
        let A = n.hemi[m];
        (A.direction.setFromMatrixPosition(T.matrixWorld), A.direction.transformDirection(f), m++);
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}
function lf(i) {
  let e = new Dx(i),
    t = [],
    n = [],
    s = [];
  function r(d) {
    ((h.camera = d), (t.length = 0), (n.length = 0), (s.length = 0));
  }
  function a(d) {
    d.isLightProbeGrid ? s.push(d) : t.push(d);
  }
  function o(d) {
    n.push(d);
  }
  function l() {
    (e.setup(t), s.sort((d, u) => d.priority - u.priority || d.id - u.id));
  }
  function c(d) {
    e.setupView(t, d);
  }
  let h = {
    lightsArray: t,
    shadowsArray: n,
    lightProbeGridArray: s,
    camera: null,
    lights: e,
    transmissionRenderTarget: {},
    textureUnits: 0,
  };
  return { init: r, state: h, setupLights: l, setupLightsView: c, pushLight: a, pushShadow: o };
}
function Nx(i) {
  let e = new WeakMap();
  function t(s, r = 0) {
    let a = e.get(s),
      o;
    return (
      a === void 0
        ? ((o = new lf(i)), e.set(s, [o]))
        : r >= a.length
          ? ((o = new lf(i)), a.push(o))
          : (o = a[r]),
      o
    );
  }
  function n() {
    e = new WeakMap();
  }
  return { get: t, dispose: n };
}
var Ux = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  Fx = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,
  Ox = [new P(1, 0, 0), new P(-1, 0, 0), new P(0, 1, 0), new P(0, -1, 0), new P(0, 0, 1), new P(0, 0, -1)],
  Bx = [new P(0, -1, 0), new P(0, -1, 0), new P(0, 0, 1), new P(0, 0, -1), new P(0, -1, 0), new P(0, -1, 0)],
  cf = new et(),
  da = new P(),
  wh = new P();
function zx(i, e, t) {
  let n = new Ei(),
    s = new ce(),
    r = new ce(),
    a = new rt(),
    o = new Go(),
    l = new Ho(),
    c = {},
    h = t.maxTextureSize,
    d = { [Li]: Et, [Et]: Li, [qt]: qt },
    u = new nt({
      defines: { VSM_SAMPLES: 8 },
      uniforms: { shadow_pass: { value: null }, resolution: { value: new ce() }, radius: { value: 4 } },
      vertexShader: Ux,
      fragmentShader: Fx,
    }),
    p = u.clone();
  p.defines.HORIZONTAL_PASS = 1;
  let g = new at();
  g.setAttribute("position", new yt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let x = new $e(g, u),
    m = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = ji));
  let f = this.type;
  this.render = function (S, _, b) {
    if (m.enabled === !1 || (m.autoUpdate === !1 && m.needsUpdate === !1) || S.length === 0) return;
    this.type === sd &&
      (Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),
      (this.type = ji));
    let N = i.getRenderTarget(),
      R = i.getActiveCubeFace(),
      L = i.getActiveMipmapLevel(),
      F = i.state;
    (F.setBlending(li),
      F.buffers.depth.getReversed() === !0
        ? F.buffers.color.setClear(0, 0, 0, 0)
        : F.buffers.color.setClear(1, 1, 1, 1),
      F.buffers.depth.setTest(!0),
      F.setScissorTest(!1));
    let D = f !== this.type;
    D &&
      _.traverse(function (O) {
        O.material &&
          (Array.isArray(O.material)
            ? O.material.forEach((V) => (V.needsUpdate = !0))
            : (O.material.needsUpdate = !0));
      });
    for (let O = 0, V = S.length; O < V; O++) {
      let J = S[O],
        H = J.shadow;
      if (H === void 0) {
        Pe("WebGLShadowMap:", J, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      s.copy(H.mapSize);
      let K = H.getFrameExtents();
      (s.multiply(K),
        r.copy(H.mapSize),
        (s.x > h || s.y > h) &&
          (s.x > h && ((r.x = Math.floor(h / K.x)), (s.x = r.x * K.x), (H.mapSize.x = r.x)),
          s.y > h && ((r.y = Math.floor(h / K.y)), (s.y = r.y * K.y), (H.mapSize.y = r.y))));
      let W = i.state.buffers.depth.getReversed();
      if (((H.camera._reversedDepth = W), H.map === null || D === !0)) {
        if (
          (H.map !== null &&
            (H.map.depthTexture !== null && (H.map.depthTexture.dispose(), (H.map.depthTexture = null)),
            H.map.dispose()),
          this.type === Zs)
        ) {
          if (J.isPointLight) {
            Pe(
              "WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.",
            );
            continue;
          }
          ((H.map = new Mt(s.x, s.y, {
            format: Ni,
            type: Rt,
            minFilter: jt,
            magFilter: jt,
            generateMipmaps: !1,
          })),
            (H.map.texture.name = J.name + ".shadowMap"),
            (H.map.depthTexture = new ai(s.x, s.y, Mn)),
            (H.map.depthTexture.name = J.name + ".shadowMapDepth"),
            (H.map.depthTexture.format = Vn),
            (H.map.depthTexture.compareFunction = null),
            (H.map.depthTexture.minFilter = mt),
            (H.map.depthTexture.magFilter = mt));
        } else
          (J.isPointLight
            ? ((H.map = new pa(s.x)), (H.map.depthTexture = new zr(s.x, Un)))
            : ((H.map = new Mt(s.x, s.y)), (H.map.depthTexture = new ai(s.x, s.y, Un))),
            (H.map.depthTexture.name = J.name + ".shadowMap"),
            (H.map.depthTexture.format = Vn),
            this.type === ji
              ? ((H.map.depthTexture.compareFunction = W ? fh : dh),
                (H.map.depthTexture.minFilter = jt),
                (H.map.depthTexture.magFilter = jt))
              : ((H.map.depthTexture.compareFunction = null),
                (H.map.depthTexture.minFilter = mt),
                (H.map.depthTexture.magFilter = mt)));
        H.camera.updateProjectionMatrix();
      }
      H.map.isWebGLCubeRenderTarget !== !0 &&
        (H.map.width !== s.x || H.map.height !== s.y) &&
        H.map.setSize(s.x, s.y);
      let Q = H.map.isWebGLCubeRenderTarget ? 6 : H.getViewportCount();
      J.isPointLight !== !0 && H.updateMatrices(J, b);
      let xe = (H.camera.layers.mask & 4294967294) !== 0 ? H.camera.layers : b.layers;
      for (let ye = 0; ye < Q; ye++) {
        let qe = H.getCamera(ye);
        if (J.isPointLight) {
          let Z = H.camera,
            pe = H.matrix,
            Se = J.distance || Z.far;
          (Se !== Z.far && ((Z.far = Se), Z.updateProjectionMatrix()),
            da.setFromMatrixPosition(J.matrixWorld),
            Z.position.copy(da),
            wh.copy(Z.position),
            wh.add(Ox[ye]),
            Z.up.copy(Bx[ye]),
            Z.lookAt(wh),
            Z.updateMatrixWorld(),
            pe.makeTranslation(-da.x, -da.y, -da.z),
            cf.multiplyMatrices(Z.projectionMatrix, Z.matrixWorldInverse),
            H._frustum.setFromProjectionMatrix(cf, Z.coordinateSystem, Z.reversedDepth));
        }
        if (H.map.isWebGLCubeRenderTarget) (i.setRenderTarget(H.map, ye), i.clear());
        else {
          ye === 0 && (i.setRenderTarget(H.map), i.clear());
          let Z = H.getViewport(ye);
          (a.set(r.x * Z.x, r.y * Z.y, r.x * Z.z, r.y * Z.w), F.viewport(a));
        }
        ((n = H.getFrustum(ye)), T(_, b, qe, J, xe, this.type));
      }
      (H.isPointLightShadow !== !0 && this.type === Zs && M(H, b), (H.needsUpdate = !1));
    }
    ((f = this.type), (m.needsUpdate = !1), i.setRenderTarget(N, R, L));
  };
  function M(S, _) {
    let b = e.update(x);
    (u.defines.VSM_SAMPLES !== S.blurSamples &&
      ((u.defines.VSM_SAMPLES = S.blurSamples),
      (p.defines.VSM_SAMPLES = S.blurSamples),
      (u.needsUpdate = !0),
      (p.needsUpdate = !0)),
      S.mapPass === null
        ? (S.mapPass = new Mt(s.x, s.y, { format: Ni, type: Rt }))
        : (S.mapPass.width !== S.map.width || S.mapPass.height !== S.map.height) &&
          S.mapPass.setSize(S.map.width, S.map.height),
      (u.uniforms.shadow_pass.value = S.map.depthTexture),
      u.uniforms.resolution.value.set(S.map.width, S.map.height),
      (u.uniforms.radius.value = S.radius),
      i.setRenderTarget(S.mapPass),
      i.clear(),
      i.renderBufferDirect(_, null, b, u, x, null),
      (p.uniforms.shadow_pass.value = S.mapPass.texture),
      p.uniforms.resolution.value.set(S.map.width, S.map.height),
      (p.uniforms.radius.value = S.radius),
      i.setRenderTarget(S.map),
      i.clear(),
      i.renderBufferDirect(_, null, b, p, x, null));
  }
  function w(S, _, b, N) {
    let R = null,
      L = b.isPointLight === !0 ? S.customDistanceMaterial : S.customDepthMaterial;
    if (L !== void 0) R = L;
    else if (
      ((R = b.isPointLight === !0 ? l : o),
      (i.localClippingEnabled &&
        _.clipShadows === !0 &&
        Array.isArray(_.clippingPlanes) &&
        _.clippingPlanes.length !== 0) ||
        (_.displacementMap && _.displacementScale !== 0) ||
        (_.alphaMap && _.alphaTest > 0) ||
        (_.map && _.alphaTest > 0) ||
        _.alphaToCoverage === !0)
    ) {
      let F = R.uuid,
        D = _.uuid,
        O = c[F];
      O === void 0 && ((O = {}), (c[F] = O));
      let V = O[D];
      (V === void 0 && ((V = R.clone()), (O[D] = V), _.addEventListener("dispose", A)), (R = V));
    }
    if (
      ((R.visible = _.visible),
      (R.wireframe = _.wireframe),
      N === Zs
        ? (R.side = _.shadowSide !== null ? _.shadowSide : _.side)
        : (R.side = _.shadowSide !== null ? _.shadowSide : d[_.side]),
      (R.alphaMap = _.alphaMap),
      (R.alphaTest = _.alphaToCoverage === !0 ? 0.5 : _.alphaTest),
      (R.map = _.map),
      (R.clipShadows = _.clipShadows),
      (R.clippingPlanes = _.clippingPlanes),
      (R.clipIntersection = _.clipIntersection),
      (R.displacementMap = _.displacementMap),
      (R.displacementScale = _.displacementScale),
      (R.displacementBias = _.displacementBias),
      (R.wireframeLinewidth = _.wireframeLinewidth),
      (R.linewidth = _.linewidth),
      b.isPointLight === !0 && R.isMeshDistanceMaterial === !0)
    ) {
      let F = i.properties.get(R);
      F.light = b;
    }
    return R;
  }
  function T(S, _, b, N, R, L) {
    if (S.visible === !1) return;
    if (
      S.layers.test(R) &&
      (S.isMesh || S.isLine || S.isPoints) &&
      (S.castShadow || (S.receiveShadow && L === Zs)) &&
      (!S.frustumCulled || S.intersectsFrustum(n))
    ) {
      S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse, S.matrixWorld);
      let O = e.update(S),
        V = S.material;
      if (Array.isArray(V)) {
        let J = O.groups;
        for (let H = 0, K = J.length; H < K; H++) {
          let W = J[H],
            Q = V[W.materialIndex];
          if (Q && Q.visible) {
            let xe = w(S, Q, N, L);
            (S.onBeforeShadow(i, S, _, b, O, xe, W),
              i.renderBufferDirect(b, null, O, xe, S, W),
              S.onAfterShadow(i, S, _, b, O, xe, W));
          }
        }
      } else if (V.visible) {
        let J = w(S, V, N, L);
        (S.onBeforeShadow(i, S, _, b, O, J, null),
          i.renderBufferDirect(b, null, O, J, S, null),
          S.onAfterShadow(i, S, _, b, O, J, null));
      }
    }
    let D = S.children;
    for (let O = 0, V = D.length; O < V; O++) T(D[O], _, b, N, R, L);
  }
  function A(S) {
    S.target.removeEventListener("dispose", A);
    for (let b in c) {
      let N = c[b],
        R = S.target.uuid;
      R in N && (N[R].dispose(), delete N[R]);
    }
  }
}
function kx(i, e) {
  function t() {
    let C = !1,
      X = new rt(),
      ee = null,
      ne = new rt(0, 0, 0, 0);
    return {
      setMask: function (he) {
        ee !== he && !C && (i.colorMask(he, he, he, he), (ee = he));
      },
      setLocked: function (he) {
        C = he;
      },
      setClear: function (he, ue, Ue, te, ke) {
        (ke === !0 && ((he *= te), (ue *= te), (Ue *= te)),
          X.set(he, ue, Ue, te),
          ne.equals(X) === !1 && (i.clearColor(he, ue, Ue, te), ne.copy(X)));
      },
      reset: function () {
        ((C = !1), (ee = null), ne.set(-1, 0, 0, 0));
      },
    };
  }
  function n() {
    let C = !1,
      X = !1,
      ee = null,
      ne = null,
      he = null;
    return {
      setReversed: function (ue) {
        if (X !== ue) {
          let Ue = e.get("EXT_clip_control");
          (ue
            ? Ue.clipControlEXT(Ue.LOWER_LEFT_EXT, Ue.ZERO_TO_ONE_EXT)
            : Ue.clipControlEXT(Ue.LOWER_LEFT_EXT, Ue.NEGATIVE_ONE_TO_ONE_EXT),
            (X = ue));
          let te = he;
          ((he = null), this.setClear(te));
        }
      },
      getReversed: function () {
        return X;
      },
      setTest: function (ue) {
        ue ? me(i.DEPTH_TEST) : ze(i.DEPTH_TEST);
      },
      setMask: function (ue) {
        ee !== ue && !C && (i.depthMask(ue), (ee = ue));
      },
      setFunc: function (ue) {
        if ((X && (ue = Od[ue]), ne !== ue)) {
          switch (ue) {
            case go:
              i.depthFunc(i.NEVER);
              break;
            case _o:
              i.depthFunc(i.ALWAYS);
              break;
            case xo:
              i.depthFunc(i.LESS);
              break;
            case Ps:
              i.depthFunc(i.LEQUAL);
              break;
            case vo:
              i.depthFunc(i.EQUAL);
              break;
            case yo:
              i.depthFunc(i.GEQUAL);
              break;
            case Mo:
              i.depthFunc(i.GREATER);
              break;
            case So:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          ne = ue;
        }
      },
      setLocked: function (ue) {
        C = ue;
      },
      setClear: function (ue) {
        he !== ue && ((he = ue), X && (ue = 1 - ue), i.clearDepth(ue));
      },
      reset: function () {
        ((C = !1), (ee = null), (ne = null), (he = null), (X = !1));
      },
    };
  }
  function s() {
    let C = !1,
      X = null,
      ee = null,
      ne = null,
      he = null,
      ue = null,
      Ue = null,
      te = null,
      ke = null;
    return {
      setTest: function (we) {
        C || (we ? me(i.STENCIL_TEST) : ze(i.STENCIL_TEST));
      },
      setMask: function (we) {
        X !== we && !C && (i.stencilMask(we), (X = we));
      },
      setFunc: function (we, de, Ge) {
        (ee !== we || ne !== de || he !== Ge) && (i.stencilFunc(we, de, Ge), (ee = we), (ne = de), (he = Ge));
      },
      setOp: function (we, de, Ge) {
        (ue !== we || Ue !== de || te !== Ge) && (i.stencilOp(we, de, Ge), (ue = we), (Ue = de), (te = Ge));
      },
      setLocked: function (we) {
        C = we;
      },
      setClear: function (we) {
        ke !== we && (i.clearStencil(we), (ke = we));
      },
      reset: function () {
        ((C = !1),
          (X = null),
          (ee = null),
          (ne = null),
          (he = null),
          (ue = null),
          (Ue = null),
          (te = null),
          (ke = null));
      },
    };
  }
  let r = new t(),
    a = new n(),
    o = new s(),
    l = {},
    c = new WeakMap(),
    h = {},
    d = {},
    u = {},
    p = new WeakMap(),
    g = [],
    x = null,
    m = !1,
    f = null,
    M = null,
    w = null,
    T = null,
    A = null,
    S = null,
    _ = null,
    b = new Ce(0, 0, 0),
    N = 0,
    R = !1,
    L = null,
    F = null,
    D = null,
    O = null,
    V = null,
    J = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    H = !1,
    K = 0,
    W = i.getParameter(i.VERSION);
  W.indexOf("WebGL") !== -1
    ? ((K = parseFloat(/^WebGL (\d)/.exec(W)[1])), (H = K >= 1))
    : W.indexOf("OpenGL ES") !== -1 && ((K = parseFloat(/^OpenGL ES (\d)/.exec(W)[1])), (H = K >= 2));
  let Q = null,
    xe = {},
    ye = i.getParameter(i.SCISSOR_BOX),
    qe = i.getParameter(i.VIEWPORT),
    Z = new rt().fromArray(ye),
    pe = new rt().fromArray(qe);
  function Se(C, X, ee, ne) {
    let he = new Uint8Array(4),
      ue = i.createTexture();
    (i.bindTexture(C, ue),
      i.texParameteri(C, i.TEXTURE_MIN_FILTER, i.NEAREST),
      i.texParameteri(C, i.TEXTURE_MAG_FILTER, i.NEAREST));
    for (let Ue = 0; Ue < ee; Ue++)
      C === i.TEXTURE_3D || C === i.TEXTURE_2D_ARRAY
        ? i.texImage3D(X, 0, i.RGBA, 1, 1, ne, 0, i.RGBA, i.UNSIGNED_BYTE, he)
        : i.texImage2D(X + Ue, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, he);
    return ue;
  }
  let Ie = {};
  ((Ie[i.TEXTURE_2D] = Se(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
    (Ie[i.TEXTURE_CUBE_MAP] = Se(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (Ie[i.TEXTURE_2D_ARRAY] = Se(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
    (Ie[i.TEXTURE_3D] = Se(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    a.setClear(1),
    o.setClear(0),
    me(i.DEPTH_TEST),
    a.setFunc(Ps),
    ht(!1),
    Tn(Kc),
    me(i.CULL_FACE),
    xt(li));
  function me(C) {
    h[C] !== !0 && (i.enable(C), (h[C] = !0));
  }
  function ze(C) {
    h[C] !== !1 && (i.disable(C), (h[C] = !1));
  }
  function St(C, X) {
    return C === i.FRAMEBUFFER
      ? u[i.DRAW_FRAMEBUFFER] === X && u[i.READ_FRAMEBUFFER] === X
        ? !1
        : (i.bindFramebuffer(i.FRAMEBUFFER, X), (u[i.DRAW_FRAMEBUFFER] = X), (u[i.READ_FRAMEBUFFER] = X), !0)
      : u[C] === X
        ? !1
        : (i.bindFramebuffer(C, X), (u[C] = X), !0);
  }
  function De(C) {
    return (C === i.FRAMEBUFFER && (C = i.DRAW_FRAMEBUFFER), u[C] || null);
  }
  function tt(C, X) {
    let ee = g,
      ne = !1;
    if (C) {
      ((ee = p.get(X)), ee === void 0 && ((ee = []), p.set(X, ee)));
      let he = C.textures;
      if (ee.length !== he.length || ee[0] !== i.COLOR_ATTACHMENT0) {
        for (let ue = 0, Ue = he.length; ue < Ue; ue++) ee[ue] = i.COLOR_ATTACHMENT0 + ue;
        ((ee.length = he.length), (ne = !0));
      }
    } else ee[0] !== i.BACK && ((ee[0] = i.BACK), (ne = !0));
    ne && i.drawBuffers(ee);
  }
  function ct(C) {
    return x !== C ? (i.useProgram(C), (x = C), !0) : !1;
  }
  let Ye = { [es]: i.FUNC_ADD, [ad]: i.FUNC_SUBTRACT, [od]: i.FUNC_REVERSE_SUBTRACT };
  ((Ye[ld] = i.MIN), (Ye[cd] = i.MAX));
  let Ut = {
    [hd]: i.ZERO,
    [ud]: i.ONE,
    [dd]: i.SRC_COLOR,
    [eh]: i.SRC_ALPHA,
    [xd]: i.SRC_ALPHA_SATURATE,
    [gd]: i.DST_COLOR,
    [pd]: i.DST_ALPHA,
    [fd]: i.ONE_MINUS_SRC_COLOR,
    [th]: i.ONE_MINUS_SRC_ALPHA,
    [_d]: i.ONE_MINUS_DST_COLOR,
    [md]: i.ONE_MINUS_DST_ALPHA,
    [vd]: i.CONSTANT_COLOR,
    [yd]: i.ONE_MINUS_CONSTANT_COLOR,
    [Md]: i.CONSTANT_ALPHA,
    [Sd]: i.ONE_MINUS_CONSTANT_ALPHA,
  };
  function xt(C, X, ee, ne, he, ue, Ue, te, ke, we) {
    if (C === li) {
      m === !0 && (ze(i.BLEND), (m = !1));
      return;
    }
    if ((m === !1 && (me(i.BLEND), (m = !0)), C !== rd)) {
      if (C !== f || we !== R) {
        if (((M !== es || A !== es) && (i.blendEquation(i.FUNC_ADD), (M = es), (A = es)), we))
          switch (C) {
            case Js:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Nn:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case Qc:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case jc:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              Le("WebGLState: Invalid blending: ", C);
              break;
          }
        else
          switch (C) {
            case Js:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Nn:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case Qc:
              Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case jc:
              Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              Le("WebGLState: Invalid blending: ", C);
              break;
          }
        ((w = null), (T = null), (S = null), (_ = null), b.set(0, 0, 0), (N = 0), (f = C), (R = we));
      }
      return;
    }
    ((he = he || X),
      (ue = ue || ee),
      (Ue = Ue || ne),
      (X !== M || he !== A) && (i.blendEquationSeparate(Ye[X], Ye[he]), (M = X), (A = he)),
      (ee !== w || ne !== T || ue !== S || Ue !== _) &&
        (i.blendFuncSeparate(Ut[ee], Ut[ne], Ut[ue], Ut[Ue]), (w = ee), (T = ne), (S = ue), (_ = Ue)),
      (te.equals(b) === !1 || ke !== N) && (i.blendColor(te.r, te.g, te.b, ke), b.copy(te), (N = ke)),
      (f = C),
      (R = !1));
  }
  function fn(C, X) {
    C.side === qt ? ze(i.CULL_FACE) : me(i.CULL_FACE);
    let ee = C.side === Et;
    (X && (ee = !ee),
      ht(ee),
      C.blending === Js && C.transparent === !1
        ? xt(li)
        : xt(
            C.blending,
            C.blendEquation,
            C.blendSrc,
            C.blendDst,
            C.blendEquationAlpha,
            C.blendSrcAlpha,
            C.blendDstAlpha,
            C.blendColor,
            C.blendAlpha,
            C.premultipliedAlpha,
          ),
      a.setFunc(C.depthFunc),
      a.setTest(C.depthTest),
      a.setMask(C.depthWrite),
      r.setMask(C.colorWrite));
    let ne = C.stencilWrite;
    (o.setTest(ne),
      ne &&
        (o.setMask(C.stencilWriteMask),
        o.setFunc(C.stencilFunc, C.stencilRef, C.stencilFuncMask),
        o.setOp(C.stencilFail, C.stencilZFail, C.stencilZPass)),
      rn(C.polygonOffset, C.polygonOffsetFactor, C.polygonOffsetUnits),
      C.alphaToCoverage === !0 ? me(i.SAMPLE_ALPHA_TO_COVERAGE) : ze(i.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function ht(C) {
    L !== C && (C ? i.frontFace(i.CW) : i.frontFace(i.CCW), (L = C));
  }
  function Tn(C) {
    (C !== nd
      ? (me(i.CULL_FACE),
        C !== F &&
          (C === Kc ? i.cullFace(i.BACK) : C === id ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK)))
      : ze(i.CULL_FACE),
      (F = C));
  }
  function Ft(C) {
    C !== D && (H && i.lineWidth(C), (D = C));
  }
  function rn(C, X, ee) {
    C
      ? (me(i.POLYGON_OFFSET_FILL),
        (O !== X || V !== ee) &&
          ((O = X), (V = ee), a.getReversed() && ((X = -X), (ee = -ee)), i.polygonOffset(X, ee)))
      : ze(i.POLYGON_OFFSET_FILL);
  }
  function pn(C) {
    C ? me(i.SCISSOR_TEST) : ze(i.SCISSOR_TEST);
  }
  function mn(C) {
    (C === void 0 && (C = i.TEXTURE0 + J - 1), Q !== C && (i.activeTexture(C), (Q = C)));
  }
  function U(C, X, ee) {
    ee === void 0 && (Q === null ? (ee = i.TEXTURE0 + J - 1) : (ee = Q));
    let ne = xe[ee];
    (ne === void 0 && ((ne = { type: void 0, texture: void 0 }), (xe[ee] = ne)),
      (ne.type !== C || ne.texture !== X) &&
        (Q !== ee && (i.activeTexture(ee), (Q = ee)),
        i.bindTexture(C, X || Ie[C]),
        (ne.type = C),
        (ne.texture = X)));
  }
  function gn() {
    let C = xe[Q];
    C !== void 0 &&
      C.type !== void 0 &&
      (i.bindTexture(C.type, null), (C.type = void 0), (C.texture = void 0));
  }
  function ut() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function dt() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function re() {
    try {
      i.texSubImage2D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function wt() {
    try {
      i.texSubImage3D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function Ne() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function Be() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function E() {
    try {
      i.texStorage2D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function v() {
    try {
      i.texStorage3D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function B() {
    try {
      i.texImage2D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function j() {
    try {
      i.texImage3D(...arguments);
    } catch (C) {
      Le("WebGLState:", C);
    }
  }
  function $(C) {
    return d[C] !== void 0 ? d[C] : i.getParameter(C);
  }
  function ie(C, X) {
    d[C] !== X && (i.pixelStorei(C, X), (d[C] = X));
  }
  function ae(C) {
    Z.equals(C) === !1 && (i.scissor(C.x, C.y, C.z, C.w), Z.copy(C));
  }
  function q(C) {
    pe.equals(C) === !1 && (i.viewport(C.x, C.y, C.z, C.w), pe.copy(C));
  }
  function Y(C, X) {
    let ee = c.get(X);
    ee === void 0 && ((ee = new WeakMap()), c.set(X, ee));
    let ne = ee.get(C);
    ne === void 0 &&
      ((ne = i.getUniformBlockIndex(X, C.name)), i.uniformBlockBinding(X, ne, ne), ee.set(C, ne));
  }
  function se(C, X, ee) {
    let he = c.get(X).get(C);
    l[he] !== ee && (i.bindBufferBase(i.UNIFORM_BUFFER, he, ee), (l[he] = ee));
  }
  function Me() {
    (i.disable(i.BLEND),
      i.disable(i.CULL_FACE),
      i.disable(i.DEPTH_TEST),
      i.disable(i.POLYGON_OFFSET_FILL),
      i.disable(i.SCISSOR_TEST),
      i.disable(i.STENCIL_TEST),
      i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
      i.blendEquation(i.FUNC_ADD),
      i.blendFunc(i.ONE, i.ZERO),
      i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
      i.blendColor(0, 0, 0, 0),
      i.colorMask(!0, !0, !0, !0),
      i.clearColor(0, 0, 0, 0),
      i.depthMask(!0),
      i.depthFunc(i.LESS),
      a.setReversed(!1),
      i.clearDepth(1),
      i.stencilMask(4294967295),
      i.stencilFunc(i.ALWAYS, 0, 4294967295),
      i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
      i.clearStencil(0),
      i.cullFace(i.BACK),
      i.frontFace(i.CCW),
      i.polygonOffset(0, 0),
      i.activeTexture(i.TEXTURE0),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
      i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
      i.useProgram(null),
      i.lineWidth(1),
      i.scissor(0, 0, i.canvas.width, i.canvas.height),
      i.viewport(0, 0, i.canvas.width, i.canvas.height),
      i.pixelStorei(i.PACK_ALIGNMENT, 4),
      i.pixelStorei(i.UNPACK_ALIGNMENT, 4),
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1),
      i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
      i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL),
      i.pixelStorei(i.PACK_ROW_LENGTH, 0),
      i.pixelStorei(i.PACK_SKIP_PIXELS, 0),
      i.pixelStorei(i.PACK_SKIP_ROWS, 0),
      i.pixelStorei(i.UNPACK_ROW_LENGTH, 0),
      i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0),
      i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0),
      i.pixelStorei(i.UNPACK_SKIP_ROWS, 0),
      i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0),
      (h = {}),
      (d = {}),
      (Q = null),
      (xe = {}),
      (u = {}),
      (l = {}),
      (p = new WeakMap()),
      (g = []),
      (x = null),
      (m = !1),
      (f = null),
      (M = null),
      (w = null),
      (T = null),
      (A = null),
      (S = null),
      (_ = null),
      (b = new Ce(0, 0, 0)),
      (N = 0),
      (R = !1),
      (L = null),
      (F = null),
      (D = null),
      (O = null),
      (V = null),
      Z.set(0, 0, i.canvas.width, i.canvas.height),
      pe.set(0, 0, i.canvas.width, i.canvas.height),
      r.reset(),
      a.reset(),
      o.reset());
  }
  return {
    buffers: { color: r, depth: a, stencil: o },
    enable: me,
    disable: ze,
    bindFramebuffer: St,
    getBoundFramebuffer: De,
    drawBuffers: tt,
    useProgram: ct,
    setBlending: xt,
    setMaterial: fn,
    setFlipSided: ht,
    setCullFace: Tn,
    setLineWidth: Ft,
    setPolygonOffset: rn,
    setScissorTest: pn,
    activeTexture: mn,
    bindTexture: U,
    unbindTexture: gn,
    compressedTexImage2D: ut,
    compressedTexImage3D: dt,
    texImage2D: B,
    texImage3D: j,
    pixelStorei: ie,
    getParameter: $,
    updateUBOMapping: Y,
    uniformBlockBinding: se,
    texStorage2D: E,
    texStorage3D: v,
    texSubImage2D: re,
    texSubImage3D: wt,
    compressedTexSubImage2D: Ne,
    compressedTexSubImage3D: Be,
    scissor: ae,
    viewport: q,
    reset: Me,
  };
}
function Gx(i, e, t, n, s, r, a) {
  let o = e.has("WEBGL_multisampled_render_to_texture")
      ? e.get("WEBGL_multisampled_render_to_texture")
      : null,
    l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    c = new ce(),
    h = new WeakMap(),
    d = new Set(),
    u,
    p = new WeakMap(),
    g = new Set(),
    x = new FinalizationRegistry((E) => g.delete(E)),
    m = !1;
  try {
    m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function f(E, v) {
    return m ? new OffscreenCanvas(E, v) : Ds("canvas");
  }
  function M(E, v, B) {
    let j = 1,
      $ = Be(E);
    if ((($.width > B || $.height > B) && (j = B / Math.max($.width, $.height)), j < 1))
      if (
        (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && E instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && E instanceof VideoFrame)
      ) {
        let ie = Math.floor(j * $.width),
          ae = Math.floor(j * $.height);
        u === void 0 && (u = f(ie, ae));
        let q = v ? f(ie, ae) : u;
        return (
          (q.width = ie),
          (q.height = ae),
          q.getContext("2d").drawImage(E, 0, 0, ie, ae),
          Pe(
            "WebGLRenderer: Texture has been resized from (" +
              $.width +
              "x" +
              $.height +
              ") to (" +
              ie +
              "x" +
              ae +
              ").",
          ),
          q
        );
      } else
        return (
          "data" in E &&
            Pe("WebGLRenderer: Image in DataTexture is too big (" + $.width + "x" + $.height + ")."),
          E
        );
    return E;
  }
  function w(E) {
    return E.type === Mn &&
      (e.has("OES_texture_float_linear") === !1 || e.has("EXT_color_buffer_float") === !1)
      ? !1
      : E.generateMipmaps;
  }
  function T(E) {
    i.generateMipmap(E);
  }
  function A(E) {
    return E.isWebGLCubeRenderTarget
      ? i.TEXTURE_CUBE_MAP
      : E.isWebGL3DRenderTarget
        ? i.TEXTURE_3D
        : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture
          ? i.TEXTURE_2D_ARRAY
          : i.TEXTURE_2D;
  }
  function S(E, v, B, j, $, ie = !1) {
    if (E !== null) {
      if (i[E] !== void 0) return i[E];
      Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
    }
    let ae;
    j &&
      ((ae = e.get("EXT_texture_norm16")),
      ae || Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let q = v;
    if (
      (v === i.RED &&
        (B === i.FLOAT && (q = i.R32F),
        B === i.HALF_FLOAT && (q = i.R16F),
        B === i.UNSIGNED_BYTE && (q = i.R8),
        B === i.UNSIGNED_SHORT && ae && (q = ae.R16_EXT),
        B === i.SHORT && ae && (q = ae.R16_SNORM_EXT)),
      v === i.RED_INTEGER &&
        (B === i.UNSIGNED_BYTE && (q = i.R8UI),
        B === i.UNSIGNED_SHORT && (q = i.R16UI),
        B === i.UNSIGNED_INT && (q = i.R32UI),
        B === i.BYTE && (q = i.R8I),
        B === i.SHORT && (q = i.R16I),
        B === i.INT && (q = i.R32I)),
      v === i.RG &&
        (B === i.FLOAT && (q = i.RG32F),
        B === i.HALF_FLOAT && (q = i.RG16F),
        B === i.UNSIGNED_BYTE && (q = i.RG8),
        B === i.UNSIGNED_SHORT && ae && (q = ae.RG16_EXT),
        B === i.SHORT && ae && (q = ae.RG16_SNORM_EXT)),
      v === i.RG_INTEGER &&
        (B === i.UNSIGNED_BYTE && (q = i.RG8UI),
        B === i.UNSIGNED_SHORT && (q = i.RG16UI),
        B === i.UNSIGNED_INT && (q = i.RG32UI),
        B === i.BYTE && (q = i.RG8I),
        B === i.SHORT && (q = i.RG16I),
        B === i.INT && (q = i.RG32I)),
      v === i.RGB_INTEGER &&
        (B === i.UNSIGNED_BYTE && (q = i.RGB8UI),
        B === i.UNSIGNED_SHORT && (q = i.RGB16UI),
        B === i.UNSIGNED_INT && (q = i.RGB32UI),
        B === i.BYTE && (q = i.RGB8I),
        B === i.SHORT && (q = i.RGB16I),
        B === i.INT && (q = i.RGB32I)),
      v === i.RGBA_INTEGER &&
        (B === i.UNSIGNED_BYTE && (q = i.RGBA8UI),
        B === i.UNSIGNED_SHORT && (q = i.RGBA16UI),
        B === i.UNSIGNED_INT && (q = i.RGBA32UI),
        B === i.BYTE && (q = i.RGBA8I),
        B === i.SHORT && (q = i.RGBA16I),
        B === i.INT && (q = i.RGBA32I)),
      v === i.RGB &&
        (B === i.UNSIGNED_SHORT && ae && (q = ae.RGB16_EXT),
        B === i.SHORT && ae && (q = ae.RGB16_SNORM_EXT),
        B === i.UNSIGNED_INT_5_9_9_9_REV && (q = i.RGB9_E5),
        B === i.UNSIGNED_INT_10F_11F_11F_REV && (q = i.R11F_G11F_B10F)),
      v === i.RGBA)
    ) {
      let Y = ie ? Pr : Xe.getTransfer($);
      (B === i.FLOAT && (q = i.RGBA32F),
        B === i.HALF_FLOAT && (q = i.RGBA16F),
        B === i.UNSIGNED_BYTE && (q = Y === Qe ? i.SRGB8_ALPHA8 : i.RGBA8),
        B === i.UNSIGNED_SHORT && ae && (q = ae.RGBA16_EXT),
        B === i.SHORT && ae && (q = ae.RGBA16_SNORM_EXT),
        B === i.UNSIGNED_SHORT_4_4_4_4 && (q = i.RGBA4),
        B === i.UNSIGNED_SHORT_5_5_5_1 && (q = i.RGB5_A1));
    }
    return (
      (q === i.R16F ||
        q === i.R32F ||
        q === i.RG16F ||
        q === i.RG32F ||
        q === i.RGBA16F ||
        q === i.RGBA32F) &&
        e.get("EXT_color_buffer_float"),
      q
    );
  }
  function _(E, v) {
    let B;
    return (
      E
        ? v === null || v === Un || v === is
          ? (B = i.DEPTH24_STENCIL8)
          : v === Mn
            ? (B = i.DEPTH32F_STENCIL8)
            : v === $s &&
              ((B = i.DEPTH24_STENCIL8),
              Pe(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : v === null || v === Un || v === is
          ? (B = i.DEPTH_COMPONENT24)
          : v === Mn
            ? (B = i.DEPTH_COMPONENT32F)
            : v === $s && (B = i.DEPTH_COMPONENT16),
      B
    );
  }
  function b(E, v) {
    return w(E) === !0 || (E.isFramebufferTexture && E.minFilter !== mt && E.minFilter !== jt)
      ? Math.log2(Math.max(v.width, v.height)) + 1
      : E.mipmaps.length > 0
        ? E.mipmaps.length
        : E.isCompressedTexture && Array.isArray(E.image)
          ? v.mipmaps.length
          : 1;
  }
  function N(E) {
    let v = new WeakRef(E);
    ((n.get(E).__ref = v), g.add(v), x.register(E, v, v));
  }
  function R(E) {
    let v = n.get(E).__ref;
    v !== void 0 && (g.delete(v), x.unregister(v));
  }
  function L(E) {
    D(E.target);
  }
  function F(E) {
    O(E.target);
  }
  function D(E) {
    (E.removeEventListener("dispose", L),
      R(E),
      J(E),
      E.isVideoTexture && h.delete(E),
      E.isHTMLTexture && d.delete(E));
  }
  function O(E) {
    (E.removeEventListener("dispose", F), R(E), K(E));
  }
  function V() {
    for (let E of g) {
      let v = E.deref();
      v !== void 0 && (v.isRenderTarget === !0 ? O(v) : D(v));
    }
    (g.clear(), d.clear());
  }
  function J(E) {
    let v = n.get(E);
    if (v.__webglInit === void 0) return;
    let B = E.source,
      j = p.get(B);
    if (j) {
      let $ = j[v.__cacheKey];
      ($.usedTimes--, $.usedTimes === 0 && H(E), Object.keys(j).length === 0 && p.delete(B));
    }
    n.remove(E);
  }
  function H(E) {
    let v = n.get(E);
    i.deleteTexture(v.__webglTexture);
    let B = E.source,
      j = p.get(B);
    (delete j[v.__cacheKey], a.memory.textures--);
  }
  function K(E) {
    let v = n.get(E);
    v.__depthDisposeCallback && v.__depthDisposeCallback();
    let B = E.depthTexture;
    if ((B && B.renderTarget === E && D(B), E.isWebGLCubeRenderTarget))
      for (let $ = 0; $ < 6; $++) {
        if (Array.isArray(v.__webglFramebuffer[$]))
          for (let ie = 0; ie < v.__webglFramebuffer[$].length; ie++)
            i.deleteFramebuffer(v.__webglFramebuffer[$][ie]);
        else i.deleteFramebuffer(v.__webglFramebuffer[$]);
        v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer[$]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let $ = 0; $ < v.__webglFramebuffer.length; $++) i.deleteFramebuffer(v.__webglFramebuffer[$]);
      else i.deleteFramebuffer(v.__webglFramebuffer);
      if (
        (v.__webglDepthbuffer && i.deleteRenderbuffer(v.__webglDepthbuffer),
        v.__webglMultisampledFramebuffer && i.deleteFramebuffer(v.__webglMultisampledFramebuffer),
        v.__webglColorRenderbuffer)
      )
        for (let $ = 0; $ < v.__webglColorRenderbuffer.length; $++)
          v.__webglColorRenderbuffer[$] && i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);
      v.__webglDepthRenderbuffer && i.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    let j = E.textures;
    for (let $ = 0, ie = j.length; $ < ie; $++) {
      let ae = n.get(j[$]);
      (ae.__webglTexture && (i.deleteTexture(ae.__webglTexture), a.memory.textures--), n.remove(j[$]));
    }
    n.remove(E);
  }
  let W = 0;
  function Q() {
    W = 0;
  }
  function xe() {
    return W;
  }
  function ye(E) {
    W = E;
  }
  function qe() {
    let E = W;
    return (
      E >= s.maxTextures &&
        Pe(
          "WebGLTextures: Trying to use " +
            (E + 1) +
            " texture units while this GPU supports only " +
            s.maxTextures,
        ),
      (W += 1),
      E
    );
  }
  function Z(E) {
    let v = [];
    return (
      v.push(E.wrapS),
      v.push(E.wrapT),
      v.push(E.wrapR || 0),
      v.push(E.magFilter),
      v.push(E.minFilter),
      v.push(E.anisotropy),
      v.push(E.internalFormat),
      v.push(E.format),
      v.push(E.type),
      v.push(E.generateMipmaps),
      v.push(E.mipmapsAutoUpdate),
      v.push(E.premultiplyAlpha),
      v.push(E.flipY),
      v.push(E.unpackAlignment),
      v.push(E.colorSpace),
      v.join()
    );
  }
  function pe(E, v) {
    let B = n.get(E);
    if (
      (E.isVideoTexture && wt(E),
      E.isRenderTargetTexture === !1 &&
        E.isExternalTexture !== !0 &&
        E.version > 0 &&
        B.__version !== E.version)
    ) {
      let j = E.image;
      if (j === null) Pe("WebGLRenderer: Texture marked for update but no image data found.");
      else if (j.complete === !1) Pe("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        xt(B, E, v);
        return;
      }
    } else E.isExternalTexture && (B.__webglTexture = E.sourceTexture ? E.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, B.__webglTexture, i.TEXTURE0 + v);
  }
  function Se(E, v) {
    let B = n.get(E);
    if (E.isRenderTargetTexture === !1 && E.version > 0 && B.__version !== E.version) {
      xt(B, E, v);
      return;
    } else E.isExternalTexture && (B.__webglTexture = E.sourceTexture ? E.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D_ARRAY, B.__webglTexture, i.TEXTURE0 + v);
  }
  function Ie(E, v) {
    let B = n.get(E);
    if (E.isRenderTargetTexture === !1 && E.version > 0 && B.__version !== E.version) {
      xt(B, E, v);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, B.__webglTexture, i.TEXTURE0 + v);
  }
  function me(E, v) {
    let B = n.get(E);
    if (E.version > 0 && B.__version !== E.version) {
      fn(B, E, v);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, B.__webglTexture, i.TEXTURE0 + v);
  }
  let ze = { [Is]: i.REPEAT, [Gn]: i.CLAMP_TO_EDGE, [bo]: i.MIRRORED_REPEAT },
    St = {
      [mt]: i.NEAREST,
      [tl]: i.NEAREST_MIPMAP_NEAREST,
      [sh]: i.NEAREST_MIPMAP_LINEAR,
      [jt]: i.LINEAR,
      [Ed]: i.LINEAR_MIPMAP_NEAREST,
      [ns]: i.LINEAR_MIPMAP_LINEAR,
    },
    De = {
      [Cd]: i.NEVER,
      [ph]: i.ALWAYS,
      [Pd]: i.LESS,
      [dh]: i.LEQUAL,
      [Id]: i.EQUAL,
      [fh]: i.GEQUAL,
      [Ld]: i.GREATER,
      [Dd]: i.NOTEQUAL,
    };
  function tt(E, v) {
    let B = v.magFilter,
      j = v.minFilter;
    if (
      (v.type === Mn &&
        v.format !== Vn &&
        v.format !== Zn &&
        e.has("OES_texture_float_linear") === !1 &&
        ((B !== mt || (j !== mt && j !== tl)) &&
          Hn(
            "WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.",
          ),
        (B = mt),
        (j = j !== mt && j !== jt && v.mipmaps.length > 0 ? tl : mt)),
      i.texParameteri(E, i.TEXTURE_WRAP_S, ze[v.wrapS]),
      i.texParameteri(E, i.TEXTURE_WRAP_T, ze[v.wrapT]),
      (E === i.TEXTURE_3D || E === i.TEXTURE_2D_ARRAY) && i.texParameteri(E, i.TEXTURE_WRAP_R, ze[v.wrapR]),
      i.texParameteri(E, i.TEXTURE_MAG_FILTER, St[B]),
      i.texParameteri(E, i.TEXTURE_MIN_FILTER, St[j]),
      v.compareFunction &&
        (i.texParameteri(E, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
        i.texParameteri(E, i.TEXTURE_COMPARE_FUNC, De[v.compareFunction])),
      e.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        v.magFilter === mt ||
        (v.minFilter !== sh && v.minFilter !== ns) ||
        (v.type === Mn && e.has("OES_texture_float_linear") === !1)
      )
        return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        let $ = e.get("EXT_texture_filter_anisotropic");
        (i.texParameterf(E, $.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())),
          (n.get(v).__currentAnisotropy = v.anisotropy));
      }
    }
  }
  function ct(E, v) {
    let B = !1;
    E.__webglInit === void 0 && ((E.__webglInit = !0), v.addEventListener("dispose", L), N(v));
    let j = v.source,
      $ = p.get(j);
    $ === void 0 && (($ = {}), p.set(j, $));
    let ie = Z(v);
    if (ie !== E.__cacheKey) {
      ($[ie] === void 0 &&
        (($[ie] = { texture: i.createTexture(), usedTimes: 0 }), a.memory.textures++, (B = !0)),
        $[ie].usedTimes++);
      let ae = $[E.__cacheKey];
      (ae !== void 0 && ($[E.__cacheKey].usedTimes--, ae.usedTimes === 0 && H(v)),
        (E.__cacheKey = ie),
        (E.__webglTexture = $[ie].texture));
    }
    return B;
  }
  function Ye(E, v, B) {
    return Math.floor(Math.floor(E / B) / v);
  }
  function Ut(E, v, B, j) {
    let ie = E.updateRanges;
    if (ie.length === 0) t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, v.width, v.height, B, j, v.data);
    else {
      ie.sort((Me, C) => Me.start - C.start);
      let ae = 0;
      for (let Me = 1; Me < ie.length; Me++) {
        let C = ie[ae],
          X = ie[Me],
          ee = C.start + C.count,
          ne = Ye(X.start, v.width, 4),
          he = Ye(C.start, v.width, 4);
        X.start <= ee + 1 && ne === he && Ye(X.start + X.count - 1, v.width, 4) === ne
          ? (C.count = Math.max(C.count, X.start + X.count - C.start))
          : (++ae, (ie[ae] = X));
      }
      ie.length = ae + 1;
      let q = t.getParameter(i.UNPACK_ROW_LENGTH),
        Y = t.getParameter(i.UNPACK_SKIP_PIXELS),
        se = t.getParameter(i.UNPACK_SKIP_ROWS);
      t.pixelStorei(i.UNPACK_ROW_LENGTH, v.width);
      for (let Me = 0, C = ie.length; Me < C; Me++) {
        let X = ie[Me],
          ee = Math.floor(X.start / 4),
          ne = Math.ceil(X.count / 4),
          he = ee % v.width,
          ue = Math.floor(ee / v.width),
          Ue = ne,
          te = 1;
        (t.pixelStorei(i.UNPACK_SKIP_PIXELS, he),
          t.pixelStorei(i.UNPACK_SKIP_ROWS, ue),
          t.texSubImage2D(i.TEXTURE_2D, 0, he, ue, Ue, te, B, j, v.data));
      }
      (E.clearUpdateRanges(),
        t.pixelStorei(i.UNPACK_ROW_LENGTH, q),
        t.pixelStorei(i.UNPACK_SKIP_PIXELS, Y),
        t.pixelStorei(i.UNPACK_SKIP_ROWS, se));
    }
  }
  function xt(E, v, B) {
    let j = i.TEXTURE_2D;
    ((v.isDataArrayTexture || v.isCompressedArrayTexture) && (j = i.TEXTURE_2D_ARRAY),
      v.isData3DTexture && (j = i.TEXTURE_3D));
    let $ = ct(E, v),
      ie = v.source;
    t.bindTexture(j, E.__webglTexture, i.TEXTURE0 + B);
    let ae = n.get(ie);
    if (ie.version !== ae.__version || $ === !0) {
      if (
        (t.activeTexture(i.TEXTURE0 + B), (typeof ImageBitmap < "u" && v.image instanceof ImageBitmap) === !1)
      ) {
        let te = Xe.getPrimaries(Xe.workingColorSpace),
          ke = v.colorSpace === hi ? null : Xe.getPrimaries(v.colorSpace),
          we = v.colorSpace === hi || te === ke ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY),
          t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
          t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, we));
      }
      t.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment);
      let Y = M(v.image, !1, s.maxTextureSize);
      Y = Ne(v, Y);
      let se = r.convert(v.format, v.colorSpace),
        Me = r.convert(v.type),
        C = S(v.internalFormat, se, Me, v.normalized, v.colorSpace, v.isVideoTexture);
      tt(j, v);
      let X,
        ee = v.mipmaps,
        ne = v.isVideoTexture !== !0,
        he = ae.__version === void 0 || $ === !0,
        ue = ie.dataReady,
        Ue = b(v, Y);
      if (v.isDepthTexture)
        ((C = _(v.format === Zn, v.type)),
          he &&
            (ne
              ? t.texStorage2D(i.TEXTURE_2D, 1, C, Y.width, Y.height)
              : t.texImage2D(i.TEXTURE_2D, 0, C, Y.width, Y.height, 0, se, Me, null)));
      else if (v.isDataTexture)
        if (ee.length > 0) {
          ne && he && t.texStorage2D(i.TEXTURE_2D, Ue, C, ee[0].width, ee[0].height);
          for (let te = 0, ke = ee.length; te < ke; te++)
            ((X = ee[te]),
              ne
                ? ue && t.texSubImage2D(i.TEXTURE_2D, te, 0, 0, X.width, X.height, se, Me, X.data)
                : t.texImage2D(i.TEXTURE_2D, te, C, X.width, X.height, 0, se, Me, X.data));
          v.generateMipmaps = !1;
        } else
          ne
            ? (he && t.texStorage2D(i.TEXTURE_2D, Ue, C, Y.width, Y.height), ue && Ut(v, Y, se, Me))
            : t.texImage2D(i.TEXTURE_2D, 0, C, Y.width, Y.height, 0, se, Me, Y.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          ne && he && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ue, C, ee[0].width, ee[0].height, Y.depth);
          for (let te = 0, ke = ee.length; te < ke; te++)
            if (((X = ee[te]), v.format !== Fn))
              if (se !== null)
                if (ne) {
                  if (ue)
                    if (v.layerUpdates.size > 0) {
                      let we = Th(X.width, X.height, v.format, v.type);
                      for (let de of v.layerUpdates) {
                        let Ge = X.data.subarray(
                          (de * we) / X.data.BYTES_PER_ELEMENT,
                          ((de + 1) * we) / X.data.BYTES_PER_ELEMENT,
                        );
                        t.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          te,
                          0,
                          0,
                          de,
                          X.width,
                          X.height,
                          1,
                          se,
                          Ge,
                        );
                      }
                    } else
                      t.compressedTexSubImage3D(
                        i.TEXTURE_2D_ARRAY,
                        te,
                        0,
                        0,
                        0,
                        X.width,
                        X.height,
                        Y.depth,
                        se,
                        X.data,
                      );
                } else
                  t.compressedTexImage3D(
                    i.TEXTURE_2D_ARRAY,
                    te,
                    C,
                    X.width,
                    X.height,
                    Y.depth,
                    0,
                    X.data,
                    0,
                    0,
                  );
              else
                Pe(
                  "WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              ne
                ? ue &&
                  t.texSubImage3D(i.TEXTURE_2D_ARRAY, te, 0, 0, 0, X.width, X.height, Y.depth, se, Me, X.data)
                : t.texImage3D(i.TEXTURE_2D_ARRAY, te, C, X.width, X.height, Y.depth, 0, se, Me, X.data);
          v.layerUpdates.size > 0 && v.clearLayerUpdates();
        } else {
          ne && he && t.texStorage2D(i.TEXTURE_2D, Ue, C, ee[0].width, ee[0].height);
          for (let te = 0, ke = ee.length; te < ke; te++)
            ((X = ee[te]),
              v.format !== Fn
                ? se !== null
                  ? ne
                    ? ue && t.compressedTexSubImage2D(i.TEXTURE_2D, te, 0, 0, X.width, X.height, se, X.data)
                    : t.compressedTexImage2D(i.TEXTURE_2D, te, C, X.width, X.height, 0, X.data)
                  : Pe(
                      "WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : ne
                  ? ue && t.texSubImage2D(i.TEXTURE_2D, te, 0, 0, X.width, X.height, se, Me, X.data)
                  : t.texImage2D(i.TEXTURE_2D, te, C, X.width, X.height, 0, se, Me, X.data));
        }
      else if (v.isDataArrayTexture)
        if (ne) {
          if ((he && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ue, C, Y.width, Y.height, Y.depth), ue))
            if (v.layerUpdates.size > 0) {
              let te = Th(Y.width, Y.height, v.format, v.type);
              for (let ke of v.layerUpdates) {
                let we = Y.data.subarray(
                  (ke * te) / Y.data.BYTES_PER_ELEMENT,
                  ((ke + 1) * te) / Y.data.BYTES_PER_ELEMENT,
                );
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, ke, Y.width, Y.height, 1, se, Me, we);
              }
              v.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Y.width, Y.height, Y.depth, se, Me, Y.data);
        } else t.texImage3D(i.TEXTURE_2D_ARRAY, 0, C, Y.width, Y.height, Y.depth, 0, se, Me, Y.data);
      else if (v.isData3DTexture)
        ne
          ? (he && t.texStorage3D(i.TEXTURE_3D, Ue, C, Y.width, Y.height, Y.depth),
            ue && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, Y.width, Y.height, Y.depth, se, Me, Y.data))
          : t.texImage3D(i.TEXTURE_3D, 0, C, Y.width, Y.height, Y.depth, 0, se, Me, Y.data);
      else if (v.isFramebufferTexture) {
        if (he)
          if (ne) t.texStorage2D(i.TEXTURE_2D, Ue, C, Y.width, Y.height);
          else {
            let te = Y.width,
              ke = Y.height;
            for (let we = 0; we < Ue; we++)
              (t.texImage2D(i.TEXTURE_2D, we, C, te, ke, 0, se, Me, null), (te >>= 1), (ke >>= 1));
          }
      } else if (v.isHTMLTexture) {
        if (typeof i.texElementSubImage2D == "function") {
          let te = i.canvas;
          if (
            (te.getAttribute("content") !== "drawable" && te.setAttribute("content", "drawable"),
            Y.hasAttribute("drawable") || Y.setAttribute("drawable", ""),
            Y.parentNode !== te)
          ) {
            (te.appendChild(Y),
              d.add(v),
              (te.onpaint = (Ge) => {
                let bt = Ge.changedElements;
                for (let En of d) bt.includes(En.image) && (En.needsUpdate = !0);
              }),
              te.requestPaint());
            return;
          }
          let ke;
          try {
            ke = te.getElementImageDefaultSize(Y);
          } catch (Ge) {
            if (Ge.name !== "InvalidStateError") throw Ge;
            te.requestPaint();
            return;
          }
          let we = Math.ceil(ke.width),
            de = Math.ceil(ke.height);
          if (we === 0 || de === 0) return;
          ((he || E.__width !== we || E.__height !== de) &&
            (t.texImage2D(i.TEXTURE_2D, 0, i.RGBA8, we, de, 0, i.RGBA, i.UNSIGNED_BYTE, null),
            (E.__width = we),
            (E.__height = de)),
            i.texElementSubImage2D(i.TEXTURE_2D, 0, 0, 0, Y, { width: we, height: de }),
            i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
            i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE),
            i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE));
        }
      } else if (ee.length > 0) {
        if (ne && he) {
          let te = Be(ee[0]);
          t.texStorage2D(i.TEXTURE_2D, Ue, C, te.width, te.height);
        }
        for (let te = 0, ke = ee.length; te < ke; te++)
          ((X = ee[te]),
            ne
              ? ue && t.texSubImage2D(i.TEXTURE_2D, te, 0, 0, se, Me, X)
              : t.texImage2D(i.TEXTURE_2D, te, C, se, Me, X));
        v.generateMipmaps = !1;
      } else if (ne) {
        if (he) {
          let te = Be(Y);
          t.texStorage2D(i.TEXTURE_2D, Ue, C, te.width, te.height);
        }
        ue && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, se, Me, Y);
      } else t.texImage2D(i.TEXTURE_2D, 0, C, se, Me, Y);
      (w(v) && v.mipmapsAutoUpdate === !0 && T(j), (ae.__version = ie.version), v.onUpdate && v.onUpdate(v));
    }
    E.__version = v.version;
  }
  function fn(E, v, B) {
    if (v.image.length !== 6) return;
    let j = ct(E, v),
      $ = v.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, E.__webglTexture, i.TEXTURE0 + B);
    let ie = n.get($);
    if ($.version !== ie.__version || j === !0) {
      t.activeTexture(i.TEXTURE0 + B);
      let ae = Xe.getPrimaries(Xe.workingColorSpace),
        q = v.colorSpace === hi ? null : Xe.getPrimaries(v.colorSpace),
        Y = v.colorSpace === hi || ae === q ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, v.flipY),
        t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
        t.pixelStorei(i.UNPACK_ALIGNMENT, v.unpackAlignment),
        t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Y));
      let se = v.isCompressedTexture || v.image[0].isCompressedTexture,
        Me = v.image[0] && v.image[0].isDataTexture,
        C = [];
      for (let de = 0; de < 6; de++)
        (!se && !Me
          ? (C[de] = M(v.image[de], !0, s.maxCubemapSize))
          : (C[de] = Me ? v.image[de].image : v.image[de]),
          (C[de] = Ne(v, C[de])));
      let X = C[0],
        ee = r.convert(v.format, v.colorSpace),
        ne = r.convert(v.type),
        he = S(v.internalFormat, ee, ne, v.normalized, v.colorSpace),
        ue = v.isVideoTexture !== !0,
        Ue = ie.__version === void 0 || j === !0,
        te = $.dataReady,
        ke = b(v, X);
      tt(i.TEXTURE_CUBE_MAP, v);
      let we;
      if (v.isDepthTexture) {
        if (((he = _(v.format === Zn, v.type)), Ue))
          if (ue) t.texStorage2D(i.TEXTURE_CUBE_MAP, 1, he, X.width, X.height);
          else
            for (let de = 0; de < 6; de++)
              t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, he, X.width, X.height, 0, ee, ne, null);
      } else if (se) {
        ue && Ue && t.texStorage2D(i.TEXTURE_CUBE_MAP, ke, he, X.width, X.height);
        for (let de = 0; de < 6; de++) {
          we = C[de].mipmaps;
          for (let Ge = 0; Ge < we.length; Ge++) {
            let bt = we[Ge];
            v.format !== Fn
              ? ee !== null
                ? ue
                  ? te &&
                    t.compressedTexSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                      Ge,
                      0,
                      0,
                      bt.width,
                      bt.height,
                      ee,
                      bt.data,
                    )
                  : t.compressedTexImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                      Ge,
                      he,
                      bt.width,
                      bt.height,
                      0,
                      bt.data,
                    )
                : Pe(
                    "WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : ue
                ? te &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                    Ge,
                    0,
                    0,
                    bt.width,
                    bt.height,
                    ee,
                    ne,
                    bt.data,
                  )
                : t.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                    Ge,
                    he,
                    bt.width,
                    bt.height,
                    0,
                    ee,
                    ne,
                    bt.data,
                  );
          }
        }
      } else {
        if (((we = v.mipmaps), ue && Ue)) {
          we.length > 0 && ke++;
          let de = Be(C[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, ke, he, de.width, de.height);
        }
        for (let de = 0; de < 6; de++)
          if (Me) {
            ue
              ? te &&
                t.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                  0,
                  0,
                  0,
                  C[de].width,
                  C[de].height,
                  ee,
                  ne,
                  C[de].data,
                )
              : t.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                  0,
                  he,
                  C[de].width,
                  C[de].height,
                  0,
                  ee,
                  ne,
                  C[de].data,
                );
            for (let Ge = 0; Ge < we.length; Ge++) {
              let En = we[Ge].image[de].image;
              ue
                ? te &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                    Ge + 1,
                    0,
                    0,
                    En.width,
                    En.height,
                    ee,
                    ne,
                    En.data,
                  )
                : t.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + de,
                    Ge + 1,
                    he,
                    En.width,
                    En.height,
                    0,
                    ee,
                    ne,
                    En.data,
                  );
            }
          } else {
            ue
              ? te && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, 0, 0, ee, ne, C[de])
              : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + de, 0, he, ee, ne, C[de]);
            for (let Ge = 0; Ge < we.length; Ge++) {
              let bt = we[Ge];
              ue
                ? te &&
                  t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + de, Ge + 1, 0, 0, ee, ne, bt.image[de])
                : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + de, Ge + 1, he, ee, ne, bt.image[de]);
            }
          }
      }
      (w(v) && v.mipmapsAutoUpdate === !0 && T(i.TEXTURE_CUBE_MAP),
        (ie.__version = $.version),
        v.onUpdate && v.onUpdate(v));
    }
    E.__version = v.version;
  }
  function ht(E, v, B, j, $, ie) {
    let ae = r.convert(B.format, B.colorSpace),
      q = r.convert(B.type),
      Y = S(B.internalFormat, ae, q, B.normalized, B.colorSpace),
      se = n.get(v),
      Me = n.get(B);
    if (((Me.__renderTarget = v), !se.__hasExternalTextures)) {
      let C = Math.max(1, v.width >> ie),
        X = Math.max(1, v.height >> ie);
      $ === i.TEXTURE_3D || $ === i.TEXTURE_2D_ARRAY
        ? t.texImage3D($, ie, Y, C, X, v.depth, 0, ae, q, null)
        : t.texImage2D($, ie, Y, C, X, 0, ae, q, null);
    }
    (t.bindFramebuffer(i.FRAMEBUFFER, E),
      re(v)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, j, $, Me.__webglTexture, 0, dt(v))
        : ($ === i.TEXTURE_2D ||
            ($ >= i.TEXTURE_CUBE_MAP_POSITIVE_X && $ <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          i.framebufferTexture2D(i.FRAMEBUFFER, j, $, Me.__webglTexture, ie),
      t.bindFramebuffer(i.FRAMEBUFFER, null));
  }
  function Tn(E, v, B) {
    if ((i.bindRenderbuffer(i.RENDERBUFFER, E), v.depthBuffer)) {
      let j = v.depthTexture,
        $ = j && j.isDepthTexture ? j.type : null,
        ie = _(v.stencilBuffer, $),
        ae = v.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      (re(v)
        ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, dt(v), ie, v.width, v.height)
        : B
          ? i.renderbufferStorageMultisample(i.RENDERBUFFER, dt(v), ie, v.width, v.height)
          : i.renderbufferStorage(i.RENDERBUFFER, ie, v.width, v.height),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, ae, i.RENDERBUFFER, E));
    } else {
      let j = v.textures;
      for (let $ = 0; $ < j.length; $++) {
        let ie = j[$],
          ae = r.convert(ie.format, ie.colorSpace),
          q = r.convert(ie.type),
          Y = S(ie.internalFormat, ae, q, ie.normalized, ie.colorSpace);
        re(v)
          ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, dt(v), Y, v.width, v.height)
          : B
            ? i.renderbufferStorageMultisample(i.RENDERBUFFER, dt(v), Y, v.width, v.height)
            : i.renderbufferStorage(i.RENDERBUFFER, Y, v.width, v.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Ft(E, v, B) {
    let j = v.isWebGLCubeRenderTarget === !0;
    if ((t.bindFramebuffer(i.FRAMEBUFFER, E), !(v.depthTexture && v.depthTexture.isDepthTexture)))
      throw new Error(
        "THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.",
      );
    let $ = n.get(v.depthTexture);
    $.__renderTarget = v;
    let ie = j ? v.depthTexture.image[0] : v.depthTexture.image;
    ((!$.__webglTexture || ie.width !== v.width || ie.height !== v.height) &&
      ((ie.width = v.width), (ie.height = v.height), (v.depthTexture.needsUpdate = !0)),
      j ? me(v.depthTexture, 0) : pe(v.depthTexture, 0));
    let ae = $.__webglTexture,
      q = dt(v),
      Y = j ? i.TEXTURE_CUBE_MAP_POSITIVE_X + B : i.TEXTURE_2D,
      se = v.depthTexture.format === Zn ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (v.depthTexture.format === Vn)
      re(v)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, se, Y, ae, 0, q)
        : i.framebufferTexture2D(i.FRAMEBUFFER, se, Y, ae, 0);
    else if (v.depthTexture.format === Zn)
      re(v)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, se, Y, ae, 0, q)
        : i.framebufferTexture2D(i.FRAMEBUFFER, se, Y, ae, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function rn(E) {
    let v = n.get(E),
      B = E.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== E.depthTexture) {
      let j = E.depthTexture;
      if ((v.__depthDisposeCallback && v.__depthDisposeCallback(), j)) {
        let $ = () => {
          (delete v.__boundDepthTexture,
            delete v.__depthDisposeCallback,
            j.removeEventListener("dispose", $));
        };
        (j.addEventListener("dispose", $), (v.__depthDisposeCallback = $));
      }
      v.__boundDepthTexture = j;
    }
    if (E.depthTexture && !v.__autoAllocateDepthBuffer)
      if (B) for (let j = 0; j < 6; j++) Ft(v.__webglFramebuffer[j], E, j);
      else E.texture.mipmaps.length > 0 ? Ft(v.__webglFramebuffer[0], E, 0) : Ft(v.__webglFramebuffer, E, 0);
    else if (B) {
      v.__webglDepthbuffer = [];
      for (let j = 0; j < 6; j++)
        if ((t.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[j]), v.__webglDepthbuffer[j] === void 0))
          ((v.__webglDepthbuffer[j] = i.createRenderbuffer()), Tn(v.__webglDepthbuffer[j], E, !1));
        else {
          let $ = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
            ie = v.__webglDepthbuffer[j];
          (i.bindRenderbuffer(i.RENDERBUFFER, ie),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, ie));
        }
    } else if (
      (E.texture.mipmaps.length > 0
        ? t.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer[0])
        : t.bindFramebuffer(i.FRAMEBUFFER, v.__webglFramebuffer),
      v.__webglDepthbuffer === void 0)
    )
      ((v.__webglDepthbuffer = i.createRenderbuffer()), Tn(v.__webglDepthbuffer, E, !1));
    else {
      let $ = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        ie = v.__webglDepthbuffer;
      (i.bindRenderbuffer(i.RENDERBUFFER, ie),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, ie));
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function pn(E, v, B) {
    let j = n.get(E);
    (v !== void 0 && ht(j.__webglFramebuffer, E, E.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0),
      B !== void 0 && rn(E));
  }
  function mn(E) {
    let v = E.texture,
      B = n.get(E),
      j = n.get(v);
    (E.addEventListener("dispose", F), N(E));
    let $ = E.textures,
      ie = E.isWebGLCubeRenderTarget === !0,
      ae = $.length > 1;
    if (
      (ae ||
        (j.__webglTexture === void 0 && (j.__webglTexture = i.createTexture()),
        (j.__version = v.version),
        a.memory.textures++),
      ie)
    ) {
      B.__webglFramebuffer = [];
      for (let q = 0; q < 6; q++)
        if (v.mipmaps.length > 0) {
          B.__webglFramebuffer[q] = [];
          for (let Y = 0; Y < v.mipmaps.length; Y++) B.__webglFramebuffer[q][Y] = i.createFramebuffer();
        } else B.__webglFramebuffer[q] = i.createFramebuffer();
    } else {
      if (v.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let q = 0; q < v.mipmaps.length; q++) B.__webglFramebuffer[q] = i.createFramebuffer();
      } else B.__webglFramebuffer = i.createFramebuffer();
      if (ae)
        for (let q = 0, Y = $.length; q < Y; q++) {
          let se = n.get($[q]);
          se.__webglTexture === void 0 && ((se.__webglTexture = i.createTexture()), a.memory.textures++);
        }
      if (E.samples > 0 && re(E) === !1) {
        ((B.__webglMultisampledFramebuffer = i.createFramebuffer()),
          (B.__webglColorRenderbuffer = []),
          t.bindFramebuffer(i.FRAMEBUFFER, B.__webglMultisampledFramebuffer));
        for (let q = 0; q < $.length; q++) {
          let Y = $[q];
          ((B.__webglColorRenderbuffer[q] = i.createRenderbuffer()),
            i.bindRenderbuffer(i.RENDERBUFFER, B.__webglColorRenderbuffer[q]));
          let se = r.convert(Y.format, Y.colorSpace),
            Me = r.convert(Y.type),
            C = S(Y.internalFormat, se, Me, Y.normalized, Y.colorSpace, E.isXRRenderTarget === !0),
            X = dt(E);
          (i.renderbufferStorageMultisample(i.RENDERBUFFER, X, C, E.width, E.height),
            i.framebufferRenderbuffer(
              i.FRAMEBUFFER,
              i.COLOR_ATTACHMENT0 + q,
              i.RENDERBUFFER,
              B.__webglColorRenderbuffer[q],
            ));
        }
        (i.bindRenderbuffer(i.RENDERBUFFER, null),
          E.depthBuffer &&
            ((B.__webglDepthRenderbuffer = i.createRenderbuffer()), Tn(B.__webglDepthRenderbuffer, E, !0)),
          t.bindFramebuffer(i.FRAMEBUFFER, null));
      }
    }
    if (ie) {
      (t.bindTexture(i.TEXTURE_CUBE_MAP, j.__webglTexture), tt(i.TEXTURE_CUBE_MAP, v));
      for (let q = 0; q < 6; q++)
        if (v.mipmaps.length > 0)
          for (let Y = 0; Y < v.mipmaps.length; Y++)
            ht(B.__webglFramebuffer[q][Y], E, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + q, Y);
        else ht(B.__webglFramebuffer[q], E, v, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0);
      (w(v)
        ? T(i.TEXTURE_CUBE_MAP)
        : v.mipmaps.length > 0 &&
          i.texParameteri(i.TEXTURE_CUBE_MAP, i.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1),
        t.unbindTexture());
    } else if (ae) {
      for (let q = 0, Y = $.length; q < Y; q++) {
        let se = $[q],
          Me = n.get(se),
          C = i.TEXTURE_2D;
        ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) &&
          (C = E.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          t.bindTexture(C, Me.__webglTexture),
          tt(C, se),
          ht(B.__webglFramebuffer, E, se, i.COLOR_ATTACHMENT0 + q, C, 0),
          w(se) && T(C));
      }
      t.unbindTexture();
    } else {
      let q = i.TEXTURE_2D;
      if (
        ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) &&
          (q = E.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
        t.bindTexture(q, j.__webglTexture),
        tt(q, v),
        v.mipmaps.length > 0)
      )
        for (let Y = 0; Y < v.mipmaps.length; Y++)
          ht(B.__webglFramebuffer[Y], E, v, i.COLOR_ATTACHMENT0, q, Y);
      else ht(B.__webglFramebuffer, E, v, i.COLOR_ATTACHMENT0, q, 0);
      (w(v) ? T(q) : v.mipmaps.length > 0 && i.texParameteri(q, i.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1),
        t.unbindTexture());
    }
    E.depthBuffer && rn(E);
  }
  function U(E) {
    let v = E.textures;
    for (let B = 0, j = v.length; B < j; B++) {
      let $ = v[B];
      if (w($) && $.mipmapsAutoUpdate === !0) {
        let ie = A(E),
          ae = n.get($).__webglTexture;
        (t.bindTexture(ie, ae), T(ie), t.unbindTexture());
      }
    }
  }
  let gn = [];
  function ut(E) {
    if (E.samples > 0) {
      if (re(E) === !1) {
        let v = E.textures,
          B = E.width,
          j = E.height,
          $ = i.COLOR_BUFFER_BIT,
          ie = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          ae = n.get(E),
          q = v.length > 1;
        if (q)
          for (let se = 0; se < v.length; se++)
            (t.bindFramebuffer(i.FRAMEBUFFER, ae.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.RENDERBUFFER, null),
              t.bindFramebuffer(i.FRAMEBUFFER, ae.__webglFramebuffer),
              i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.TEXTURE_2D, null, 0));
        (t.bindFramebuffer(i.READ_FRAMEBUFFER, ae.__webglMultisampledFramebuffer),
          E.texture.mipmaps.length > 0
            ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ae.__webglFramebuffer[0])
            : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ae.__webglFramebuffer));
        for (let se = 0; se < v.length; se++) {
          if (
            (E.resolveDepthBuffer &&
              (E.depthBuffer && ($ |= i.DEPTH_BUFFER_BIT),
              E.stencilBuffer && E.resolveStencilBuffer && ($ |= i.STENCIL_BUFFER_BIT)),
            q)
          ) {
            i.framebufferRenderbuffer(
              i.READ_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.RENDERBUFFER,
              ae.__webglColorRenderbuffer[se],
            );
            let Me = n.get(v[se]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Me, 0);
          }
          (i.blitFramebuffer(0, 0, B, j, 0, 0, B, j, $, i.NEAREST),
            l === !0 &&
              ((gn.length = 0),
              gn.push(i.COLOR_ATTACHMENT0 + se),
              E.depthBuffer && E.storeMultisampledDepthBuffer === !1 && gn.push(ie),
              i.invalidateFramebuffer(i.READ_FRAMEBUFFER, gn)));
        }
        if ((t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), q))
          for (let se = 0; se < v.length; se++) {
            (t.bindFramebuffer(i.FRAMEBUFFER, ae.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + se,
                i.RENDERBUFFER,
                ae.__webglColorRenderbuffer[se],
              ));
            let Me = n.get(v[se]).__webglTexture;
            (t.bindFramebuffer(i.FRAMEBUFFER, ae.__webglFramebuffer),
              i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.TEXTURE_2D, Me, 0));
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ae.__webglMultisampledFramebuffer);
      } else if (E.depthBuffer && E.storeMultisampledDepthBuffer === !1 && l) {
        let v = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function dt(E) {
    return Math.min(s.maxSamples, E.samples);
  }
  function re(E) {
    let v = n.get(E);
    return (
      E.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1
    );
  }
  function wt(E) {
    let v = a.render.frame;
    h.get(E) !== v && (h.set(E, v), E.update());
  }
  function Ne(E, v) {
    let B = E.colorSpace,
      j = E.format,
      $ = E.type;
    return (
      E.isCompressedTexture === !0 ||
        E.isVideoTexture === !0 ||
        (B !== Cr &&
          B !== hi &&
          (Xe.getTransfer(B) === Qe
            ? (j !== Fn || $ !== tn) &&
              Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")
            : Le("WebGLTextures: Unsupported texture color space:", B))),
      v
    );
  }
  function Be(E) {
    return (
      typeof HTMLImageElement < "u" && E instanceof HTMLImageElement
        ? ((c.width = E.naturalWidth || E.width), (c.height = E.naturalHeight || E.height))
        : typeof VideoFrame < "u" && E instanceof VideoFrame
          ? ((c.width = E.displayWidth), (c.height = E.displayHeight))
          : ((c.width = E.width), (c.height = E.height)),
      c
    );
  }
  ((this.allocateTextureUnit = qe),
    (this.resetTextureUnits = Q),
    (this.getTextureUnits = xe),
    (this.setTextureUnits = ye),
    (this.setTexture2D = pe),
    (this.setTexture2DArray = Se),
    (this.setTexture3D = Ie),
    (this.setTextureCube = me),
    (this.rebindTextures = pn),
    (this.setupRenderTarget = mn),
    (this.updateRenderTargetMipmap = U),
    (this.updateMultisampleRenderTarget = ut),
    (this.setupDepthRenderbuffer = rn),
    (this.setupFrameBufferTexture = ht),
    (this.useMultisampledRTT = re),
    (this.dispose = V));
}
function Hx(i, e) {
  function t(n, s = hi) {
    let r,
      a = Xe.getTransfer(s);
    if (n === tn) return i.UNSIGNED_BYTE;
    if (n === il) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === sl) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === oh) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === lh) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === rh) return i.BYTE;
    if (n === ah) return i.SHORT;
    if (n === $s) return i.UNSIGNED_SHORT;
    if (n === nl) return i.INT;
    if (n === Un) return i.UNSIGNED_INT;
    if (n === Mn) return i.FLOAT;
    if (n === Rt) return i.HALF_FLOAT;
    if (n === ch) return i.ALPHA;
    if (n === hh) return i.RGB;
    if (n === Fn) return i.RGBA;
    if (n === Vn) return i.DEPTH_COMPONENT;
    if (n === Zn) return i.DEPTH_STENCIL;
    if (n === uh) return i.RED;
    if (n === rl) return i.RED_INTEGER;
    if (n === Ni) return i.RG;
    if (n === al) return i.RG_INTEGER;
    if (n === ol) return i.RGBA_INTEGER;
    if (n === ra || n === aa || n === oa || n === la)
      if (a === Qe)
        if (((r = e.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (n === ra) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === aa) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === oa) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === la) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = e.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (n === ra) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === aa) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === oa) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === la) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (n === ll || n === cl || n === hl || n === ul)
      if (((r = e.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (n === ll) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === cl) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === hl) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === ul) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (n === dl || n === fl || n === pl || n === ml || n === gl || n === ca || n === _l)
      if (((r = e.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (n === dl || n === fl) return a === Qe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === pl) return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
        if (n === ml) return r.COMPRESSED_R11_EAC;
        if (n === gl) return r.COMPRESSED_SIGNED_R11_EAC;
        if (n === ca) return r.COMPRESSED_RG11_EAC;
        if (n === _l) return r.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
    if (
      n === xl ||
      n === vl ||
      n === yl ||
      n === Ml ||
      n === Sl ||
      n === bl ||
      n === Tl ||
      n === El ||
      n === wl ||
      n === Al ||
      n === Rl ||
      n === Cl ||
      n === Pl ||
      n === Il
    )
      if (((r = e.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (n === xl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === vl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === yl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Ml)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === Sl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === bl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Tl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === El)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === wl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === Al)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === Rl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Cl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Pl)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Il)
          return a === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (n === Ll || n === Dl || n === Nl)
      if (((r = e.get("EXT_texture_compression_bptc")), r !== null)) {
        if (n === Ll)
          return a === Qe ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Dl) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Nl) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (n === Ul || n === Fl || n === ha || n === Ol)
      if (((r = e.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (n === Ul) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Fl) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === ha) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Ol) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return n === is ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
var Vx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  Wx = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
  Nh = class {
    constructor() {
      ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
    }
    init(e, t) {
      if (this.texture === null) {
        let n = new kr(e.texture);
        ((e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) &&
          ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
          (this.texture = n));
      }
    }
    getMesh(e) {
      if (this.texture !== null && this.mesh === null) {
        let t = e.cameras[0].viewport,
          n = new nt({
            vertexShader: Vx,
            fragmentShader: Wx,
            uniforms: {
              depthColor: { value: this.texture },
              depthWidth: { value: t.z },
              depthHeight: { value: t.w },
            },
          });
        this.mesh = new $e(new Vr(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      ((this.texture = null), (this.mesh = null));
    }
    getDepthTexture() {
      return this.texture;
    }
  },
  Uh = class extends Wn {
    constructor(e, t) {
      super();
      let n = this,
        s = null,
        r = 1,
        a = null,
        o = "local-floor",
        l = 1,
        c = null,
        h = null,
        d = null,
        u = null,
        p = null,
        g = null,
        x = typeof XRWebGLBinding < "u",
        m = new Nh(),
        f = {},
        M = t.getContextAttributes(),
        w = null,
        T = null,
        A = [],
        S = [],
        _ = new ce(),
        b = null,
        N = null,
        R = new Qt();
      R.viewport = new rt();
      let L = new Qt();
      L.viewport = new rt();
      let F = [R, L],
        D = new el(),
        O = null,
        V = null;
      ((this.cameraAutoUpdate = !0),
        (this.enabled = !1),
        (this.isPresenting = !1),
        (this.getController = function (Z) {
          let pe = A[Z];
          return (pe === void 0 && ((pe = new Os()), (A[Z] = pe)), pe.getTargetRaySpace());
        }),
        (this.getControllerGrip = function (Z) {
          let pe = A[Z];
          return (pe === void 0 && ((pe = new Os()), (A[Z] = pe)), pe.getGripSpace());
        }),
        (this.getHand = function (Z) {
          let pe = A[Z];
          return (pe === void 0 && ((pe = new Os()), (A[Z] = pe)), pe.getHandSpace());
        }));
      function J(Z) {
        let pe = S.indexOf(Z.inputSource);
        if (pe === -1) return;
        let Se = A[pe];
        Se !== void 0 &&
          (Se.update(Z.inputSource, Z.frame, c || a),
          Se.dispatchEvent({ type: Z.type, data: Z.inputSource }));
      }
      function H() {
        (s.removeEventListener("select", J),
          s.removeEventListener("selectstart", J),
          s.removeEventListener("selectend", J),
          s.removeEventListener("squeeze", J),
          s.removeEventListener("squeezestart", J),
          s.removeEventListener("squeezeend", J),
          s.removeEventListener("end", H),
          s.removeEventListener("inputsourceschange", K));
        for (let Z = 0; Z < A.length; Z++) {
          let pe = S[Z];
          pe !== null && ((S[Z] = null), A[Z].disconnect(pe));
        }
        ((O = null), (V = null), m.reset());
        for (let Z in f) delete f[Z];
        if (
          (e.setRenderTarget(w),
          (p = null),
          (u = null),
          (d = null),
          (s = null),
          (T = null),
          qe.stop(),
          (n.isPresenting = !1),
          e.setPixelRatio(b),
          e.setSize(_.width, _.height, !1),
          N !== null)
        ) {
          let Z = N.camera;
          ((Z.fov = N.fov), (Z.zoom = N.zoom), Z.updateProjectionMatrix(), (N = null));
        }
        n.dispatchEvent({ type: "sessionend" });
      }
      ((this.setFramebufferScaleFactor = function (Z) {
        ((r = Z),
          n.isPresenting === !0 && Pe("WebXRManager: Cannot change framebuffer scale while presenting."));
      }),
        (this.setReferenceSpaceType = function (Z) {
          ((o = Z),
            n.isPresenting === !0 &&
              Pe("WebXRManager: Cannot change reference space type while presenting."));
        }),
        (this.getReferenceSpace = function () {
          return c || a;
        }),
        (this.setReferenceSpace = function (Z) {
          c = Z;
        }),
        (this.getBaseLayer = function () {
          return u !== null ? u : p;
        }),
        (this.getBinding = function () {
          return (d === null && x && (d = new XRWebGLBinding(s, t)), d);
        }),
        (this.getFrame = function () {
          return g;
        }),
        (this.getSession = function () {
          return s;
        }),
        (this.setSession = async function (Z) {
          if (((s = Z), s !== null)) {
            if (
              ((w = e.getRenderTarget()),
              s.addEventListener("select", J),
              s.addEventListener("selectstart", J),
              s.addEventListener("selectend", J),
              s.addEventListener("squeeze", J),
              s.addEventListener("squeezestart", J),
              s.addEventListener("squeezeend", J),
              s.addEventListener("end", H),
              s.addEventListener("inputsourceschange", K),
              M.xrCompatible !== !0 && (await t.makeXRCompatible()),
              (b = e.getPixelRatio()),
              e.getSize(_),
              x && "createProjectionLayer" in XRWebGLBinding.prototype)
            ) {
              let Se = null,
                Ie = null,
                me = null;
              M.depth &&
                ((me = M.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24),
                (Se = M.stencil ? Zn : Vn),
                (Ie = M.stencil ? is : Un));
              let ze = { colorFormat: t.RGBA8, depthFormat: me, scaleFactor: r };
              ((d = this.getBinding()),
                (u = d.createProjectionLayer(ze)),
                s.updateRenderState({ layers: [u] }),
                e.setPixelRatio(1),
                e.setSize(u.textureWidth, u.textureHeight, !1),
                (T = new Mt(u.textureWidth, u.textureHeight, {
                  format: Fn,
                  type: tn,
                  depthTexture: new ai(
                    u.textureWidth,
                    u.textureHeight,
                    Ie,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    Se,
                  ),
                  stencilBuffer: M.stencil,
                  colorSpace: e.outputColorSpace,
                  samples: M.antialias ? 4 : 0,
                  resolveDepthBuffer: u.ignoreDepthValues === !1,
                  resolveStencilBuffer: u.ignoreDepthValues === !1,
                  storeMultisampledDepthBuffer: u.ignoreDepthValues === !1,
                  storeMultisampledStencilBuffer: u.ignoreDepthValues === !1,
                })));
            } else {
              let Se = {
                antialias: M.antialias,
                alpha: !0,
                depth: M.depth,
                stencil: M.stencil,
                framebufferScaleFactor: r,
              };
              ((p = new XRWebGLLayer(s, t, Se)),
                s.updateRenderState({ baseLayer: p }),
                e.setPixelRatio(1),
                e.setSize(p.framebufferWidth, p.framebufferHeight, !1),
                (T = new Mt(p.framebufferWidth, p.framebufferHeight, {
                  format: Fn,
                  type: tn,
                  colorSpace: e.outputColorSpace,
                  stencilBuffer: M.stencil,
                  resolveDepthBuffer: p.ignoreDepthValues === !1,
                  resolveStencilBuffer: p.ignoreDepthValues === !1,
                  storeMultisampledDepthBuffer: p.ignoreDepthValues === !1,
                  storeMultisampledStencilBuffer: p.ignoreDepthValues === !1,
                })));
            }
            ((T.isXRRenderTarget = !0),
              this.setFoveation(l),
              (c = null),
              (a = await s.requestReferenceSpace(o)),
              qe.setContext(s),
              qe.start(),
              (n.isPresenting = !0),
              n.dispatchEvent({ type: "sessionstart" }));
          }
        }),
        (this.getEnvironmentBlendMode = function () {
          if (s !== null) return s.environmentBlendMode;
        }),
        (this.getDepthTexture = function () {
          return m.getDepthTexture();
        }));
      function K(Z) {
        for (let pe = 0; pe < Z.removed.length; pe++) {
          let Se = Z.removed[pe],
            Ie = S.indexOf(Se);
          Ie >= 0 && ((S[Ie] = null), A[Ie].disconnect(Se));
        }
        for (let pe = 0; pe < Z.added.length; pe++) {
          let Se = Z.added[pe],
            Ie = S.indexOf(Se);
          if (Ie === -1) {
            for (let ze = 0; ze < A.length; ze++)
              if (ze >= S.length) {
                (S.push(Se), (Ie = ze));
                break;
              } else if (S[ze] === null) {
                ((S[ze] = Se), (Ie = ze));
                break;
              }
            if (Ie === -1) break;
          }
          let me = A[Ie];
          me && me.connect(Se);
        }
      }
      function W(Z, pe) {
        (pe === null
          ? Z.matrixWorld.copy(Z.matrix)
          : Z.matrixWorld.multiplyMatrices(pe.matrixWorld, Z.matrix),
          Z.matrixWorldInverse.copy(Z.matrixWorld).invert());
      }
      this.updateCamera = function (Z) {
        if (s === null) return;
        let pe = Z.near,
          Se = Z.far;
        (m.texture !== null && (m.depthNear > 0 && (pe = m.depthNear), m.depthFar > 0 && (Se = m.depthFar)),
          (D.near = L.near = R.near = pe),
          (D.far = L.far = R.far = Se),
          (O !== D.near || V !== D.far) &&
            (s.updateRenderState({ depthNear: D.near, depthFar: D.far }), (O = D.near), (V = D.far)),
          (D.layers.mask = Z.layers.mask | 6),
          (R.layers.mask = D.layers.mask & -5),
          (L.layers.mask = D.layers.mask & -3));
        let Ie = Z.parent,
          me = D.cameras;
        W(D, Ie);
        for (let ze = 0; ze < me.length; ze++) W(me[ze], Ie);
        (D.projectionMatrix.copy(R.projectionMatrix),
          D.projectionMatrixInverse.copy(R.projectionMatrixInverse),
          N === null && Z.isPerspectiveCamera && (N = { camera: Z, fov: Z.fov, zoom: Z.zoom }),
          Q(Z, D, Ie));
      };
      function Q(Z, pe, Se) {
        (Se === null
          ? Z.matrix.copy(pe.matrixWorld)
          : (Z.matrix.copy(Se.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(pe.matrixWorld)),
          Z.matrix.decompose(Z.position, Z.quaternion, Z.scale),
          Z.updateMatrixWorld(!0),
          Z.projectionMatrix.copy(pe.projectionMatrix),
          Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),
          Z.isPerspectiveCamera &&
            ((Z.fov = Us * 2 * Math.atan(1 / Z.projectionMatrix.elements[5])), (Z.zoom = 1)));
      }
      ((this.getCamera = function () {
        return D;
      }),
        (this.getFoveation = function () {
          if (!(u === null && p === null)) return l;
        }),
        (this.setFoveation = function (Z) {
          ((l = Z),
            u !== null && (u.fixedFoveation = Z),
            p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = Z));
        }),
        (this.hasDepthSensing = function () {
          return m.texture !== null;
        }),
        (this.getDepthSensingMesh = function () {
          return m.getMesh(D);
        }),
        (this.getCameraTexture = function (Z) {
          return f[Z];
        }));
      let xe = null;
      function ye(Z, pe) {
        if (((h = pe.getViewerPose(c || a)), (g = pe), h !== null)) {
          let Se = h.views;
          p !== null && (e.setRenderTargetFramebuffer(T, p.framebuffer), e.setRenderTarget(T));
          let Ie = !1;
          Se.length !== D.cameras.length && ((D.cameras.length = 0), (Ie = !0));
          for (let De = 0; De < Se.length; De++) {
            let tt = Se[De],
              ct = null;
            if (p !== null) ct = p.getViewport(tt);
            else {
              let Ut = d.getViewSubImage(u, tt);
              ((ct = Ut.viewport),
                De === 0 &&
                  (e.setRenderTargetTextures(T, Ut.colorTexture, Ut.depthStencilTexture),
                  e.setRenderTarget(T)));
            }
            let Ye = F[De];
            (Ye === void 0 && ((Ye = new Qt()), Ye.layers.enable(De), (Ye.viewport = new rt()), (F[De] = Ye)),
              Ye.matrix.fromArray(tt.transform.matrix),
              Ye.matrix.decompose(Ye.position, Ye.quaternion, Ye.scale),
              Ye.projectionMatrix.fromArray(tt.projectionMatrix),
              Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),
              Ye.viewport.set(ct.x, ct.y, ct.width, ct.height),
              De === 0 && (D.matrix.copy(Ye.matrix), D.matrix.decompose(D.position, D.quaternion, D.scale)),
              Ie === !0 && D.cameras.push(Ye));
          }
          let me = s.enabledFeatures;
          if (me && me.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && x) {
            d = n.getBinding();
            let De = d.getDepthInformation(Se[0]);
            De && De.isValid && De.texture && m.init(De, s.renderState);
          }
          if (me && me.includes("camera-access") && x) {
            (e.state.unbindTexture(), (d = n.getBinding()));
            for (let De = 0; De < Se.length; De++) {
              let tt = Se[De].camera;
              if (tt) {
                let ct = f[tt];
                ct || ((ct = new kr()), (f[tt] = ct));
                let Ye = d.getCameraImage(tt);
                ct.sourceTexture = Ye;
              }
            }
          }
        }
        for (let Se = 0; Se < A.length; Se++) {
          let Ie = S[Se],
            me = A[Se];
          Ie !== null && me !== void 0 && me.update(Ie, pe, c || a);
        }
        (xe && xe(Z, pe),
          pe.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: pe }),
          (g = null));
      }
      let qe = new hf();
      (qe.setAnimationLoop(ye),
        (this.setAnimationLoop = function (Z) {
          xe = Z;
        }),
        (this.dispose = function () {}));
    }
  },
  Xx = new et(),
  yf = new Oe();
yf.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function qx(i, e) {
  function t(m, f) {
    (m.matrixAutoUpdate === !0 && m.updateMatrix(), f.value.copy(m.matrix));
  }
  function n(m, f) {
    (f.color.getRGB(m.fogColor.value, Mh(i)),
      f.isFog
        ? ((m.fogNear.value = f.near), (m.fogFar.value = f.far))
        : f.isFogExp2 && (m.fogDensity.value = f.density));
  }
  function s(m, f, M, w, T) {
    f.isNodeMaterial
      ? (f.uniformsNeedUpdate = !1)
      : f.isMeshBasicMaterial
        ? r(m, f)
        : f.isMeshLambertMaterial
          ? (r(m, f), f.envMap && (m.envMapIntensity.value = f.envMapIntensity))
          : f.isMeshToonMaterial
            ? (r(m, f), d(m, f))
            : f.isMeshPhongMaterial
              ? (r(m, f), h(m, f), f.envMap && (m.envMapIntensity.value = f.envMapIntensity))
              : f.isMeshStandardMaterial
                ? (r(m, f), u(m, f), f.isMeshPhysicalMaterial && p(m, f, T))
                : f.isMeshMatcapMaterial
                  ? (r(m, f), g(m, f))
                  : f.isMeshDepthMaterial
                    ? r(m, f)
                    : f.isMeshDistanceMaterial
                      ? (r(m, f), x(m, f))
                      : f.isMeshNormalMaterial
                        ? r(m, f)
                        : f.isLineBasicMaterial
                          ? (a(m, f), f.isLineDashedMaterial && o(m, f))
                          : f.isPointsMaterial
                            ? l(m, f, M, w)
                            : f.isSpriteMaterial
                              ? c(m, f)
                              : f.isShadowMaterial
                                ? (m.color.value.copy(f.color), (m.opacity.value = f.opacity))
                                : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function r(m, f) {
    ((m.opacity.value = f.opacity),
      f.color && m.diffuse.value.copy(f.color),
      f.emissive && m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),
      f.map && ((m.map.value = f.map), t(f.map, m.mapTransform)),
      f.alphaMap && ((m.alphaMap.value = f.alphaMap), t(f.alphaMap, m.alphaMapTransform)),
      f.bumpMap &&
        ((m.bumpMap.value = f.bumpMap),
        t(f.bumpMap, m.bumpMapTransform),
        (m.bumpScale.value = f.bumpScale),
        f.side === Et && (m.bumpScale.value *= -1)),
      f.normalMap &&
        ((m.normalMap.value = f.normalMap),
        t(f.normalMap, m.normalMapTransform),
        m.normalScale.value.copy(f.normalScale),
        f.side === Et && m.normalScale.value.negate()),
      f.displacementMap &&
        ((m.displacementMap.value = f.displacementMap),
        t(f.displacementMap, m.displacementMapTransform),
        (m.displacementScale.value = f.displacementScale),
        (m.displacementBias.value = f.displacementBias)),
      f.emissiveMap && ((m.emissiveMap.value = f.emissiveMap), t(f.emissiveMap, m.emissiveMapTransform)),
      f.specularMap && ((m.specularMap.value = f.specularMap), t(f.specularMap, m.specularMapTransform)),
      f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
    let M = e.get(f),
      w = M.envMap,
      T = M.envMapRotation;
    (w &&
      ((m.envMap.value = w),
      m.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(T)).transpose(),
      w.isCubeTexture && w.isRenderTargetTexture === !1 && m.envMapRotation.value.premultiply(yf),
      (m.reflectivity.value = f.reflectivity),
      (m.ior.value = f.ior),
      (m.refractionRatio.value = f.refractionRatio)),
      f.lightMap &&
        ((m.lightMap.value = f.lightMap),
        (m.lightMapIntensity.value = f.lightMapIntensity),
        t(f.lightMap, m.lightMapTransform)),
      f.aoMap &&
        ((m.aoMap.value = f.aoMap),
        (m.aoMapIntensity.value = f.aoMapIntensity),
        t(f.aoMap, m.aoMapTransform)));
  }
  function a(m, f) {
    (m.diffuse.value.copy(f.color),
      (m.opacity.value = f.opacity),
      f.map && ((m.map.value = f.map), t(f.map, m.mapTransform)));
  }
  function o(m, f) {
    ((m.dashSize.value = f.dashSize),
      (m.totalSize.value = f.dashSize + f.gapSize),
      (m.scale.value = f.scale));
  }
  function l(m, f, M, w) {
    (m.diffuse.value.copy(f.color),
      (m.opacity.value = f.opacity),
      (m.size.value = f.size * M),
      (m.scale.value = w * 0.5),
      f.map && ((m.map.value = f.map), t(f.map, m.uvTransform)),
      f.alphaMap && ((m.alphaMap.value = f.alphaMap), t(f.alphaMap, m.alphaMapTransform)),
      f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
  }
  function c(m, f) {
    (m.diffuse.value.copy(f.color),
      (m.opacity.value = f.opacity),
      (m.rotation.value = f.rotation),
      f.map && ((m.map.value = f.map), t(f.map, m.mapTransform)),
      f.alphaMap && ((m.alphaMap.value = f.alphaMap), t(f.alphaMap, m.alphaMapTransform)),
      f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
  }
  function h(m, f) {
    (m.specular.value.copy(f.specular), (m.shininess.value = Math.max(f.shininess, 1e-4)));
  }
  function d(m, f) {
    f.gradientMap && (m.gradientMap.value = f.gradientMap);
  }
  function u(m, f) {
    ((m.metalness.value = f.metalness),
      f.metalnessMap && ((m.metalnessMap.value = f.metalnessMap), t(f.metalnessMap, m.metalnessMapTransform)),
      (m.roughness.value = f.roughness),
      f.roughnessMap && ((m.roughnessMap.value = f.roughnessMap), t(f.roughnessMap, m.roughnessMapTransform)),
      f.envMap && (m.envMapIntensity.value = f.envMapIntensity));
  }
  function p(m, f, M) {
    ((m.ior.value = f.ior),
      f.diffuseRoughness > 0 &&
        ((m.diffuseRoughness.value = f.diffuseRoughness),
        f.diffuseRoughnessMap &&
          ((m.diffuseRoughnessMap.value = f.diffuseRoughnessMap),
          t(f.diffuseRoughnessMap, m.diffuseRoughnessMapTransform))),
      f.sheen > 0 &&
        (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),
        (m.sheenRoughness.value = f.sheenRoughness),
        f.sheenColorMap &&
          ((m.sheenColorMap.value = f.sheenColorMap), t(f.sheenColorMap, m.sheenColorMapTransform)),
        f.sheenRoughnessMap &&
          ((m.sheenRoughnessMap.value = f.sheenRoughnessMap),
          t(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
      f.clearcoat > 0 &&
        ((m.clearcoat.value = f.clearcoat),
        (m.clearcoatRoughness.value = f.clearcoatRoughness),
        f.clearcoatMap &&
          ((m.clearcoatMap.value = f.clearcoatMap), t(f.clearcoatMap, m.clearcoatMapTransform)),
        f.clearcoatRoughnessMap &&
          ((m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap),
          t(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
        f.clearcoatNormalMap &&
          ((m.clearcoatNormalMap.value = f.clearcoatNormalMap),
          t(f.clearcoatNormalMap, m.clearcoatNormalMapTransform),
          m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),
          f.side === Et && m.clearcoatNormalScale.value.negate())),
      f.dispersion > 0 && (m.dispersion.value = f.dispersion),
      f.retroreflectivity > 0 && (m.retroreflectivity.value = f.retroreflectivity),
      f.iridescence > 0 &&
        ((m.iridescence.value = f.iridescence),
        (m.iridescenceIOR.value = f.iridescenceIOR),
        (m.iridescenceThicknessMinimum.value = f.iridescenceThicknessMinimum),
        (m.iridescenceThicknessMaximum.value = f.iridescenceThicknessMaximum),
        f.iridescenceMap &&
          ((m.iridescenceMap.value = f.iridescenceMap), t(f.iridescenceMap, m.iridescenceMapTransform)),
        f.iridescenceThicknessMap &&
          ((m.iridescenceThicknessMap.value = f.iridescenceThicknessMap),
          t(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
      f.transmission > 0 &&
        ((m.transmission.value = f.transmission),
        (m.transmissionSamplerMap.value = M.texture),
        m.transmissionSamplerSize.value.set(M.width, M.height),
        f.transmissionMap &&
          ((m.transmissionMap.value = f.transmissionMap), t(f.transmissionMap, m.transmissionMapTransform)),
        (m.thickness.value = f.thickness),
        f.thicknessMap &&
          ((m.thicknessMap.value = f.thicknessMap), t(f.thicknessMap, m.thicknessMapTransform)),
        (m.attenuationDistance.value = f.attenuationDistance),
        m.attenuationColor.value.copy(f.attenuationColor)),
      f.anisotropy > 0 &&
        (m.anisotropyVector.value.set(
          f.anisotropy * Math.cos(f.anisotropyRotation),
          f.anisotropy * Math.sin(f.anisotropyRotation),
        ),
        f.anisotropyMap &&
          ((m.anisotropyMap.value = f.anisotropyMap), t(f.anisotropyMap, m.anisotropyMapTransform))),
      (m.specularIntensity.value = f.specularIntensity),
      m.specularColor.value.copy(f.specularColor),
      f.specularColorMap &&
        ((m.specularColorMap.value = f.specularColorMap), t(f.specularColorMap, m.specularColorMapTransform)),
      f.specularIntensityMap &&
        ((m.specularIntensityMap.value = f.specularIntensityMap),
        t(f.specularIntensityMap, m.specularIntensityMapTransform)));
  }
  function g(m, f) {
    f.matcap && (m.matcap.value = f.matcap);
  }
  function x(m, f) {
    let M = e.get(f).light;
    (m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),
      (m.nearDistance.value = M.shadow.camera.near),
      (m.farDistance.value = M.shadow.camera.far));
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function Yx(i, e, t, n) {
  let s = {},
    r = {};
  function a(M, w) {
    let T = w.program;
    n.uniformBlockBinding(M, T, s[M.id]);
  }
  function o(M, w) {
    let T = s[M.id];
    T === void 0 && (g(M), (T = l(M)), (s[M.id] = T), M.addEventListener("dispose", m));
    let A = w.program;
    n.updateUBOMapping(M, A);
    let S = e.render.frame;
    r[M.id] !== S && (c(M), (r[M.id] = S));
  }
  function l(M) {
    let w = i.createBuffer(),
      T = M.__size,
      A = M.usage;
    return (
      i.bindBuffer(i.UNIFORM_BUFFER, w),
      i.bufferData(i.UNIFORM_BUFFER, T, A),
      i.bindBuffer(i.UNIFORM_BUFFER, null),
      w
    );
  }
  function c(M) {
    let w = s[M.id],
      T = M.uniforms,
      A = M.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, w);
    for (let S = 0, _ = T.length; S < _; S++) {
      let b = T[S];
      if (Array.isArray(b)) for (let N = 0, R = b.length; N < R; N++) h(b[N], S, N, A);
      else h(b, S, 0, A);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function h(M, w, T, A) {
    if (u(M, w, T, A) === !0) {
      let S = M.__offset,
        _ = M.value;
      if (Array.isArray(_)) {
        let b = 0;
        for (let N = 0; N < _.length; N++) {
          let R = _[N],
            L = x(R, !0);
          (d(R, M.__data, b), (b += L.storage / Float32Array.BYTES_PER_ELEMENT));
        }
      } else d(_, M.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, S, M.__data);
    }
  }
  function d(M, w, T) {
    typeof M == "number" || typeof M == "boolean"
      ? (w[T] = M)
      : M.isMatrix3
        ? ((w[T] = M.elements[0]),
          (w[T + 1] = M.elements[1]),
          (w[T + 2] = M.elements[2]),
          (w[T + 3] = 0),
          (w[T + 4] = M.elements[3]),
          (w[T + 5] = M.elements[4]),
          (w[T + 6] = M.elements[5]),
          (w[T + 7] = 0),
          (w[T + 8] = M.elements[6]),
          (w[T + 9] = M.elements[7]),
          (w[T + 10] = M.elements[8]),
          (w[T + 11] = 0))
        : ArrayBuffer.isView(M)
          ? w.set(M.subarray(0, w.length - T), T)
          : M.toArray(w, T);
  }
  function u(M, w, T, A) {
    let S = M.value,
      _ = w + "_" + T;
    if (Array.isArray(S)) {
      A[_] === void 0 && (A[_] = []);
      let b = A[_],
        N = !1;
      for (let R = 0; R < S.length; R++) p(S[R], b, R) === !0 && (N = !0);
      return N;
    }
    return p(S, A, _);
  }
  function p(M, w, T) {
    if (w[T] === void 0)
      return (
        typeof M == "number" || typeof M == "boolean"
          ? (w[T] = M)
          : ArrayBuffer.isView(M)
            ? (w[T] = M.slice())
            : (w[T] = M.clone()),
        !0
      );
    {
      let A = w[T];
      if (typeof M == "number" || typeof M == "boolean") {
        if (A !== M) return ((w[T] = M), !0);
      } else {
        if (ArrayBuffer.isView(M)) return !0;
        if (A.equals(M) === !1) return (A.copy(M), !0);
      }
    }
    return !1;
  }
  function g(M) {
    let w = M.uniforms,
      T = 0,
      A = 16;
    for (let _ = 0, b = w.length; _ < b; _++) {
      let N = Array.isArray(w[_]) ? w[_] : [w[_]];
      for (let R = 0, L = N.length; R < L; R++) {
        let F = N[R],
          D = Array.isArray(F.value) ? F.value : [F.value],
          O = Array.isArray(w[_]) || Array.isArray(F.value),
          V = T;
        for (let H = 0, K = D.length; H < K; H++) {
          let W = D[H],
            Q = x(W, O),
            xe = T % A,
            ye = xe % Q.boundary,
            qe = xe + ye;
          ((T += ye), qe !== 0 && A - qe < Q.storage && (T += A - qe), H === 0 && (V = T), (T += Q.storage));
        }
        let J = F.type === "int" ? Int32Array : F.type === "uint" ? Uint32Array : Float32Array;
        ((F.__data = new J((T - V) / Float32Array.BYTES_PER_ELEMENT)), (F.__offset = V));
      }
    }
    let S = T % A;
    return (S > 0 && (T += A - S), (M.__size = T), (M.__cache = {}), this);
  }
  function x(M, w) {
    let T = { boundary: 0, storage: 0 };
    return (
      typeof M == "number" || typeof M == "boolean"
        ? ((T.boundary = 4), (T.storage = 4))
        : M.isVector2
          ? ((T.boundary = 8), (T.storage = 8))
          : M.isVector3 || M.isColor
            ? ((T.boundary = 16), (T.storage = 12))
            : M.isVector4
              ? ((T.boundary = 16), (T.storage = 16))
              : M.isMatrix3
                ? ((T.boundary = 16), (T.storage = 48))
                : M.isMatrix4
                  ? ((T.boundary = 16), (T.storage = 64))
                  : M.isTexture
                    ? Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                    : ArrayBuffer.isView(M)
                      ? ((T.boundary = 16), (T.storage = M.byteLength))
                      : Pe("WebGLRenderer: Unsupported uniform value type.", M),
      w === !0 && ((T.boundary = 16), (T.storage = Math.ceil(T.storage / 16) * 16)),
      T
    );
  }
  function m(M) {
    let w = M.target;
    (w.removeEventListener("dispose", m), i.deleteBuffer(s[w.id]), delete s[w.id], delete r[w.id]);
  }
  function f() {
    for (let M in s) i.deleteBuffer(s[M]);
    ((s = {}), (r = {}));
  }
  return { bind: a, update: o, dispose: f };
}
var Zx = new Uint16Array([
    12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840,
    12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705,
    15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702,
    12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506,
    14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654,
    13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428,
    14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769,
    13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403,
    14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954,
    12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401,
    14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104,
    12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393,
    14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451,
    15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871,
    9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272,
    10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787,
    14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675,
    15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274,
    14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619,
    15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565,
    14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402,
    15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846,
    14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942,
    15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050,
    14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123,
    15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094,
    14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563,
    15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911,
    14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122,
    15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451,
    14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0,
    15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749,
    14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183,
  ]),
  Jn = null;
function Jx() {
  return (
    Jn === null &&
      ((Jn = new Co(Zx, 16, 16, Ni, Rt)),
      (Jn.name = "DFG_LUT"),
      (Jn.minFilter = jt),
      (Jn.magFilter = jt),
      (Jn.wrapS = Gn),
      (Jn.wrapT = Gn),
      (Jn.generateMipmaps = !1),
      (Jn.needsUpdate = !0)),
    Jn
  );
}
var Xl = class {
  constructor(e = {}) {
    let {
      canvas: t = Nd(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: d = !1,
      reversedDepthBuffer: u = !1,
      outputBufferType: p = tn,
    } = e;
    this.isWebGLRenderer = !0;
    let g;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = n.getContextAttributes().alpha;
    } else g = a;
    let x = p,
      m = new Set([ol, al, rl]),
      f = new Set([tn, Un, $s, is, il, sl]),
      M = new Uint32Array(4),
      w = new Int32Array(4),
      T = { textures: [], min: [], max: [], resolution: [], intensity: [] },
      A = null,
      S = null,
      _ = [],
      b = [],
      N = null;
    ((this.domElement = t),
      (this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = Yn),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    let R = this,
      L = !1,
      F = null,
      D = null,
      O = null,
      V = null;
    this._outputColorSpace = Nt;
    let J = 0,
      H = 0,
      K = null,
      W = -1,
      Q = null,
      xe = new rt(),
      ye = new rt(),
      qe = null,
      Z = new Ce(0),
      pe = 0,
      Se = t.width,
      Ie = t.height,
      me = 1,
      ze = null,
      St = null,
      De = new rt(0, 0, Se, Ie),
      tt = new rt(0, 0, Se, Ie),
      ct = !1,
      Ye = new Ei(),
      Ut = new Po(),
      xt = !1,
      fn = !1,
      ht = new et(),
      Tn = new P(),
      Ft = new rt(),
      rn = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
      pn = !1;
    function mn() {
      return K === null ? me : 1;
    }
    let U = n;
    function gn(y, I) {
      return t.getContext(y, I);
    }
    let ut, dt, re, wt, Ne, Be, E, v, B, j, $, ie, ae, q, Y, se, Me, C, X, ee, ne, he, ue;
    try {
      let y = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: d,
      };
      if (
        ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"188"}`),
        t.addEventListener("webglcontextlost", ke, !1),
        t.addEventListener("webglcontextrestored", we, !1),
        t.addEventListener("webglcontextcreationerror", de, !1),
        U === null)
      ) {
        let I = "webgl2";
        if (((U = gn(I, y)), U === null))
          throw gn(I)
            ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.")
            : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      Ue();
    } catch (y) {
      throw (
        t.removeEventListener("webglcontextlost", ke, !1),
        t.removeEventListener("webglcontextrestored", we, !1),
        t.removeEventListener("webglcontextcreationerror", de, !1),
        Le("WebGLRenderer: " + y.message),
        y
      );
    }
    function Ue() {
      ((ut = new a_(U)),
        ut.init(),
        (ne = new Hx(U, ut)),
        (dt = new J0(U, ut, e, ne)),
        (re = new kx(U, ut)),
        dt.reversedDepthBuffer && u && re.buffers.depth.setReversed(!0),
        (D = U.createFramebuffer()),
        (O = U.createFramebuffer()),
        (V = U.createFramebuffer()),
        (wt = new c_(U)),
        (Ne = new wx()),
        (Be = new Gx(U, ut, re, Ne, dt, ne, wt)),
        (E = new r_(R)),
        (v = new lm(U)),
        (he = new Y0(U, v)),
        (B = new o_(U, v, wt, he)),
        (j = new u_(U, B, v, he, wt)),
        (C = new h_(U, dt, Be)),
        (Y = new $0(Ne)),
        ($ = new Ex(R, E, ut, dt, he, Y)),
        (ie = new qx(R, Ne)),
        (ae = new Rx()),
        (q = new Nx(ut)),
        (Me = new q0(R, E, re, j, g, l)),
        (se = new zx(R, j, dt)),
        (ue = new Yx(U, wt, dt, re)),
        (X = new Z0(U, ut, wt)),
        (ee = new l_(U, ut, wt)),
        (wt.programs = $.programs),
        (R.capabilities = dt),
        (R.extensions = ut),
        (R.properties = Ne),
        (R.renderLists = ae),
        (R.shadowMap = se),
        (R.state = re),
        (R.info = wt));
    }
    x !== tn && (N = new f_(x, t.width, t.height, o, s, r));
    let te = new Uh(R, U);
    ((this.xr = te),
      (this.getContext = function () {
        return U;
      }),
      (this.getContextAttributes = function () {
        return U.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        let y = ut.get("WEBGL_lose_context");
        y && y.loseContext();
      }),
      (this.forceContextRestore = function () {
        let y = ut.get("WEBGL_lose_context");
        y && y.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return me;
      }),
      (this.setPixelRatio = function (y) {
        y === void 0 || y === me || ((me = y), this.setSize(Se, Ie, !1));
      }),
      (this.getSize = function (y) {
        return y.set(Se, Ie);
      }),
      (this.setSize = function (y, I, G = !0) {
        if (te.isPresenting) {
          Pe("WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        ((Se = y),
          (Ie = I),
          (t.width = Math.floor(y * me)),
          (t.height = Math.floor(I * me)),
          G === !0 && ((t.style.width = y + "px"), (t.style.height = I + "px")),
          N !== null && N.setSize(t.width, t.height),
          this.setViewport(0, 0, y, I));
      }),
      (this.getDrawingBufferSize = function (y) {
        return y.set(Se * me, Ie * me).floor();
      }),
      (this.setDrawingBufferSize = function (y, I, G) {
        ((Se = y),
          (Ie = I),
          (me = G),
          (t.width = Math.floor(y * G)),
          (t.height = Math.floor(I * G)),
          N !== null && N.setSize(t.width, t.height),
          this.setViewport(0, 0, y, I));
      }),
      (this.setEffects = function (y) {
        if (x === tn) {
          Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
          return;
        }
        if (y) {
          for (let I = 0; I < y.length; I++)
            if (y[I].isOutputPass === !0) {
              Pe(
                "WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.",
              );
              break;
            }
        }
        N.setEffects(y || []);
      }),
      (this.getCurrentViewport = function (y) {
        return y.copy(xe);
      }),
      (this.getViewport = function (y) {
        return y.copy(De);
      }),
      (this.setViewport = function (y, I, G, z) {
        (y.isVector4 ? De.set(y.x, y.y, y.z, y.w) : De.set(y, I, G, z),
          re.viewport(xe.copy(De).multiplyScalar(mn()).round()));
      }),
      (this.getScissor = function (y) {
        return y.copy(tt);
      }),
      (this.setScissor = function (y, I, G, z) {
        (y.isVector4 ? tt.set(y.x, y.y, y.z, y.w) : tt.set(y, I, G, z),
          re.scissor(ye.copy(tt).multiplyScalar(mn()).round()));
      }),
      (this.getScissorTest = function () {
        return ct;
      }),
      (this.setScissorTest = function (y) {
        re.setScissorTest((ct = y));
      }),
      (this.setOpaqueSort = function (y) {
        ze = y;
      }),
      (this.setTransparentSort = function (y) {
        St = y;
      }),
      (this.getClearColor = function (y) {
        return y.copy(Me.getClearColor());
      }),
      (this.setClearColor = function () {
        Me.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return Me.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        Me.setClearAlpha(...arguments);
      }),
      (this.clear = function (y = !0, I = !0, G = !0) {
        let z = 0;
        if (y) {
          let k = !1;
          if (K !== null) {
            let oe = K.texture.format;
            k = m.has(oe);
          }
          if (k) {
            let oe = K.texture.type,
              be = f.has(oe),
              le = Me.getClearColor(),
              ge = Me.getClearAlpha(),
              Re = le.r,
              Fe = le.g,
              Ze = le.b;
            be
              ? ((M[0] = Re), (M[1] = Fe), (M[2] = Ze), (M[3] = ge), U.clearBufferuiv(U.COLOR, 0, M))
              : ((w[0] = Re), (w[1] = Fe), (w[2] = Ze), (w[3] = ge), U.clearBufferiv(U.COLOR, 0, w));
          } else z |= U.COLOR_BUFFER_BIT;
        }
        (I && ((z |= U.DEPTH_BUFFER_BIT), this.state.buffers.depth.setMask(!0)),
          G && ((z |= U.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          z !== 0 && U.clear(z));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.setNodesHandler = function (y) {
        (y.setRenderer(this), (F = y));
      }),
      (this.dispose = function () {
        (t.removeEventListener("webglcontextlost", ke, !1),
          t.removeEventListener("webglcontextrestored", we, !1),
          t.removeEventListener("webglcontextcreationerror", de, !1),
          N !== null && N.dispose(),
          Me.dispose(),
          ae.dispose(),
          q.dispose(),
          Be.dispose(),
          Ne.dispose(),
          E.dispose(),
          j.dispose(),
          B.dispose(),
          he.dispose(),
          ue.dispose(),
          $.dispose(),
          te.dispose(),
          te.removeEventListener("sessionstart", au),
          te.removeEventListener("sessionend", ou),
          Gi.stop());
      }));
    function ke(y) {
      (y.preventDefault(), Ir("WebGLRenderer: Context Lost."), (L = !0));
    }
    function we() {
      (Ir("WebGLRenderer: Context Restored."), (L = !1));
      let y = wt.autoReset,
        I = se.enabled,
        G = se.autoUpdate,
        z = se.needsUpdate,
        k = se.type;
      (Ue(), (wt.autoReset = y), (se.enabled = I), (se.autoUpdate = G), (se.needsUpdate = z), (se.type = k));
    }
    function de(y) {
      Le("WebGLRenderer: A WebGL context could not be created. Reason: ", y.statusMessage);
    }
    function Ge(y) {
      let I = y.target;
      (I.removeEventListener("dispose", Ge), bt(I));
    }
    function bt(y) {
      (En(y), Ne.remove(y));
    }
    function En(y) {
      let I = Ne.get(y).programs;
      I !== void 0 &&
        (I.forEach(function (G) {
          $.releaseProgram(G);
        }),
        (y.isShaderMaterial || y.isNodeMaterial) && $.releaseShaderCache(y));
    }
    this.renderBufferDirect = function (y, I, G, z, k, oe) {
      I === null && (I = rn);
      let be = k.isMesh && k.matrixWorld.determinantAffine() < 0,
        le = Qf(y, I, G, z, k);
      re.setMaterial(z, be);
      let ge = G.index,
        Re = 1;
      if (z.wireframe === !0) {
        if (((ge = B.getWireframeAttribute(G)), ge === void 0)) return;
        Re = 2;
      }
      let Fe = G.drawRange,
        Ze = G.attributes.position,
        Ee = Fe.start * Re,
        We = (Fe.start + Fe.count) * Re;
      (oe !== null && ((Ee = Math.max(Ee, oe.start * Re)), (We = Math.min(We, (oe.start + oe.count) * Re))),
        ge !== null
          ? ((Ee = Math.max(Ee, 0)), (We = Math.min(We, ge.count)))
          : Ze != null && ((Ee = Math.max(Ee, 0)), (We = Math.min(We, Ze.count))));
      let vt = We - Ee;
      if (vt < 0 || vt === 1 / 0) return;
      he.setup(k, z, le, G, ge);
      let st,
        it = X;
      if ((ge !== null && ((st = v.get(ge)), (it = ee), it.setIndex(st)), k.isMesh))
        z.wireframe === !0
          ? (re.setLineWidth(z.wireframeLinewidth * mn()), it.setMode(U.LINES))
          : it.setMode(U.TRIANGLES);
      else if (k.isLine) {
        let kt = z.linewidth;
        (kt === void 0 && (kt = 1),
          re.setLineWidth(kt * mn()),
          k.isLineSegments
            ? it.setMode(U.LINES)
            : k.isLineLoop
              ? it.setMode(U.LINE_LOOP)
              : it.setMode(U.LINE_STRIP));
      } else k.isPoints ? it.setMode(U.POINTS) : k.isSprite && it.setMode(U.TRIANGLES);
      if (k.isBatchedMesh)
        if (ut.get("WEBGL_multi_draw"))
          it.renderMultiDraw(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount);
        else {
          let kt = k._multiDrawStarts,
            Te = k._multiDrawCounts,
            $t = k._multiDrawCount,
            je = ge ? v.get(ge).bytesPerElement : 1,
            Hi = Ne.get(z).currentProgram.getUniforms();
          for (let Gt = 0; Gt < $t; Gt++) (Hi.setValue(U, "_gl_DrawID", Gt), it.render(kt[Gt] / je, Te[Gt]));
        }
      else if (k.isInstancedMesh) it.renderInstances(Ee, vt, k.count);
      else if (G.isInstancedBufferGeometry) {
        let kt = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0,
          Te = Math.min(G.instanceCount, kt);
        it.renderInstances(Ee, vt, Te);
      } else it.render(Ee, vt);
    };
    function ru(y, I, G, z) {
      (F !== null && y.isNodeMaterial && F.setObject(z, y),
        xt === !0 && Y.setState(y, G, !1),
        y.transparent === !0 && y.side === qt && y.forceSinglePass === !1
          ? ((y.side = Et),
            (y.needsUpdate = !0),
            mr(y, I, z),
            (y.side = Li),
            (y.needsUpdate = !0),
            mr(y, I, z),
            (y.side = qt))
          : mr(y, I, z));
    }
    ((this.compile = function (y, I, G = null) {
      (G === null && (G = y),
        F !== null && F.renderStart(y, I, G),
        (S = q.get(G)),
        S.init(I),
        b.push(S),
        G.traverseVisible(function (k) {
          k.isLight && k.layers.test(I.layers) && (S.pushLight(k), k.castShadow && S.pushShadow(k));
        }),
        y !== G &&
          y.traverseVisible(function (k) {
            k.isLight && k.layers.test(I.layers) && (S.pushLight(k), k.castShadow && S.pushShadow(k));
          }),
        S.setupLights(),
        F !== null && F.updateLights(S.state.lightsArray),
        (fn = this.localClippingEnabled),
        (xt = Y.init(this.clippingPlanes, fn)),
        xt === !0 && Y.setGlobalState(this.clippingPlanes, I),
        F !== null && se.render(S.state.shadowsArray, G, I));
      let z = new Set();
      return (
        y.traverse(function (k) {
          if (!(k.isMesh || k.isPoints || k.isLine || k.isSprite)) return;
          let oe = k.material;
          if (oe)
            if (Array.isArray(oe))
              for (let be = 0; be < oe.length; be++) {
                let le = oe[be];
                (ru(le, G, I, k), z.add(le));
              }
            else (ru(oe, G, I, k), z.add(oe));
        }),
        (S = b.pop()),
        F !== null && F.renderEnd(),
        z
      );
    }),
      (this.compileAsync = function (y, I, G = null) {
        let z = this.compile(y, I, G);
        return new Promise((k) => {
          function oe() {
            if (
              (z.forEach(function (be) {
                let ge = Ne.get(be).currentProgram;
                (ge === void 0 || ge.isReady()) && z.delete(be);
              }),
              z.size === 0)
            ) {
              k(y);
              return;
            }
            setTimeout(oe, 10);
          }
          ut.get("KHR_parallel_shader_compile") !== null ? oe() : setTimeout(oe, 10);
        });
      }));
    let pc = null;
    function $f(y) {
      pc && pc(y);
    }
    function au() {
      Gi.stop();
    }
    function ou() {
      Gi.start();
    }
    let Gi = new hf();
    (Gi.setAnimationLoop($f),
      typeof self < "u" && Gi.setContext(self),
      (this.setAnimationLoop = function (y) {
        ((pc = y), te.setAnimationLoop(y), y === null ? Gi.stop() : Gi.start());
      }),
      te.addEventListener("sessionstart", au),
      te.addEventListener("sessionend", ou),
      (this.render = function (y, I) {
        if (I !== void 0 && I.isCamera !== !0) {
          Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (L === !0) return;
        F !== null && F.renderStart(y, I);
        let G = te.enabled === !0 && te.isPresenting === !0,
          z = N !== null && (K === null || G) && N.begin(R, K);
        if (
          (y.matrixWorldAutoUpdate === !0 && y.updateMatrixWorld(),
          I.parent === null && I.matrixWorldAutoUpdate === !0 && I.updateMatrixWorld(),
          te.enabled === !0 &&
            te.isPresenting === !0 &&
            (N === null || N.isCompositing() === !1) &&
            (te.cameraAutoUpdate === !0 && te.updateCamera(I), (I = te.getCamera())),
          y.isScene === !0 && y.onBeforeRender(R, y, I, K),
          (S = q.get(y, b.length)),
          S.init(I),
          (S.state.textureUnits = Be.getTextureUnits()),
          b.push(S),
          ht.multiplyMatrices(I.projectionMatrix, I.matrixWorldInverse),
          I.isArrayCamera ? Ut.setFromArrayCamera(I) : Ye.setFromProjectionMatrix(ht, xn, I.reversedDepth),
          (fn = this.localClippingEnabled),
          (xt = Y.init(this.clippingPlanes, fn)),
          (A = ae.get(y, _.length)),
          A.init(),
          _.push(A),
          this.info.render.frame++,
          te.enabled === !0 && te.isPresenting === !0)
        ) {
          let be = R.xr.getDepthSensingMesh();
          be !== null && mc(be, I, -1 / 0, R.sortObjects);
        }
        (mc(y, I, 0, R.sortObjects),
          A.finish(),
          F !== null && F.updateLights(S.state.lightsArray),
          R.sortObjects === !0 && A.sort(ze, St),
          (pn = te.enabled === !1 || te.isPresenting === !1 || te.hasDepthSensing() === !1),
          pn && Me.addToRenderList(A, y),
          this.info.autoReset === !0 && this.info.reset(),
          xt === !0 && Y.beginShadows());
        let k = S.state.shadowsArray;
        if ((se.render(k, y, I), xt === !0 && Y.endShadows(), (z && N.hasRenderPass()) === !1)) {
          let be = A.opaque,
            le = A.transmissive;
          if ((S.setupLights(), I.isArrayCamera)) {
            let ge = I.cameras;
            if (le.length > 0)
              for (let Re = 0, Fe = ge.length; Re < Fe; Re++) {
                let Ze = ge[Re];
                cu(be, le, y, Ze);
              }
            pn && Me.render(y);
            for (let Re = 0, Fe = ge.length; Re < Fe; Re++) {
              let Ze = ge[Re];
              lu(A, y, Ze, Ze.viewport);
            }
          } else (le.length > 0 && cu(be, le, y, I), pn && Me.render(y), lu(A, y, I));
        }
        (K !== null && H === 0 && (Be.updateMultisampleRenderTarget(K), Be.updateRenderTargetMipmap(K)),
          z && N.end(R),
          y.isScene === !0 && y.onAfterRender(R, y, I),
          he.resetDefaultState(),
          (W = -1),
          (Q = null),
          b.pop(),
          b.length > 0
            ? ((S = b[b.length - 1]),
              Be.setTextureUnits(S.state.textureUnits),
              xt === !0 && Y.setGlobalState(R.clippingPlanes, S.state.camera))
            : (S = null),
          _.pop(),
          _.length > 0 ? (A = _[_.length - 1]) : (A = null),
          F !== null && F.renderEnd());
      }));
    function mc(y, I, G, z) {
      if (y.visible === !1) return;
      if (y.layers.test(I.layers)) {
        if (y.isGroup) G = y.renderOrder;
        else if (y.isLOD) y.autoUpdate === !0 && y.update(I);
        else if (y.isLight) (S.pushLight(y), y.castShadow && S.pushShadow(y));
        else if (y.isSprite) {
          let be = I.isArrayCamera ? Ut : Ye;
          if (!y.frustumCulled || y.intersectsFrustum(be)) {
            z && Ft.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ht);
            let le = j.update(y),
              ge = y.material;
            ge.visible && A.push(y, le, ge, G, Ft.z, null, I);
          }
        } else if (y.isMesh || y.isLine || y.isPoints) {
          let be = I.isArrayCamera ? Ut : Ye;
          if (!y.frustumCulled || y.intersectsFrustum(be)) {
            let le = j.update(y),
              ge = y.material;
            if (
              (z &&
                (y.boundingSphere !== void 0
                  ? (y.boundingSphere === null && y.computeBoundingSphere(), Ft.copy(y.boundingSphere.center))
                  : (le.boundingSphere === null && le.computeBoundingSphere(),
                    Ft.copy(le.boundingSphere.center)),
                Ft.applyMatrix4(y.matrixWorld).applyMatrix4(ht)),
              Array.isArray(ge))
            ) {
              let Re = le.groups;
              for (let Fe = 0, Ze = Re.length; Fe < Ze; Fe++) {
                let Ee = Re[Fe],
                  We = ge[Ee.materialIndex];
                We && We.visible && A.push(y, le, We, G, Ft.z, Ee, I);
              }
            } else ge.visible && A.push(y, le, ge, G, Ft.z, null, I);
          }
        }
      }
      let oe = y.children;
      for (let be = 0, le = oe.length; be < le; be++) mc(oe[be], I, G, z);
    }
    function lu(y, I, G, z) {
      let { opaque: k, transmissive: oe, transparent: be } = y;
      (S.setupLightsView(G),
        xt === !0 && Y.setGlobalState(R.clippingPlanes, G),
        z && re.viewport(xe.copy(z)),
        k.length > 0 && La(k, I, G),
        oe.length > 0 && La(oe, I, G),
        be.length > 0 && La(be, I, G),
        re.buffers.depth.setTest(!0),
        re.buffers.depth.setMask(!0),
        re.buffers.color.setMask(!0),
        re.setPolygonOffset(!1));
    }
    function cu(y, I, G, z) {
      if ((G.isScene === !0 ? G.overrideMaterial : null) !== null) return;
      if (S.state.transmissionRenderTarget[z.id] === void 0) {
        let Ee = ut.has("EXT_color_buffer_half_float") || ut.has("EXT_color_buffer_float");
        S.state.transmissionRenderTarget[z.id] = new Mt(1, 1, {
          generateMipmaps: !0,
          type: Ee ? Rt : tn,
          minFilter: ns,
          samples: Math.max(4, dt.samples),
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: Xe.workingColorSpace,
        });
      }
      let oe = S.state.transmissionRenderTarget[z.id],
        be = z.viewport || xe;
      oe.setSize(be.z * R.transmissionResolutionScale, be.w * R.transmissionResolutionScale);
      let le = R.getRenderTarget(),
        ge = R.getActiveCubeFace(),
        Re = R.getActiveMipmapLevel();
      (R.setRenderTarget(oe),
        R.getClearColor(Z),
        (pe = R.getClearAlpha()),
        pe < 1 && R.setClearColor(16777215, 0.5),
        R.clear(),
        pn && Me.render(G));
      let Fe = R.toneMapping;
      R.toneMapping = Yn;
      let Ze = z.viewport;
      if (
        (z.viewport !== void 0 && (z.viewport = void 0),
        S.setupLightsView(z),
        xt === !0 && Y.setGlobalState(R.clippingPlanes, z),
        La(y, G, z),
        Be.updateMultisampleRenderTarget(oe),
        Be.updateRenderTargetMipmap(oe),
        ut.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let Ee = !1;
        for (let We = 0, vt = I.length; We < vt; We++) {
          let st = I[We],
            { object: it, geometry: kt, material: Te, group: $t } = st;
          if (Te.side === qt && it.layers.test(z.layers)) {
            let je = Te.side;
            ((Te.side = Et),
              (Te.needsUpdate = !0),
              hu(it, G, z, kt, Te, $t),
              (Te.side = je),
              (Te.needsUpdate = !0),
              (Ee = !0));
          }
        }
        Ee === !0 && (Be.updateMultisampleRenderTarget(oe), Be.updateRenderTargetMipmap(oe));
      }
      (R.setRenderTarget(le, ge, Re),
        R.setClearColor(Z, pe),
        Ze !== void 0 && (z.viewport = Ze),
        (R.toneMapping = Fe));
    }
    function La(y, I, G) {
      let z = I.isScene === !0 ? I.overrideMaterial : null;
      for (let k = 0, oe = y.length; k < oe; k++) {
        let be = y[k],
          { object: le, geometry: ge, group: Re } = be,
          Fe = be.material;
        (Fe.allowOverride === !0 && z !== null && (Fe = z),
          le.layers.test(G.layers) && hu(le, I, G, ge, Fe, Re));
      }
    }
    function hu(y, I, G, z, k, oe) {
      (F !== null && k.isNodeMaterial && F.setObject(y, k),
        y.onBeforeRender(R, I, G, z, k, oe),
        y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, y.matrixWorld),
        y.normalMatrix.getNormalMatrix(y.modelViewMatrix),
        k.onBeforeRender(R, I, G, z, y, oe),
        k.transparent === !0 && k.side === qt && k.forceSinglePass === !1
          ? ((k.side = Et),
            (k.needsUpdate = !0),
            R.renderBufferDirect(G, I, z, k, y, oe),
            (k.side = Li),
            (k.needsUpdate = !0),
            R.renderBufferDirect(G, I, z, k, y, oe),
            (k.side = qt))
          : R.renderBufferDirect(G, I, z, k, y, oe),
        y.onAfterRender(R, I, G, z, k, oe));
    }
    function uu(y) {
      let I = 0;
      for (let G of y) G.texture !== null && I++;
      return I;
    }
    function mr(y, I, G) {
      I.isScene !== !0 && (I = rn);
      let z = Ne.get(y),
        k = S.state.lights,
        oe = S.state.shadowsArray,
        be = k.state.version,
        le = $.getParameters(y, k.state, oe, I, G, S.state.lightProbeGridArray),
        ge = $.getProgramCacheKey(le),
        Re = z.programs;
      ((z.environment =
        y.isMeshStandardMaterial || y.isMeshLambertMaterial || y.isMeshPhongMaterial ? I.environment : null),
        (z.fog = I.fog));
      let Fe =
        y.isMeshStandardMaterial ||
        (y.isMeshLambertMaterial && !y.envMap) ||
        (y.isMeshPhongMaterial && !y.envMap);
      ((z.envMap = E.get(y.envMap || z.environment, Fe)),
        (z.envMapRotation =
          z.environment !== null && y.envMap === null ? I.environmentRotation : y.envMapRotation),
        Re === void 0 &&
          (y.addEventListener("dispose", Ge),
          (Re = new Map()),
          (z.programs = Re),
          (z.programVariants = new Map())));
      let Ze = Re.get(ge);
      if (Ze !== void 0) {
        if (z.currentProgram === Ze && z.lightsStateVersion === be) return (fu(y, le), Ze);
      } else
        ((le.uniforms = $.getUniforms(y)),
          F !== null && y.isNodeMaterial && F.build(y, G, le),
          y.onBeforeCompile(le, R),
          (Ze = $.acquireProgram(le, ge)),
          Re.set(ge, Ze),
          (z.uniforms = le.uniforms));
      let Ee = z.uniforms;
      return (
        ((!y.isShaderMaterial && !y.isRawShaderMaterial) || y.clipping === !0) &&
          (Ee.clippingPlanes = Y.uniform),
        fu(y, le),
        (z.needsLights = ep(y)),
        (z.lightsStateVersion = be),
        z.needsLights &&
          ((Ee.ambientLightColor.value = k.state.ambient),
          (Ee.sunLights.value = k.state.sun),
          (Ee.sunLightShadows.value = k.state.sunShadow),
          (Ee.directionalLights.value = k.state.directional),
          (Ee.directionalLightShadows.value = k.state.directionalShadow),
          (Ee.spotLights.value = k.state.spot),
          (Ee.spotLightShadows.value = k.state.spotShadow),
          (Ee.rectAreaLights.value = k.state.rectArea),
          (Ee.ltc_1.value = k.state.rectAreaLTC1),
          (Ee.ltc_2.value = k.state.rectAreaLTC2),
          (Ee.pointLights.value = k.state.point),
          (Ee.pointLightShadows.value = k.state.pointShadow),
          (Ee.hemisphereLights.value = k.state.hemi),
          (Ee.sunShadowMatrix.value = k.state.sunShadowMatrix),
          (Ee.sunShadowCascade.value = k.state.sunShadowCascade),
          (Ee.directionalShadowMatrix.value = k.state.directionalShadowMatrix),
          (Ee.spotLightMatrix.value = k.state.spotLightMatrix),
          (Ee.spotLightMap.value = k.state.spotLightMap),
          (Ee.pointShadowMatrix.value = k.state.pointShadowMatrix)),
        (z.numLightProbeGrids = uu(S.state.lightProbeGridArray)),
        (z.currentProgram = Ze),
        (z.uniformsList = null),
        Ze
      );
    }
    function Kf(y, I, G, z, k) {
      let oe = Ne.get(y),
        be = oe.currentProgram.id + "," + z + "," + k,
        le = oe.programVariants.get(be);
      return (
        le === void 0
          ? ((le = mr(y, I, G)), oe.programVariants.set(be, le))
          : ((oe.currentProgram = le),
            (oe.uniformsList = null),
            (oe.outputColorSpace = z),
            (oe.toneMapping = k)),
        le
      );
    }
    function du(y) {
      if (y.uniformsList === null) {
        let I = y.currentProgram.getUniforms();
        y.uniformsList = Ks.seqWithValue(I.seq, y.uniforms);
      }
      return y.uniformsList;
    }
    function fu(y, I) {
      let G = Ne.get(y);
      ((G.outputColorSpace = I.outputColorSpace),
        (G.batching = I.batching),
        (G.batchingColor = I.batchingColor),
        (G.instancing = I.instancing),
        (G.instancingColor = I.instancingColor),
        (G.instancingMorph = I.instancingMorph),
        (G.skinning = I.skinning),
        (G.morphTargets = I.morphTargets),
        (G.morphNormals = I.morphNormals),
        (G.morphColors = I.morphColors),
        (G.morphTargetsCount = I.morphTargetsCount),
        (G.numClippingPlanes = I.numClippingPlanes),
        (G.numIntersection = I.numClipIntersection),
        (G.vertexAlphas = I.vertexAlphas),
        (G.vertexTangents = I.vertexTangents),
        (G.toneMapping = I.toneMapping));
    }
    function Qf(y, I, G, z, k) {
      (I.isScene !== !0 && (I = rn), Be.resetTextureUnits());
      let oe = I.fog,
        be =
          z.isMeshStandardMaterial || z.isMeshLambertMaterial || z.isMeshPhongMaterial ? I.environment : null,
        le =
          K === null
            ? R.outputColorSpace
            : K.isXRRenderTarget === !0
              ? K.texture.colorSpace
              : Xe.workingColorSpace,
        ge =
          z.isMeshStandardMaterial ||
          (z.isMeshLambertMaterial && !z.envMap) ||
          (z.isMeshPhongMaterial && !z.envMap),
        Re = E.get(z.envMap || be, ge),
        Fe = z.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4,
        Ze = !!G.attributes.tangent && (!!z.normalMap || z.anisotropy > 0),
        Ee = !!G.morphAttributes.position,
        We = !!G.morphAttributes.normal,
        vt = !!G.morphAttributes.color,
        st = Yn;
      z.toneMapped && (K === null || K.isXRRenderTarget === !0) && (st = R.toneMapping);
      let it = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color,
        kt = it !== void 0 ? it.length : 0,
        Te = Ne.get(z),
        $t = S.state.lights;
      if (xt === !0 && (fn === !0 || y !== Q)) {
        let ot = y === Q && z.id === W;
        Y.setState(z, y, ot);
      }
      let je = !1,
        Hi = !1;
      z.version === Te.__version
        ? (Te.needsLights && Te.lightsStateVersion !== $t.state.version) ||
          (k.isBatchedMesh && Te.batching === !1) ||
          (!k.isBatchedMesh && Te.batching === !0) ||
          (k.isBatchedMesh && Te.batchingColor === !0 && k._colorsTexture === null) ||
          (k.isBatchedMesh && Te.batchingColor === !1 && k._colorsTexture !== null) ||
          (k.isInstancedMesh && Te.instancing === !1) ||
          (!k.isInstancedMesh && Te.instancing === !0) ||
          (k.isSkinnedMesh && Te.skinning === !1) ||
          (!k.isSkinnedMesh && Te.skinning === !0) ||
          (k.isInstancedMesh && Te.instancingColor === !0 && k.instanceColor === null) ||
          (k.isInstancedMesh && Te.instancingColor === !1 && k.instanceColor !== null) ||
          (k.isInstancedMesh && Te.instancingMorph === !0 && k.morphTexture === null) ||
          (k.isInstancedMesh && Te.instancingMorph === !1 && k.morphTexture !== null) ||
          Te.envMap !== Re ||
          (z.fog === !0 && Te.fog !== oe) ||
          (Te.numClippingPlanes !== void 0 &&
            (Te.numClippingPlanes !== Y.numPlanes || Te.numIntersection !== Y.numIntersection)) ||
          Te.vertexAlphas !== Fe ||
          Te.vertexTangents !== Ze ||
          Te.morphTargets !== Ee ||
          Te.morphNormals !== We ||
          Te.morphColors !== vt ||
          Te.morphTargetsCount !== kt ||
          Te.numLightProbeGrids !== uu(S.state.lightProbeGridArray)
          ? (je = !0)
          : (Te.outputColorSpace !== le || Te.toneMapping !== st) && (Hi = !0)
        : ((je = !0), (Te.__version = z.version));
      let Gt = Te.currentProgram;
      (je === !0 || Hi === !0) &&
        ((Gt = Hi === !0 ? Kf(z, I, k, le, st) : mr(z, I, k)),
        F && z.isNodeMaterial && F.onUpdateProgram(z, Gt, Te));
      let Da = !1,
        _i = !1,
        Vi = !1,
        Ke = Gt.getUniforms(),
        Dt = Te.uniforms;
      if (
        (re.useProgram(Gt.program) && ((Da = !0), (_i = !0), (Vi = !0)),
        z.id !== W && ((W = z.id), (_i = !0)),
        Da || Q !== y)
      ) {
        (re.buffers.depth.getReversed() &&
          y.reversedDepth !== !0 &&
          ((y._reversedDepth = !0), y.updateProjectionMatrix()),
          Ke.setValue(U, "projectionMatrix", y.projectionMatrix),
          Ke.setValue(U, "viewMatrix", y.matrixWorldInverse));
        let At = Ke.map.cameraPosition;
        (At !== void 0 && At.setValue(U, Tn.setFromMatrixPosition(y.matrixWorld)),
          dt.logarithmicDepthBuffer && Ke.setValue(U, "logDepthBufFC", 2 / (Math.log(y.far + 1) / Math.LN2)),
          (z.isMeshPhongMaterial ||
            z.isMeshToonMaterial ||
            z.isMeshLambertMaterial ||
            z.isMeshBasicMaterial ||
            z.isMeshStandardMaterial ||
            z.isShaderMaterial) &&
            Ke.setValue(U, "isOrthographic", y.isOrthographicCamera === !0),
          Q !== y && ((Q = y), (_i = !0), (Vi = !0)));
      }
      if (
        (Te.needsLights &&
          ($t.state.sunShadowMap.length > 0 && Ke.setValue(U, "sunShadowMap", $t.state.sunShadowMap, Be),
          $t.state.directionalShadowMap.length > 0 &&
            Ke.setValue(U, "directionalShadowMap", $t.state.directionalShadowMap, Be),
          $t.state.spotShadowMap.length > 0 && Ke.setValue(U, "spotShadowMap", $t.state.spotShadowMap, Be),
          $t.state.pointShadowMap.length > 0 &&
            Ke.setValue(U, "pointShadowMap", $t.state.pointShadowMap, Be)),
        k.isSkinnedMesh)
      ) {
        (Ke.setOptional(U, k, "bindMatrix"), Ke.setOptional(U, k, "bindMatrixInverse"));
        let ot = k.skeleton;
        ot &&
          (ot.boneTexture === null && ot.computeBoneTexture(),
          Ke.setValue(U, "boneTexture", ot.boneTexture, Be));
      }
      k.isBatchedMesh &&
        (Ke.setOptional(U, k, "batchingTexture"),
        Ke.setValue(U, "batchingTexture", k._matricesTexture, Be),
        Ke.setOptional(U, k, "batchingIdTexture"),
        Ke.setValue(U, "batchingIdTexture", k._indirectTexture, Be),
        Ke.setOptional(U, k, "batchingColorTexture"),
        k._colorsTexture !== null && Ke.setValue(U, "batchingColorTexture", k._colorsTexture, Be));
      let wn = G.morphAttributes;
      if (
        ((wn.position !== void 0 || wn.normal !== void 0 || wn.color !== void 0) && C.update(k, G, Gt),
        (_i || Te.receiveShadow !== k.receiveShadow) &&
          ((Te.receiveShadow = k.receiveShadow), Ke.setValue(U, "receiveShadow", k.receiveShadow)),
        (z.isMeshStandardMaterial || z.isMeshLambertMaterial || z.isMeshPhongMaterial) &&
          z.envMap === null &&
          I.environment !== null &&
          (Dt.envMapIntensity.value = I.environmentIntensity),
        Dt.dfgLUT !== void 0 && (Dt.dfgLUT.value = Jx()),
        _i)
      ) {
        if (
          (Ke.setValue(U, "toneMappingExposure", R.toneMappingExposure),
          Te.needsLights && jf(Dt, Vi),
          oe && z.fog === !0 && ie.refreshFogUniforms(Dt, oe),
          ie.refreshMaterialUniforms(Dt, z, me, Ie, S.state.transmissionRenderTarget[y.id]),
          Te.needsLights && Te.numLightProbeGrids > 0)
        ) {
          let ot = T,
            At = 0;
          for (let Bn of S.state.lightProbeGridArray)
            Bn.texture !== null &&
              ((ot.textures[At] = Bn.texture),
              (ot.min[At] = Bn.boundingBox.min),
              (ot.max[At] = Bn.boundingBox.max),
              (ot.resolution[At] = Bn.resolution),
              (ot.intensity[At] = Bn.intensity),
              At++);
          for (let Bn in ot) ot[Bn].length = At;
          ((Dt.probesSH.value = ot.textures),
            (Dt.probesMin.value = ot.min),
            (Dt.probesMax.value = ot.max),
            (Dt.probesResolution.value = ot.resolution),
            (Dt.probesIntensity.value = ot.intensity));
        }
        Ks.upload(U, du(Te), Dt, Be);
      }
      if (
        (z.isShaderMaterial &&
          z.uniformsNeedUpdate === !0 &&
          (Ks.upload(U, du(Te), Dt, Be), (z.uniformsNeedUpdate = !1)),
        z.isSpriteMaterial && Ke.setValue(U, "center", k.center),
        Ke.setValue(U, "modelViewMatrix", k.modelViewMatrix),
        Ke.setValue(U, "normalMatrix", k.normalMatrix),
        Ke.setValue(U, "modelMatrix", k.matrixWorld),
        z.uniformsGroups !== void 0)
      ) {
        let ot = z.uniformsGroups;
        for (let At = 0, Bn = ot.length; At < Bn; At++) {
          let mu = ot[At];
          (ue.update(mu, Gt), ue.bind(mu, Gt));
        }
      }
      return Gt;
    }
    function jf(y, I) {
      ((y.ambientLightColor.needsUpdate = I),
        (y.sunLights.needsUpdate = I),
        (y.sunLightShadows.needsUpdate = I),
        (y.directionalLights.needsUpdate = I),
        (y.directionalLightShadows.needsUpdate = I),
        (y.pointLights.needsUpdate = I),
        (y.pointLightShadows.needsUpdate = I),
        (y.spotLights.needsUpdate = I),
        (y.spotLightShadows.needsUpdate = I),
        (y.rectAreaLights.needsUpdate = I),
        (y.hemisphereLights.needsUpdate = I));
    }
    function ep(y) {
      return (
        y.isMeshLambertMaterial ||
        y.isMeshToonMaterial ||
        y.isMeshPhongMaterial ||
        y.isMeshStandardMaterial ||
        y.isShadowMaterial ||
        (y.isShaderMaterial && y.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return J;
    }),
      (this.getActiveMipmapLevel = function () {
        return H;
      }),
      (this.getRenderTarget = function () {
        return K;
      }),
      (this.setRenderTargetTextures = function (y, I, G) {
        let z = Ne.get(y);
        ((z.__autoAllocateDepthBuffer = y.resolveDepthBuffer === !1),
          z.__autoAllocateDepthBuffer === !1 && (z.__useRenderToTexture = !1),
          (Ne.get(y.texture).__webglTexture = I),
          (Ne.get(y.depthTexture).__webglTexture = z.__autoAllocateDepthBuffer ? void 0 : G),
          (z.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (y, I) {
        let G = Ne.get(y);
        ((G.__webglFramebuffer = I), (G.__useDefaultFramebuffer = I === void 0));
      }),
      (this.setRenderTarget = function (y, I = 0, G = 0) {
        ((K = y), (J = I), (H = G));
        let z = null,
          k = !1,
          oe = !1;
        if (y) {
          let le = Ne.get(y);
          if (le.__useDefaultFramebuffer !== void 0) {
            (re.bindFramebuffer(U.FRAMEBUFFER, le.__webglFramebuffer),
              xe.copy(y.viewport),
              ye.copy(y.scissor),
              (qe = y.scissorTest),
              re.viewport(xe),
              re.scissor(ye),
              re.setScissorTest(qe),
              (W = -1));
            return;
          } else if (le.__webglFramebuffer === void 0) Be.setupRenderTarget(y);
          else if (le.__hasExternalTextures)
            Be.rebindTextures(y, Ne.get(y.texture).__webglTexture, Ne.get(y.depthTexture).__webglTexture);
          else if (y.depthBuffer) {
            let Fe = y.depthTexture;
            if (le.__boundDepthTexture !== Fe) {
              if (Fe !== null && Ne.has(Fe) && (y.width !== Fe.image.width || y.height !== Fe.image.height))
                throw new Error(
                  "THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.",
                );
              Be.setupDepthRenderbuffer(y);
            }
          }
          let ge = y.texture;
          (ge.isData3DTexture || ge.isDataArrayTexture || ge.isCompressedArrayTexture) && (oe = !0);
          let Re = Ne.get(y).__webglFramebuffer;
          (y.isWebGLCubeRenderTarget
            ? (Array.isArray(Re[I]) ? (z = Re[I][G]) : (z = Re[I]), (k = !0))
            : y.samples > 0 && Be.useMultisampledRTT(y) === !1
              ? (z = Ne.get(y).__webglMultisampledFramebuffer)
              : Array.isArray(Re)
                ? (z = Re[G])
                : (z = Re),
            xe.copy(y.viewport),
            ye.copy(y.scissor),
            (qe = y.scissorTest));
        } else (xe.copy(De).multiplyScalar(me).round(), ye.copy(tt).multiplyScalar(me).round(), (qe = ct));
        if (
          (G !== 0 && (z = D),
          re.bindFramebuffer(U.FRAMEBUFFER, z) && re.drawBuffers(y, z),
          re.viewport(xe),
          re.scissor(ye),
          re.setScissorTest(qe),
          k)
        ) {
          let le = Ne.get(y.texture);
          U.framebufferTexture2D(
            U.FRAMEBUFFER,
            U.COLOR_ATTACHMENT0,
            U.TEXTURE_CUBE_MAP_POSITIVE_X + I,
            le.__webglTexture,
            G,
          );
        } else if (oe) {
          let le = I;
          for (let ge = 0; ge < y.textures.length; ge++) {
            let Re = Ne.get(y.textures[ge]);
            U.framebufferTextureLayer(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0 + ge, Re.__webglTexture, G, le);
          }
        } else if (y !== null && G !== 0) {
          let le = Ne.get(y.texture);
          U.framebufferTexture2D(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_2D, le.__webglTexture, G);
        }
        W = -1;
      }));
    function pu(y) {
      let I = Ne.get(y);
      return (
        (I.__readFormat !== y.format || I.__readType !== y.type) &&
          ((I.__readFormat = y.format),
          (I.__readType = y.type),
          (I.__formatReadable = dt.textureFormatReadable(y.format)),
          (I.__typeReadable = dt.textureTypeReadable(y.type))),
        I
      );
    }
    ((this.readRenderTargetPixels = function (y, I, G, z, k, oe, be, le = 0) {
      if (!(y && y.isWebGLRenderTarget)) {
        Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let ge = Ne.get(y).__webglFramebuffer;
      if (
        (y.isWebGLCubeRenderTarget && be !== void 0 && (ge = ge[be]), Array.isArray(ge) && (ge = ge[0]), ge)
      ) {
        let Re = re.getBoundFramebuffer(U.READ_FRAMEBUFFER);
        re.bindFramebuffer(U.READ_FRAMEBUFFER, ge);
        try {
          let Fe = y.textures[le],
            Ze = Fe.format,
            Ee = Fe.type;
          y.textures.length > 1 && U.readBuffer(U.COLOR_ATTACHMENT0 + le);
          let We = pu(Fe);
          if (We.__formatReadable === !1) {
            Le(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
            );
            return;
          }
          if (We.__typeReadable === !1) {
            Le(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
            );
            return;
          }
          I >= 0 &&
            I <= y.width - z &&
            G >= 0 &&
            G <= y.height - k &&
            U.readPixels(I, G, z, k, ne.convert(Ze), ne.convert(Ee), oe);
        } finally {
          re.bindFramebuffer(U.READ_FRAMEBUFFER, Re);
        }
      }
    }),
      (this.readRenderTargetPixelsAsync = async function (y, I, G, z, k, oe, be, le = 0) {
        if (!(y && y.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let ge = Ne.get(y).__webglFramebuffer;
        if (
          (y.isWebGLCubeRenderTarget && be !== void 0 && (ge = ge[be]), Array.isArray(ge) && (ge = ge[0]), ge)
        )
          if (I >= 0 && I <= y.width - z && G >= 0 && G <= y.height - k) {
            let Re = re.getBoundFramebuffer(U.READ_FRAMEBUFFER);
            re.bindFramebuffer(U.READ_FRAMEBUFFER, ge);
            let Fe = y.textures[le],
              Ze = Fe.format,
              Ee = Fe.type;
            y.textures.length > 1 && U.readBuffer(U.COLOR_ATTACHMENT0 + le);
            let We = pu(Fe);
            if (We.__formatReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (We.__typeReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            let vt = U.createBuffer();
            (U.bindBuffer(U.PIXEL_PACK_BUFFER, vt),
              U.bufferData(U.PIXEL_PACK_BUFFER, oe.byteLength, U.STREAM_READ),
              U.readPixels(I, G, z, k, ne.convert(Ze), ne.convert(Ee), 0),
              U.bindBuffer(U.PIXEL_PACK_BUFFER, null),
              re.bindFramebuffer(U.READ_FRAMEBUFFER, Re));
            let st = U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              U.flush(),
              await Fd(U, st, 4),
              U.bindBuffer(U.PIXEL_PACK_BUFFER, vt),
              U.getBufferSubData(U.PIXEL_PACK_BUFFER, 0, oe),
              U.bindBuffer(U.PIXEL_PACK_BUFFER, null),
              U.deleteBuffer(vt),
              U.deleteSync(st),
              oe
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
      }),
      (this.copyFramebufferToTexture = function (y, I = null, G = 0) {
        let z = Math.pow(2, -G),
          k = Math.floor(y.image.width * z),
          oe = Math.floor(y.image.height * z),
          be = I !== null ? I.x : 0,
          le = I !== null ? I.y : 0;
        (Be.setTexture2D(y, 0),
          re.activeTexture(U.TEXTURE0),
          U.copyTexSubImage2D(U.TEXTURE_2D, G, 0, 0, be, le, k, oe),
          re.unbindTexture());
      }),
      (this.copyTextureToTexture = function (y, I, G = null, z = null, k = 0, oe = 0) {
        let be,
          le,
          ge,
          Re,
          Fe,
          Ze,
          Ee,
          We,
          vt,
          st = y.isCompressedTexture ? y.mipmaps[oe] : y.image;
        if (G !== null)
          ((be = G.max.x - G.min.x),
            (le = G.max.y - G.min.y),
            (ge = G.isBox3 ? G.max.z - G.min.z : 1),
            (Re = G.min.x),
            (Fe = G.min.y),
            (Ze = G.isBox3 ? G.min.z : 0));
        else {
          let Ke = Math.pow(2, -k);
          ((be = Math.floor(y.width * Ke)),
            (le = Math.floor(y.height * Ke)),
            y.isDataArrayTexture
              ? (ge = st.depth)
              : y.isData3DTexture
                ? (ge = Math.floor(st.depth * Ke))
                : (ge = 1),
            (Re = 0),
            (Fe = 0),
            (Ze = 0));
        }
        z !== null ? ((Ee = z.x), (We = z.y), (vt = z.z)) : ((Ee = 0), (We = 0), (vt = 0));
        let it = ne.convert(I.format),
          kt = ne.convert(I.type),
          Te;
        (I.isData3DTexture
          ? (Be.setTexture3D(I, 0), (Te = U.TEXTURE_3D))
          : I.isDataArrayTexture || I.isCompressedArrayTexture
            ? (Be.setTexture2DArray(I, 0), (Te = U.TEXTURE_2D_ARRAY))
            : (Be.setTexture2D(I, 0), (Te = U.TEXTURE_2D)),
          re.activeTexture(U.TEXTURE0),
          re.pixelStorei(U.UNPACK_FLIP_Y_WEBGL, I.flipY),
          re.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL, I.premultiplyAlpha),
          re.pixelStorei(U.UNPACK_ALIGNMENT, I.unpackAlignment));
        let $t = re.getParameter(U.UNPACK_ROW_LENGTH),
          je = re.getParameter(U.UNPACK_IMAGE_HEIGHT),
          Hi = re.getParameter(U.UNPACK_SKIP_PIXELS),
          Gt = re.getParameter(U.UNPACK_SKIP_ROWS),
          Da = re.getParameter(U.UNPACK_SKIP_IMAGES);
        (re.pixelStorei(U.UNPACK_ROW_LENGTH, st.width),
          re.pixelStorei(U.UNPACK_IMAGE_HEIGHT, st.height),
          re.pixelStorei(U.UNPACK_SKIP_PIXELS, Re),
          re.pixelStorei(U.UNPACK_SKIP_ROWS, Fe),
          re.pixelStorei(U.UNPACK_SKIP_IMAGES, Ze));
        let _i = y.isDataArrayTexture || y.isData3DTexture,
          Vi = I.isDataArrayTexture || I.isData3DTexture;
        if (y.isDepthTexture) {
          let Ke = Ne.get(y),
            Dt = Ne.get(I),
            wn = Ne.get(Ke.__renderTarget),
            ot = Ne.get(Dt.__renderTarget);
          (re.bindFramebuffer(U.READ_FRAMEBUFFER, wn.__webglFramebuffer),
            re.bindFramebuffer(U.DRAW_FRAMEBUFFER, ot.__webglFramebuffer));
          for (let At = 0; At < ge; At++)
            (_i &&
              (U.framebufferTextureLayer(
                U.READ_FRAMEBUFFER,
                U.COLOR_ATTACHMENT0,
                Ne.get(y).__webglTexture,
                k,
                Ze + At,
              ),
              U.framebufferTextureLayer(
                U.DRAW_FRAMEBUFFER,
                U.COLOR_ATTACHMENT0,
                Ne.get(I).__webglTexture,
                oe,
                vt + At,
              )),
              U.blitFramebuffer(
                Re,
                Fe,
                Re + be,
                Fe + le,
                Ee,
                We,
                Ee + be,
                We + le,
                U.DEPTH_BUFFER_BIT,
                U.NEAREST,
              ));
          (re.bindFramebuffer(U.READ_FRAMEBUFFER, null), re.bindFramebuffer(U.DRAW_FRAMEBUFFER, null));
        } else if (k !== 0 || y.isRenderTargetTexture || Ne.has(y)) {
          let Ke = Ne.get(y),
            Dt = Ne.get(I);
          (re.bindFramebuffer(U.READ_FRAMEBUFFER, O), re.bindFramebuffer(U.DRAW_FRAMEBUFFER, V));
          for (let wn = 0; wn < ge; wn++)
            (_i
              ? U.framebufferTextureLayer(
                  U.READ_FRAMEBUFFER,
                  U.COLOR_ATTACHMENT0,
                  Ke.__webglTexture,
                  k,
                  Ze + wn,
                )
              : U.framebufferTexture2D(
                  U.READ_FRAMEBUFFER,
                  U.COLOR_ATTACHMENT0,
                  U.TEXTURE_2D,
                  Ke.__webglTexture,
                  k,
                ),
              Vi
                ? U.framebufferTextureLayer(
                    U.DRAW_FRAMEBUFFER,
                    U.COLOR_ATTACHMENT0,
                    Dt.__webglTexture,
                    oe,
                    vt + wn,
                  )
                : U.framebufferTexture2D(
                    U.DRAW_FRAMEBUFFER,
                    U.COLOR_ATTACHMENT0,
                    U.TEXTURE_2D,
                    Dt.__webglTexture,
                    oe,
                  ),
              k !== 0
                ? U.blitFramebuffer(
                    Re,
                    Fe,
                    Re + be,
                    Fe + le,
                    Ee,
                    We,
                    Ee + be,
                    We + le,
                    U.COLOR_BUFFER_BIT,
                    U.NEAREST,
                  )
                : Vi
                  ? U.copyTexSubImage3D(Te, oe, Ee, We, vt + wn, Re, Fe, be, le)
                  : U.copyTexSubImage2D(Te, oe, Ee, We, Re, Fe, be, le));
          (re.bindFramebuffer(U.READ_FRAMEBUFFER, null), re.bindFramebuffer(U.DRAW_FRAMEBUFFER, null));
        } else
          Vi
            ? y.isDataTexture || y.isData3DTexture
              ? U.texSubImage3D(Te, oe, Ee, We, vt, be, le, ge, it, kt, st.data)
              : I.isCompressedArrayTexture
                ? U.compressedTexSubImage3D(Te, oe, Ee, We, vt, st.width, st.height, ge, it, st.data)
                : U.texSubImage3D(Te, oe, Ee, We, vt, be, le, ge, it, kt, st)
            : y.isDataTexture
              ? U.texSubImage2D(U.TEXTURE_2D, oe, Ee, We, be, le, it, kt, st.data)
              : y.isCompressedTexture
                ? U.compressedTexSubImage2D(U.TEXTURE_2D, oe, Ee, We, st.width, st.height, it, st.data)
                : U.texSubImage2D(U.TEXTURE_2D, oe, Ee, We, be, le, it, kt, st);
        (re.pixelStorei(U.UNPACK_ROW_LENGTH, $t),
          re.pixelStorei(U.UNPACK_IMAGE_HEIGHT, je),
          re.pixelStorei(U.UNPACK_SKIP_PIXELS, Hi),
          re.pixelStorei(U.UNPACK_SKIP_ROWS, Gt),
          re.pixelStorei(U.UNPACK_SKIP_IMAGES, Da),
          oe === 0 && I.generateMipmaps === !0 && I.mipmapsAutoUpdate === !0 && U.generateMipmap(Te),
          re.unbindTexture());
      }),
      (this.initRenderTarget = function (y) {
        Ne.get(y).__webglFramebuffer === void 0 && Be.setupRenderTarget(y);
      }),
      (this.initTexture = function (y) {
        (y.isCubeTexture
          ? Be.setTextureCube(y, 0)
          : y.isData3DTexture
            ? Be.setTexture3D(y, 0)
            : y.isDataArrayTexture || y.isCompressedArrayTexture
              ? Be.setTexture2DArray(y, 0)
              : Be.setTexture2D(y, 0),
          re.unbindTexture());
      }),
      (this.resetState = function () {
        ((J = 0), (H = 0), (K = null), re.reset(), he.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  get coordinateSystem() {
    return xn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    ((t.drawingBufferColorSpace = Xe._getDrawingBufferColorSpace(e)),
      (t.unpackColorSpace = Xe._getUnpackColorSpace()));
  }
};
var tr = {
  name: "CopyShader",
  uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`,
};
var hn = class {
    constructor() {
      ((this.isPass = !0),
        (this.enabled = !0),
        (this.needsSwap = !0),
        (this.clear = !1),
        (this.renderToScreen = !1));
    }
    setSize() {}
    render() {
      console.error("THREE.Pass: .render() must be implemented in derived pass.");
    }
    dispose() {}
  },
  $x = new $i(-1, 1, 1, -1, 0, 1),
  Fh = class extends at {
    constructor() {
      (super(),
        this.setAttribute("position", new Je([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
        this.setAttribute("uv", new Je([0, 2, 0, 0, 2, 0], 2)));
    }
  },
  Kx = new Fh(),
  Fi = class {
    constructor(e) {
      this._mesh = new $e(Kx, e);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(e) {
      e.render(this._mesh, $x);
    }
    get material() {
      return this._mesh.material;
    }
    set material(e) {
      this._mesh.material = e;
    }
  };
var Zl = class extends hn {
  constructor(e, t = "tDiffuse") {
    (super(),
      (this.textureID = t),
      (this.uniforms = null),
      (this.material = null),
      e instanceof nt
        ? ((this.uniforms = e.uniforms), (this.material = e))
        : e &&
          ((this.uniforms = ui.clone(e.uniforms)),
          (this.material = new nt({
            name: e.name !== void 0 ? e.name : "unspecified",
            defines: Object.assign({}, e.defines),
            uniforms: this.uniforms,
            vertexShader: e.vertexShader,
            fragmentShader: e.fragmentShader,
          }))),
      (this._fsQuad = new Fi(this.material)));
  }
  render(e, t, n) {
    (this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture),
      (this._fsQuad.material = this.material),
      this.renderToScreen
        ? (e.setRenderTarget(null), this._fsQuad.render(e))
        : (e.setRenderTarget(t),
          this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
          this._fsQuad.render(e)));
  }
  dispose() {
    (this.material.dispose(), this._fsQuad.dispose());
  }
};
var ma = class extends hn {
    constructor(e, t) {
      (super(),
        (this.scene = e),
        (this.camera = t),
        (this.clear = !0),
        (this.needsSwap = !1),
        (this.inverse = !1));
    }
    render(e, t, n) {
      let s = e.getContext(),
        r = e.state;
      (r.buffers.color.setMask(!1),
        r.buffers.depth.setMask(!1),
        r.buffers.color.setLocked(!0),
        r.buffers.depth.setLocked(!0));
      let a, o;
      (this.inverse ? ((a = 0), (o = 1)) : ((a = 1), (o = 0)),
        r.buffers.stencil.setTest(!0),
        r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE),
        r.buffers.stencil.setFunc(s.ALWAYS, a, 4294967295),
        r.buffers.stencil.setClear(o),
        r.buffers.stencil.setLocked(!0),
        e.setRenderTarget(n),
        this.clear && e.clear(),
        e.render(this.scene, this.camera),
        e.setRenderTarget(t),
        this.clear && e.clear(),
        e.render(this.scene, this.camera),
        r.buffers.color.setLocked(!1),
        r.buffers.depth.setLocked(!1),
        r.buffers.color.setMask(!0),
        r.buffers.depth.setMask(!0),
        r.buffers.stencil.setLocked(!1),
        r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295),
        r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP),
        r.buffers.stencil.setLocked(!0));
    }
  },
  Jl = class extends hn {
    constructor() {
      (super(), (this.needsSwap = !1));
    }
    render(e) {
      (e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1));
    }
  };
var $l = class {
  constructor(e, t) {
    if (((this.renderer = e), (this._pixelRatio = e.getPixelRatio()), t === void 0)) {
      let n = e.getSize(new ce());
      ((this._width = n.width),
        (this._height = n.height),
        (t = new Mt(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: Rt })),
        (t.texture.name = "EffectComposer.rt1"));
    } else ((this._width = t.width), (this._height = t.height));
    ((this.renderTarget1 = t),
      (this.renderTarget2 = t.clone()),
      (this.renderTarget2.texture.name = "EffectComposer.rt2"),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2),
      (this.renderToScreen = !0),
      (this.passes = []),
      (this.copyPass = new Zl(tr)),
      (this.copyPass.material.blending = li),
      (this.timer = new Qi()));
  }
  swapBuffers() {
    let e = this.readBuffer;
    ((this.readBuffer = this.writeBuffer), (this.writeBuffer = e));
  }
  addPass(e) {
    (this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio));
  }
  insertPass(e, t) {
    (this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio));
  }
  removePass(e) {
    let t = this.passes.indexOf(e);
    t !== -1 && this.passes.splice(t, 1);
  }
  isLastEnabledPass(e) {
    for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return !1;
    return !0;
  }
  render(e) {
    (this.timer.update(), e === void 0 && (e = this.timer.getDelta()));
    let t = this.renderer.getRenderTarget(),
      n = !1;
    for (let s = 0, r = this.passes.length; s < r; s++) {
      let a = this.passes[s];
      if (a.enabled !== !1) {
        if (
          ((a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s)),
          a.render(this.renderer, this.writeBuffer, this.readBuffer, e, n),
          a.needsSwap)
        ) {
          if (n) {
            let o = this.renderer.getContext(),
              l = this.renderer.state.buffers.stencil;
            (l.setFunc(o.NOTEQUAL, 1, 4294967295),
              this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e),
              l.setFunc(o.EQUAL, 1, 4294967295));
          }
          this.swapBuffers();
        }
        ma !== void 0 && (a instanceof ma ? (n = !0) : a instanceof Jl && (n = !1));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(e) {
    if (e === void 0) {
      let t = this.renderer.getSize(new ce());
      ((this._pixelRatio = this.renderer.getPixelRatio()),
        (this._width = t.width),
        (this._height = t.height),
        (e = this.renderTarget1.clone()),
        e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio));
    }
    (this.renderTarget1.dispose(),
      this.renderTarget2.dispose(),
      (this.renderTarget1 = e),
      (this.renderTarget2 = e.clone()),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2));
  }
  setSize(e, t) {
    ((this._width = e), (this._height = t));
    let n = this._width * this._pixelRatio,
      s = this._height * this._pixelRatio;
    (this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s));
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
  }
  setPixelRatio(e) {
    ((this._pixelRatio = e), this.setSize(this._width, this._height));
  }
  dispose() {
    (this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose());
  }
};
var Kl = class extends hn {
  constructor(e, t, n = null, s = null, r = null) {
    (super(),
      (this.scene = e),
      (this.camera = t),
      (this.overrideMaterial = n),
      (this.clearColor = s),
      (this.clearAlpha = r),
      (this.clear = !0),
      (this.clearDepth = !1),
      (this.needsSwap = !1),
      (this.isRenderPass = !0),
      (this._oldClearColor = new Ce()));
  }
  render(e, t, n) {
    let s = e.autoClear;
    e.autoClear = !1;
    let r, a;
    (this.overrideMaterial !== null &&
      ((a = this.scene.overrideMaterial), (this.scene.overrideMaterial = this.overrideMaterial)),
      this.clearColor !== null &&
        (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())),
      this.clearAlpha !== null && ((r = e.getClearAlpha()), e.setClearAlpha(this.clearAlpha)),
      this.clearDepth == !0 && e.clearDepth(),
      e.setRenderTarget(this.renderToScreen ? null : n),
      this.clear === !0 && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
      e.render(this.scene, this.camera),
      this.clearColor !== null && e.setClearColor(this._oldClearColor),
      this.clearAlpha !== null && e.setClearAlpha(r),
      this.overrideMaterial !== null && (this.scene.overrideMaterial = a),
      (e.autoClear = s));
  }
};
var Sf = {
  name: "LuminosityHighPassShader",
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new Ce(0) },
    defaultOpacity: { value: 0 },
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`,
};
var nr = class i extends hn {
  constructor(e, t = 1, n, s) {
    (super(),
      (this.strength = t),
      (this.radius = n),
      (this.threshold = s),
      (this.resolution = e !== void 0 ? new ce(e.x, e.y) : new ce(256, 256)),
      (this.clearColor = new Ce(0, 0, 0)),
      (this.needsSwap = !1),
      (this.renderTargetsHorizontal = []),
      (this.renderTargetsVertical = []),
      (this.nMips = 5));
    let r = Math.round(this.resolution.x / 2),
      a = Math.round(this.resolution.y / 2);
    ((this.renderTargetBright = new Mt(r, a, { type: Rt, depthBuffer: !1 })),
      (this.renderTargetBright.texture.name = "UnrealBloomPass.bright"),
      (this.renderTargetBright.texture.generateMipmaps = !1));
    for (let h = 0; h < this.nMips; h++) {
      let d = new Mt(r, a, { type: Rt, depthBuffer: !1 });
      ((d.texture.name = "UnrealBloomPass.h" + h),
        (d.texture.generateMipmaps = !1),
        this.renderTargetsHorizontal.push(d));
      let u = new Mt(r, a, { type: Rt, depthBuffer: !1 });
      ((u.texture.name = "UnrealBloomPass.v" + h),
        (u.texture.generateMipmaps = !1),
        this.renderTargetsVertical.push(u),
        (r = Math.round(r / 2)),
        (a = Math.round(a / 2)));
    }
    let o = Sf;
    ((this.highPassUniforms = ui.clone(o.uniforms)),
      (this.highPassUniforms.luminosityThreshold.value = s),
      (this.highPassUniforms.smoothWidth.value = 0.01),
      (this.materialHighPassFilter = new nt({
        uniforms: this.highPassUniforms,
        vertexShader: o.vertexShader,
        fragmentShader: o.fragmentShader,
      })),
      (this.separableBlurMaterials = []));
    let l = [6, 10, 14, 18, 22];
    ((r = Math.round(this.resolution.x / 2)), (a = Math.round(this.resolution.y / 2)));
    for (let h = 0; h < this.nMips; h++)
      (this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),
        (this.separableBlurMaterials[h].uniforms.invSize.value = new ce(1 / r, 1 / a)),
        (r = Math.round(r / 2)),
        (a = Math.round(a / 2)));
    ((this.compositeMaterial = this._getCompositeMaterial(this.nMips)),
      (this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture),
      (this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture),
      (this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture),
      (this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture),
      (this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture),
      (this.compositeMaterial.uniforms.bloomStrength.value = t),
      (this.compositeMaterial.uniforms.bloomRadius.value = 0.1));
    let c = [1, 0.8, 0.6, 0.4, 0.2];
    ((this.compositeMaterial.uniforms.bloomFactors.value = c),
      (this.bloomTintColors = [
        new P(1, 1, 1),
        new P(1, 1, 1),
        new P(1, 1, 1),
        new P(1, 1, 1),
        new P(1, 1, 1),
      ]),
      (this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors),
      (this.copyUniforms = ui.clone(tr.uniforms)),
      (this.blendMaterial = new nt({
        uniforms: this.copyUniforms,
        vertexShader: tr.vertexShader,
        fragmentShader: tr.fragmentShader,
        premultipliedAlpha: !0,
        blending: Nn,
        depthTest: !1,
        depthWrite: !1,
        transparent: !0,
      })),
      (this._oldClearColor = new Ce()),
      (this._oldClearAlpha = 1),
      (this._basic = new ln()),
      (this._fsQuad = new Fi(null)));
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
    (this.materialHighPassFilter.dispose(),
      this.compositeMaterial.dispose(),
      this.blendMaterial.dispose(),
      this._basic.dispose(),
      this._fsQuad.dispose());
  }
  setSize(e, t) {
    let n = Math.round(e / 2),
      s = Math.round(t / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++)
      (this.renderTargetsHorizontal[r].setSize(n, s),
        this.renderTargetsVertical[r].setSize(n, s),
        (this.separableBlurMaterials[r].uniforms.invSize.value = new ce(1 / n, 1 / s)),
        (n = Math.round(n / 2)),
        (s = Math.round(s / 2)));
  }
  render(e, t, n, s, r) {
    (e.getClearColor(this._oldClearColor), (this._oldClearAlpha = e.getClearAlpha()));
    let a = e.autoClear;
    ((e.autoClear = !1),
      e.setClearColor(this.clearColor, 0),
      r && e.state.buffers.stencil.setTest(!1),
      this.renderToScreen &&
        ((this._fsQuad.material = this._basic),
        (this._basic.map = n.texture),
        e.setRenderTarget(null),
        e.clear(),
        this._fsQuad.render(e)),
      (this.highPassUniforms.tDiffuse.value = n.texture),
      (this.highPassUniforms.luminosityThreshold.value = this.threshold),
      (this._fsQuad.material = this.materialHighPassFilter),
      e.setRenderTarget(this.renderTargetBright),
      e.clear(),
      this._fsQuad.render(e));
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      ((this._fsQuad.material = this.separableBlurMaterials[l]),
        (this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture),
        (this.separableBlurMaterials[l].uniforms.direction.value = i.BlurDirectionX),
        e.setRenderTarget(this.renderTargetsHorizontal[l]),
        e.clear(),
        this._fsQuad.render(e),
        (this.separableBlurMaterials[l].uniforms.colorTexture.value =
          this.renderTargetsHorizontal[l].texture),
        (this.separableBlurMaterials[l].uniforms.direction.value = i.BlurDirectionY),
        e.setRenderTarget(this.renderTargetsVertical[l]),
        e.clear(),
        this._fsQuad.render(e),
        (o = this.renderTargetsVertical[l]));
    ((this._fsQuad.material = this.compositeMaterial),
      (this.compositeMaterial.uniforms.bloomStrength.value = this.strength),
      (this.compositeMaterial.uniforms.bloomRadius.value = this.radius),
      (this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors),
      e.setRenderTarget(this.renderTargetsHorizontal[0]),
      e.clear(),
      this._fsQuad.render(e),
      (this._fsQuad.material = this.blendMaterial),
      (this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture),
      r && e.state.buffers.stencil.setTest(!0),
      this.renderToScreen
        ? (e.setRenderTarget(null), this._fsQuad.render(e))
        : (e.setRenderTarget(n), this._fsQuad.render(e)),
      e.setClearColor(this._oldClearColor, this._oldClearAlpha),
      (e.autoClear = a));
  }
  _getSeparableBlurMaterial(e) {
    let t = [],
      n = e / 3;
    for (let a = 0; a < e; a++) t.push((0.39894 * Math.exp((-0.5 * a * a) / (n * n))) / n);
    let s = [],
      r = [];
    for (let a = 1; a < e; a += 2) {
      let o = t[a],
        l = a + 1 < e ? t[a + 1] : 0,
        c = o + l;
      (s.push((a * o + (a + 1) * l) / c), r.push(c));
    }
    return new nt({
      defines: { KERNEL_PAIRS: s.length },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new ce(0.5, 0.5) },
        direction: { value: new ce(0.5, 0.5) },
        centerWeight: { value: t[0] },
        gaussianOffsets: { value: s },
        gaussianWeights: { value: r },
      },
      vertexShader: `

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`,
    });
  }
  _getCompositeMaterial(e) {
    return new nt({
      defines: { NUM_MIPS: e },
      uniforms: {
        blurTexture1: { value: null },
        blurTexture2: { value: null },
        blurTexture3: { value: null },
        blurTexture4: { value: null },
        blurTexture5: { value: null },
        bloomStrength: { value: 1 },
        bloomFactors: { value: null },
        bloomTintColors: { value: null },
        bloomRadius: { value: 0 },
      },
      vertexShader: `

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`,
    });
  }
};
nr.BlurDirectionX = new ce(1, 0);
nr.BlurDirectionY = new ce(0, 1);
var ga = {
  name: "OutputShader",
  uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } },
  vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`,
};
var Ql = class extends hn {
  constructor() {
    (super(),
      (this.isOutputPass = !0),
      (this.uniforms = ui.clone(ga.uniforms)),
      (this.material = new Xs({
        name: ga.name,
        uniforms: this.uniforms,
        vertexShader: ga.vertexShader,
        fragmentShader: ga.fragmentShader,
      })),
      (this._fsQuad = new Fi(this.material)),
      (this._outputColorSpace = null),
      (this._toneMapping = null));
  }
  render(e, t, n) {
    ((this.uniforms.tDiffuse.value = n.texture),
      (this.uniforms.toneMappingExposure.value = e.toneMappingExposure),
      (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) &&
        ((this._outputColorSpace = e.outputColorSpace),
        (this._toneMapping = e.toneMapping),
        (this.material.defines = {}),
        Xe.getTransfer(this._outputColorSpace) === Qe && (this.material.defines.SRGB_TRANSFER = ""),
        this._toneMapping === Kr
          ? (this.material.defines.LINEAR_TONE_MAPPING = "")
          : this._toneMapping === Qr
            ? (this.material.defines.REINHARD_TONE_MAPPING = "")
            : this._toneMapping === jr
              ? (this.material.defines.CINEON_TONE_MAPPING = "")
              : this._toneMapping === ts
                ? (this.material.defines.ACES_FILMIC_TONE_MAPPING = "")
                : this._toneMapping === ta
                  ? (this.material.defines.AGX_TONE_MAPPING = "")
                  : this._toneMapping === na
                    ? (this.material.defines.NEUTRAL_TONE_MAPPING = "")
                    : this._toneMapping === ea && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
        (this.material.needsUpdate = !0)),
      this.renderToScreen === !0
        ? (e.setRenderTarget(null), this._fsQuad.render(e))
        : (e.setRenderTarget(t),
          this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
          this._fsQuad.render(e)));
  }
  dispose() {
    (this.material.dispose(), this._fsQuad.dispose());
  }
};
