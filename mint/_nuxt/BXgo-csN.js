import { _ as ne } from "./pVwOtGTa.js";
import { _ as oe } from "./DFQCddF_.js";
import { u as D } from "./CX47xdct.js";
import { S as se, D as et } from "./BMiD9bcb.js";
import { a as pe } from "./D-R77RvP.js";
import {
  aG as E,
  aR as X,
  aS as he,
  aT as Be,
  aU as tt,
  aV as it,
  aW as st,
  aX as nt,
  aY as ot,
  aZ as Q,
  a_ as at,
  a$ as rt,
  b0 as lt,
  b1 as ee,
  d as ct,
  af as Fe,
  as as Se,
  ae as dt,
} from "./Bdhj2Ie3.js";
import {
  m as w,
  M as _,
  P as me,
  a as Ue,
  b as ut,
  c as ft,
  p as pt,
} from "./pngDbFe7.js";
import { B as ht } from "./X9RKFTPR.js";
import {
  d as k,
  r as M,
  c as C,
  o as p,
  u as o,
  w as R,
  b as d,
  t as I,
  q as H,
  n as g,
  a as m,
  L as te,
  i as je,
  D as P,
  F as j,
  N as mt,
  a6 as gt,
  H as vt,
  x as De,
  E as V,
  a7 as ge,
  m as bt,
  f as xt,
  J as yt,
  G as _t,
} from "./DrLNO3JT.js";
import { a as wt } from "./Dhgw7BXa.js";
import { E as Tt } from "./DkETCqsW.js";
import { Z as G } from "./C3aasCai.js";
import { u as ze, a as Ct, g as St } from "./C-H0vm4J.js";
import { g as Y } from "./Dq-fOjVi.js";
import { _ as N } from "./DlAUqK2U.js";
import { u as kt } from "./YFXAEeZs.js";
import {
  d as ve,
  O as J,
  e as It,
  f as Pt,
  B as Nt,
  M as Mt,
  a as ke,
  g as We,
} from "./BhQJWbVR.js";
import { P as Z } from "./D9TG9val.js";
import { a as be } from "./D_jQU-Ps.js";
import { B as de } from "./CuvegsAk.js";
import "./DBs8nhi8.js";
import "./BRk1mAZJ.js";
import "./5nVs--oy.js";
import "./OSrRIG_m.js";
import "./CLH6TNtY.js";
function Ve(e, { includeName: t = !1 } = {}) {
  if (e.type !== "function" && e.type !== "event" && e.type !== "error")
    throw new Bt(e.type);
  return `${e.name}(${ae(e.inputs, { includeName: t })})`;
}
function ae(e, { includeName: t = !1 } = {}) {
  return e ? e.map((i) => Et(i, { includeName: t })).join(t ? ", " : ",") : "";
}
function Et(e, { includeName: t }) {
  return e.type.startsWith("tuple")
    ? `(${ae(e.components, { includeName: t })})${e.type.slice(5)}`
    : e.type + (t && e.name ? ` ${e.name}` : "");
}
class He extends E {
  constructor({ data: t, params: i, size: s }) {
    super(
      [`Data size of ${s} bytes is too small for given parameters.`].join(`
`),
      {
        metaMessages: [
          `Params: (${ae(i, { includeName: !0 })})`,
          `Data:   ${t} (${s} bytes)`,
        ],
        name: "AbiDecodingDataSizeTooSmallError",
      }
    ),
      Object.defineProperty(this, "data", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "params", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "size", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      (this.data = t),
      (this.params = i),
      (this.size = s);
  }
}
class At extends E {
  constructor() {
    super('Cannot decode zero data ("0x") with ABI parameters.', {
      name: "AbiDecodingZeroDataError",
    });
  }
}
class $t extends E {
  constructor({ docsPath: t }) {
    super("Cannot extract event signature from empty topics.", {
      docsPath: t,
      name: "AbiEventSignatureEmptyTopicsError",
    });
  }
}
class Ot extends E {
  constructor(t, { docsPath: i }) {
    super(
      [
        `Encoded event signature "${t}" not found on ABI.`,
        "Make sure you are using the correct ABI and that the event exists on it.",
        `You can look up the signature here: https://openchain.xyz/signatures?query=${t}.`,
      ].join(`
`),
      { docsPath: i, name: "AbiEventSignatureNotFoundError" }
    );
  }
}
class Ie extends E {
  constructor({ abiItem: t, data: i, params: s, size: n }) {
    super(
      [`Data size of ${n} bytes is too small for non-indexed event parameters.`]
        .join(`
`),
      {
        metaMessages: [
          `Params: (${ae(s, { includeName: !0 })})`,
          `Data:   ${i} (${n} bytes)`,
        ],
        name: "DecodeLogDataMismatch",
      }
    ),
      Object.defineProperty(this, "abiItem", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "data", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "params", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "size", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      (this.abiItem = t),
      (this.data = i),
      (this.params = s),
      (this.size = n);
  }
}
class Rt extends E {
  constructor({ abiItem: t, param: i }) {
    super(
      [
        `Expected a topic for indexed event parameter${
          i.name ? ` "${i.name}"` : ""
        } on event "${Ve(t, { includeName: !0 })}".`,
      ].join(`
`),
      { name: "DecodeLogTopicsMismatch" }
    ),
      Object.defineProperty(this, "abiItem", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      (this.abiItem = t);
  }
}
class Lt extends E {
  constructor(t, { docsPath: i }) {
    super(
      [
        `Type "${t}" is not a valid decoding type.`,
        "Please provide a valid ABI type.",
      ].join(`
`),
      { docsPath: i, name: "InvalidAbiDecodingType" }
    );
  }
}
class Bt extends E {
  constructor(t) {
    super(
      [
        `"${t}" is not a valid definition type.`,
        'Valid types: "function", "event", "error"',
      ].join(`
`),
      { name: "InvalidDefinitionTypeError" }
    );
  }
}
function xe(e, { dir: t = "left" } = {}) {
  let i = typeof e == "string" ? e.replace("0x", "") : e,
    s = 0;
  for (
    let n = 0;
    n < i.length - 1 &&
    i[t === "left" ? n : i.length - n - 1].toString() === "0";
    n++
  )
    s++;
  return (
    (i = t === "left" ? i.slice(s) : i.slice(0, i.length - s)),
    typeof e == "string"
      ? (i.length === 1 && t === "right" && (i = `${i}0`),
        `0x${i.length % 2 === 1 ? `0${i}` : i}`)
      : i
  );
}
const Ft = new TextEncoder();
function Ge(e, t = {}) {
  return typeof e == "number" || typeof e == "bigint"
    ? jt(e, t)
    : typeof e == "boolean"
    ? Ut(e, t)
    : Be(e)
    ? ye(e, t)
    : qe(e, t);
}
function Ut(e, t = {}) {
  const i = new Uint8Array(1);
  return (
    (i[0] = Number(e)),
    typeof t.size == "number"
      ? (X(i, { size: t.size }), he(i, { size: t.size }))
      : i
  );
}
const F = { zero: 48, nine: 57, A: 65, F: 70, a: 97, f: 102 };
function Pe(e) {
  if (e >= F.zero && e <= F.nine) return e - F.zero;
  if (e >= F.A && e <= F.F) return e - (F.A - 10);
  if (e >= F.a && e <= F.f) return e - (F.a - 10);
}
function ye(e, t = {}) {
  let i = e;
  t.size &&
    (X(i, { size: t.size }), (i = he(i, { dir: "right", size: t.size })));
  let s = i.slice(2);
  s.length % 2 && (s = `0${s}`);
  const n = s.length / 2,
    r = new Uint8Array(n);
  for (let a = 0, l = 0; a < n; a++) {
    const c = Pe(s.charCodeAt(l++)),
      u = Pe(s.charCodeAt(l++));
    if (c === void 0 || u === void 0)
      throw new E(
        `Invalid byte sequence ("${s[l - 2]}${s[l - 1]}" in "${s}").`
      );
    r[a] = c * 16 + u;
  }
  return r;
}
function jt(e, t) {
  const i = tt(e, t);
  return ye(i);
}
function qe(e, t = {}) {
  const i = Ft.encode(e);
  return typeof t.size == "number"
    ? (X(i, { size: t.size }), he(i, { dir: "right", size: t.size }))
    : i;
}
function Ye(e, t) {
  const i = t || "hex",
    s = it(Be(e, { strict: !1 }) ? Ge(e) : e);
  return i === "bytes" ? s : st(s);
}
const Dt = (e) => Ye(Ge(e));
function zt(e) {
  return Dt(e);
}
function Wt(e) {
  let t = !0,
    i = "",
    s = 0,
    n = "",
    r = !1;
  for (let a = 0; a < e.length; a++) {
    const l = e[a];
    if (
      (["(", ")", ","].includes(l) && (t = !0),
      l === "(" && s++,
      l === ")" && s--,
      !!t)
    ) {
      if (s === 0) {
        if (l === " " && ["event", "function", ""].includes(n)) n = "";
        else if (((n += l), l === ")")) {
          r = !0;
          break;
        }
        continue;
      }
      if (l === " ") {
        e[a - 1] !== "," && i !== "," && i !== ",(" && ((i = ""), (t = !1));
        continue;
      }
      (n += l), (i += l);
    }
  }
  if (!r) throw new E("Unable to normalize signature.");
  return n;
}
const Vt = (e) => {
  const t = typeof e == "string" ? e : nt(e);
  return Wt(t);
};
function Ht(e) {
  return zt(Vt(e));
}
const Gt = Ht,
  le = new ot(8192);
function qt(e, t) {
  if (le.has(`${e}.${t}`)) return le.get(`${e}.${t}`);
  const i = e.substring(2).toLowerCase(),
    s = Ye(qe(i), "bytes"),
    n = i.split("");
  for (let a = 0; a < 40; a += 2)
    s[a >> 1] >> 4 >= 8 && n[a] && (n[a] = n[a].toUpperCase()),
      (s[a >> 1] & 15) >= 8 && n[a + 1] && (n[a + 1] = n[a + 1].toUpperCase());
  const r = `0x${n.join("")}`;
  return le.set(`${e}.${t}`, r), r;
}
function Yt(e, t, i, { strict: s } = {}) {
  return e.slice(t, i);
}
function Xe(e) {
  const t = e.match(/^(.*)\[(\d+)?\]$/);
  return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
}
class Ne extends E {
  constructor({ offset: t }) {
    super(`Offset \`${t}\` cannot be negative.`, {
      name: "NegativeOffsetError",
    });
  }
}
class Ke extends E {
  constructor({ length: t, position: i }) {
    super(`Position \`${i}\` is out of bounds (\`0 < position < ${t}\`).`, {
      name: "PositionOutOfBoundsError",
    });
  }
}
class Xt extends E {
  constructor({ count: t, limit: i }) {
    super(
      `Recursive read limit of \`${i}\` exceeded (recursive read count: \`${t}\`).`,
      { name: "RecursiveReadLimitExceededError" }
    );
  }
}
const Kt = {
  bytes: new Uint8Array(),
  dataView: new DataView(new ArrayBuffer(0)),
  position: 0,
  positionReadCount: new Map(),
  recursiveReadCount: 0,
  recursiveReadLimit: Number.POSITIVE_INFINITY,
  assertReadLimit() {
    if (this.recursiveReadCount >= this.recursiveReadLimit)
      throw new Xt({
        count: this.recursiveReadCount + 1,
        limit: this.recursiveReadLimit,
      });
  },
  assertPosition(e) {
    if (e < 0 || e > this.bytes.length - 1)
      throw new Ke({ length: this.bytes.length, position: e });
  },
  decrementPosition(e) {
    if (e < 0) throw new Ne({ offset: e });
    const t = this.position - e;
    this.assertPosition(t), (this.position = t);
  },
  getReadCount(e) {
    return this.positionReadCount.get(e || this.position) || 0;
  },
  incrementPosition(e) {
    if (e < 0) throw new Ne({ offset: e });
    const t = this.position + e;
    this.assertPosition(t), (this.position = t);
  },
  inspectByte(e) {
    const t = e ?? this.position;
    return this.assertPosition(t), this.bytes[t];
  },
  inspectBytes(e, t) {
    const i = t ?? this.position;
    return this.assertPosition(i + e - 1), this.bytes.subarray(i, i + e);
  },
  inspectUint8(e) {
    const t = e ?? this.position;
    return this.assertPosition(t), this.bytes[t];
  },
  inspectUint16(e) {
    const t = e ?? this.position;
    return this.assertPosition(t + 1), this.dataView.getUint16(t);
  },
  inspectUint24(e) {
    const t = e ?? this.position;
    return (
      this.assertPosition(t + 2),
      (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2)
    );
  },
  inspectUint32(e) {
    const t = e ?? this.position;
    return this.assertPosition(t + 3), this.dataView.getUint32(t);
  },
  pushByte(e) {
    this.assertPosition(this.position),
      (this.bytes[this.position] = e),
      this.position++;
  },
  pushBytes(e) {
    this.assertPosition(this.position + e.length - 1),
      this.bytes.set(e, this.position),
      (this.position += e.length);
  },
  pushUint8(e) {
    this.assertPosition(this.position),
      (this.bytes[this.position] = e),
      this.position++;
  },
  pushUint16(e) {
    this.assertPosition(this.position + 1),
      this.dataView.setUint16(this.position, e),
      (this.position += 2);
  },
  pushUint24(e) {
    this.assertPosition(this.position + 2),
      this.dataView.setUint16(this.position, e >> 8),
      this.dataView.setUint8(this.position + 2, e & 255),
      (this.position += 3);
  },
  pushUint32(e) {
    this.assertPosition(this.position + 3),
      this.dataView.setUint32(this.position, e),
      (this.position += 4);
  },
  readByte() {
    this.assertReadLimit(), this._touch();
    const e = this.inspectByte();
    return this.position++, e;
  },
  readBytes(e, t) {
    this.assertReadLimit(), this._touch();
    const i = this.inspectBytes(e);
    return (this.position += t ?? e), i;
  },
  readUint8() {
    this.assertReadLimit(), this._touch();
    const e = this.inspectUint8();
    return (this.position += 1), e;
  },
  readUint16() {
    this.assertReadLimit(), this._touch();
    const e = this.inspectUint16();
    return (this.position += 2), e;
  },
  readUint24() {
    this.assertReadLimit(), this._touch();
    const e = this.inspectUint24();
    return (this.position += 3), e;
  },
  readUint32() {
    this.assertReadLimit(), this._touch();
    const e = this.inspectUint32();
    return (this.position += 4), e;
  },
  get remaining() {
    return this.bytes.length - this.position;
  },
  setPosition(e) {
    const t = this.position;
    return (
      this.assertPosition(e), (this.position = e), () => (this.position = t)
    );
  },
  _touch() {
    if (this.recursiveReadLimit === Number.POSITIVE_INFINITY) return;
    const e = this.getReadCount();
    this.positionReadCount.set(this.position, e + 1),
      e > 0 && this.recursiveReadCount++;
  },
};
function Qt(e, { recursiveReadLimit: t = 8192 } = {}) {
  const i = Object.create(Kt);
  return (
    (i.bytes = e),
    (i.dataView = new DataView(e.buffer, e.byteOffset, e.byteLength)),
    (i.positionReadCount = new Map()),
    (i.recursiveReadLimit = t),
    i
  );
}
function Jt(e, t = {}) {
  typeof t.size < "u" && X(e, { size: t.size });
  const i = Q(e, t);
  return lt(i, t);
}
function Zt(e, t = {}) {
  let i = e;
  if (
    (typeof t.size < "u" && (X(i, { size: t.size }), (i = xe(i))),
    i.length > 1 || i[0] > 1)
  )
    throw new rt(i);
  return !!i[0];
}
function U(e, t = {}) {
  typeof t.size < "u" && X(e, { size: t.size });
  const i = Q(e, t);
  return at(i, t);
}
function ei(e, t = {}) {
  let i = e;
  return (
    typeof t.size < "u" &&
      (X(i, { size: t.size }), (i = xe(i, { dir: "right" }))),
    new TextDecoder().decode(i)
  );
}
function Qe(e, t) {
  const i = typeof t == "string" ? ye(t) : t,
    s = Qt(i);
  if (ee(i) === 0 && e.length > 0) throw new At();
  if (ee(t) && ee(t) < 32)
    throw new He({
      data: typeof t == "string" ? t : Q(t),
      params: e,
      size: ee(t),
    });
  let n = 0;
  const r = [];
  for (let a = 0; a < e.length; ++a) {
    const l = e[a];
    s.setPosition(n);
    const [c, u] = K(s, l, { staticPosition: 0 });
    (n += u), r.push(c);
  }
  return r;
}
function K(e, t, { staticPosition: i }) {
  const s = Xe(t.type);
  if (s) {
    const [n, r] = s;
    return ii(e, { ...t, type: r }, { length: n, staticPosition: i });
  }
  if (t.type === "tuple") return ai(e, t, { staticPosition: i });
  if (t.type === "address") return ti(e);
  if (t.type === "bool") return si(e);
  if (t.type.startsWith("bytes")) return ni(e, t, { staticPosition: i });
  if (t.type.startsWith("uint") || t.type.startsWith("int")) return oi(e, t);
  if (t.type === "string") return ri(e, { staticPosition: i });
  throw new Lt(t.type, { docsPath: "/docs/contract/decodeAbiParameters" });
}
const Me = 32,
  ue = 32;
function ti(e) {
  const t = e.readBytes(32);
  return [qt(Q(Yt(t, -20))), 32];
}
function ii(e, t, { length: i, staticPosition: s }) {
  if (!i) {
    const a = U(e.readBytes(ue)),
      l = s + a,
      c = l + Me;
    e.setPosition(l);
    const u = U(e.readBytes(Me)),
      f = ie(t);
    let h = 0;
    const b = [];
    for (let y = 0; y < u; ++y) {
      e.setPosition(c + (f ? y * 32 : h));
      const [T, v] = K(e, t, { staticPosition: c });
      (h += v), b.push(T);
    }
    return e.setPosition(s + 32), [b, 32];
  }
  if (ie(t)) {
    const a = U(e.readBytes(ue)),
      l = s + a,
      c = [];
    for (let u = 0; u < i; ++u) {
      e.setPosition(l + u * 32);
      const [f] = K(e, t, { staticPosition: l });
      c.push(f);
    }
    return e.setPosition(s + 32), [c, 32];
  }
  let n = 0;
  const r = [];
  for (let a = 0; a < i; ++a) {
    const [l, c] = K(e, t, { staticPosition: s + n });
    (n += c), r.push(l);
  }
  return [r, n];
}
function si(e) {
  return [Zt(e.readBytes(32), { size: 32 }), 32];
}
function ni(e, t, { staticPosition: i }) {
  const [s, n] = t.type.split("bytes");
  if (!n) {
    const a = U(e.readBytes(32));
    e.setPosition(i + a);
    const l = U(e.readBytes(32));
    if (l === 0) return e.setPosition(i + 32), ["0x", 32];
    const c = e.readBytes(l);
    return e.setPosition(i + 32), [Q(c), 32];
  }
  return [Q(e.readBytes(Number.parseInt(n), 32)), 32];
}
function oi(e, t) {
  const i = t.type.startsWith("int"),
    s = Number.parseInt(t.type.split("int")[1] || "256"),
    n = e.readBytes(32);
  return [s > 48 ? Jt(n, { signed: i }) : U(n, { signed: i }), 32];
}
function ai(e, t, { staticPosition: i }) {
  const s = t.components.length === 0 || t.components.some(({ name: a }) => !a),
    n = s ? [] : {};
  let r = 0;
  if (ie(t)) {
    const a = U(e.readBytes(ue)),
      l = i + a;
    for (let c = 0; c < t.components.length; ++c) {
      const u = t.components[c];
      e.setPosition(l + r);
      const [f, h] = K(e, u, { staticPosition: l });
      (r += h), (n[s ? c : u == null ? void 0 : u.name] = f);
    }
    return e.setPosition(i + 32), [n, 32];
  }
  for (let a = 0; a < t.components.length; ++a) {
    const l = t.components[a],
      [c, u] = K(e, l, { staticPosition: i });
    (n[s ? a : l == null ? void 0 : l.name] = c), (r += u);
  }
  return [n, r];
}
function ri(e, { staticPosition: t }) {
  const i = U(e.readBytes(32)),
    s = t + i;
  e.setPosition(s);
  const n = U(e.readBytes(32));
  if (n === 0) return e.setPosition(t + 32), ["", 32];
  const r = e.readBytes(n, 32),
    a = ei(xe(r));
  return e.setPosition(t + 32), [a, 32];
}
function ie(e) {
  var s;
  const { type: t } = e;
  if (t === "string" || t === "bytes" || t.endsWith("[]")) return !0;
  if (t === "tuple") return (s = e.components) == null ? void 0 : s.some(ie);
  const i = Xe(e.type);
  return !!(i && ie({ ...e, type: i[1] }));
}
const Ee = "/docs/contract/decodeEventLog";
function Ae(e) {
  const { abi: t, data: i, strict: s, topics: n } = e,
    r = s ?? !0,
    [a, ...l] = n;
  if (!a) throw new $t({ docsPath: Ee });
  const c =
    t.length === 1
      ? t[0]
      : t.find((v) => v.type === "event" && a === Gt(Ve(v)));
  if (!(c && "name" in c) || c.type !== "event")
    throw new Ot(a, { docsPath: Ee });
  const { name: u, inputs: f } = c,
    h = f == null ? void 0 : f.some((v) => !("name" in v && v.name));
  let b = h ? [] : {};
  const y = f.filter((v) => "indexed" in v && v.indexed);
  for (let v = 0; v < y.length; v++) {
    const x = y[v],
      $ = l[v];
    if (!$) throw new Rt({ abiItem: c, param: x });
    b[h ? v : x.name || v] = li({ param: x, value: $ });
  }
  const T = f.filter((v) => !("indexed" in v && v.indexed));
  if (T.length > 0) {
    if (i && i !== "0x")
      try {
        const v = Qe(T, i);
        if (v)
          if (h) b = [...b, ...v];
          else for (let x = 0; x < T.length; x++) b[T[x].name] = v[x];
      } catch (v) {
        if (r)
          throw v instanceof He || v instanceof Ke
            ? new Ie({ abiItem: c, data: i, params: T, size: ee(i) })
            : v;
      }
    else if (r) throw new Ie({ abiItem: c, data: "0x", params: T, size: 0 });
  }
  return { eventName: u, args: Object.values(b).length > 0 ? b : void 0 };
}
function li({ param: e, value: t }) {
  return e.type === "string" ||
    e.type === "bytes" ||
    e.type === "tuple" ||
    e.type.match(/^(.*)\[(\d+)?\]$/)
    ? t
    : (Qe([e], t) || [])[0];
}
const ci = { class: "flex w-full flex-col gap-4 text-xs" },
  di = k({
    __name: "MintAccordian",
    props: { title: {}, description: {} },
    setup(e) {
      const t = M(!1);
      return (i, s) => (
        p(),
        C(
          o(ht),
          {
            class: "w-full !rounded-4e bg-gray/10",
            "is-show": t.value,
            label: i.title,
            "onUpdate:isShow": s[0] || (s[0] = (n) => (t.value = !t.value)),
          },
          { default: R(() => [d("div", ci, I(i.description), 1)]), _: 1 },
          8,
          ["is-show", "label"]
        )
      );
    },
  }),
  ui = { class: "whitelist-container" },
  fi = {
    class: "relative flex w-full items-center justify-center leading-none",
  },
  pi = {
    key: 0,
    class: "flex w-full flex-col items-center gap-8 leading-none",
  },
  hi = { key: 0, class: "skyblue-text-gradient text-[32px] font-bold" },
  mi = { key: 1, class: "red-text-gradient text-[32px] font-bold" },
  gi = { class: "flex w-full flex-col items-center gap-4 leading-none" },
  vi = { class: "text-xs font-bold text-dark/40" },
  bi = { key: 0, class: "text-sm" },
  xi = { key: 1, class: "text-sm" },
  yi = { key: 1, class: "flex size-full grow items-center justify-center" },
  _i = k({
    __name: "MintWhiteListResult",
    props: { address: {} },
    setup(e) {
      const t = e,
        i = wt(t, "address"),
        { data: s, isLoading: n } = w.checkAddressInGTDWhiteList(i),
        { data: r, isLoading: a } = w.checkAddressInFCFSWhiteList(i),
        { onDialogClose: l } = ze(),
        c = H(() => n.value || a.value),
        u = H(() =>
          s.value && r.value
            ? "Private 1 & 2"
            : s.value
            ? "Private 1"
            : r.value
            ? "Private 2"
            : void 0
        );
      return (f, h) => {
        const b = ne;
        return (
          p(),
          g("div", ui, [
            d("div", fi, [
              h[0] ||
                (h[0] = d(
                  "p",
                  { class: "mobile:test-base text-2xl font-bold" },
                  " Whitelist Checker ",
                  -1
                )),
              m(
                Tt,
                {
                  class: "absolute right-0 font-bold hover:bg-dark/10",
                  "icon-name": "close",
                  "icon-size": "24",
                  onClick: o(l),
                },
                null,
                8,
                ["onClick"]
              ),
            ]),
            c.value
              ? (p(), g("div", yi, [m(se, { width: "64px", height: "64px" })]))
              : (p(),
                g("div", pi, [
                  m(
                    b,
                    {
                      class: te([
                        "check-icon",
                        [o(s) || o(r) ? "success-bg" : "fail-bg"],
                      ]),
                      src: o(Y)(
                        o(s) || o(r) ? "icon-check.png" : "icon-bang.png"
                      ),
                      width: "96",
                      height: "96",
                    },
                    null,
                    8,
                    ["class", "src"]
                  ),
                  o(s) || o(r)
                    ? (p(), g("p", hi, " Congratulations! "))
                    : (p(), g("p", mi, " Join public sale! ")),
                  d("div", gi, [
                    d(
                      "div",
                      {
                        class: te([
                          "address-container",
                          [o(s) || o(r) ? "success-bg" : "fail-bg"],
                        ]),
                      },
                      [
                        d("p", vi, I(u.value ?? "Not on a whitelist"), 1),
                        d(
                          "p",
                          {
                            class: te([
                              "text-sm font-bold",
                              [
                                o(s) || o(r)
                                  ? "skyblue-text-gradient"
                                  : "red-text-gradient",
                              ],
                            ]),
                          },
                          I(t.address),
                          3
                        ),
                      ],
                      2
                    ),
                    o(s) || o(r)
                      ? (p(),
                        g(
                          "p",
                          bi,
                          " Great news! Your wallet is whitelisted, and you’re officially eligible to participate in " +
                            I(u.value) +
                            ". 🎯 Get ready to seize this exclusive opportunity—stay tuned for the next steps! ",
                          1
                        ))
                      : (p(),
                        g(
                          "p",
                          xi,
                          " Unfortunately, your wallet is not whitelisted for Private 1 & 2. But don’t worry—you still have a chance! 🚀 The Public Round is coming soon, so stay tuned and don’t miss out! "
                        )),
                  ]),
                  m(
                    G,
                    {
                      class: "flex w-full !rounded-4e !p-4 !font-bold",
                      "bg-color":
                        o(s) || o(r)
                          ? "skyblue-radius-gradient"
                          : "secondary-gradient",
                      label: "Confirm",
                      "label-align": "center",
                      onClick: o(l),
                    },
                    null,
                    8,
                    ["bg-color", "onClick"]
                  ),
                ])),
          ])
        );
      };
    },
  }),
  wi = N(_i, [["__scopeId", "data-v-09bf1142"]]),
  Ti = { class: "flex w-full flex-col items-center gap-4" },
  Ci = { class: "text-gradient text-base font-bold opacity-80" },
  Si = {
    class:
      "flex w-full max-w-[340px] items-center justify-between gap-2 rounded-[64px] bg-skyblue-radius-gradient px-12 py-6",
  },
  ki = {
    class: "flex w-[30%] flex-col items-center gap-2 font-bold leading-none",
  },
  Ii = { class: "text-[32px] text-white" },
  Pi = {
    class: "flex w-[30%] flex-col items-center gap-2 font-bold leading-none",
  },
  Ni = { class: "text-[32px] text-white" },
  Mi = {
    class: "flex w-[30%] flex-col items-center gap-2 font-bold leading-none",
  },
  Ei = { class: "text-[32px] text-white" },
  Ai = {
    class:
      "border-radius-gradient-16 flex w-full items-center justify-between gap-1 p-4",
    ref: "inputContainer",
  },
  $i = k({
    __name: "MintCountdown",
    props: {
      enterTime: {},
      mintConfig: {},
      isGTDWhiteListed: { type: Boolean },
      isFCFSWhiteListed: { type: Boolean },
    },
    setup(e) {
      const t = e,
        { address: i } = D(),
        { dialog: s } = ze(),
        n = M("Private 1"),
        r = M(""),
        a = H(() => {
          var u, f, h, b, y;
          if (t.mintConfig) {
            if (t.enterTime < t.mintConfig.gtdStartTimeModel.localeTime)
              return (
                (n.value = "Private 1"),
                (u = t.mintConfig.gtdStartTimeModel.localeTime) == null
                  ? void 0
                  : u
                      .diff(t.enterTime, ["hours", "minutes", "seconds"])
                      .toObject()
              );
            if (
              t.enterTime >= t.mintConfig.gtdStartTimeModel.localeTime &&
              t.enterTime < t.mintConfig.fcfsStartTimeModel.localeTime
            )
              return (
                (n.value = "Private 2"),
                (h =
                  (f = t.mintConfig) == null
                    ? void 0
                    : f.fcfsStartTimeModel.localeTime) == null
                  ? void 0
                  : h
                      .diff(t.enterTime, ["hours", "minutes", "seconds"])
                      .toObject()
              );
            if (
              t.enterTime >= t.mintConfig.fcfsStartTimeModel.localeTime &&
              t.enterTime < t.mintConfig.publicStartTimeModel.localeTime
            )
              return (
                (n.value = "Public"),
                (y =
                  (b = t.mintConfig) == null
                    ? void 0
                    : b.publicStartTimeModel.localeTime) == null
                  ? void 0
                  : y
                      .diff(t.enterTime, ["hours", "minutes", "seconds"])
                      .toObject()
              );
          }
        }),
        l = (u) => String(u).padStart(2, "0"),
        c = () => {
          s({ component: wi, componentProps: { address: r.value } });
        };
      return (
        je(
          () => i.value,
          () => {
            i.value && (r.value = i.value);
          },
          { immediate: !0 }
        ),
        (u, f) => {
          var h;
          return (
            p(),
            g("div", Ti, [
              d("p", Ci, I(o(n)) + " will be opened after ", 1),
              d("div", Si, [
                a.value
                  ? (p(),
                    g(
                      j,
                      { key: 0 },
                      [
                        d("div", ki, [
                          d("p", Ii, I(l(a.value.hours)), 1),
                          f[1] ||
                            (f[1] = d(
                              "p",
                              { class: "text-xs text-white/80" },
                              " HOURS ",
                              -1
                            )),
                        ]),
                        f[4] ||
                          (f[4] = d(
                            "p",
                            { class: "text-[32px] text-white/30" },
                            " : ",
                            -1
                          )),
                        d("div", Pi, [
                          d("p", Ni, I(l(a.value.minutes)), 1),
                          f[2] ||
                            (f[2] = d(
                              "p",
                              { class: "text-xs text-white/80" },
                              " MINS ",
                              -1
                            )),
                        ]),
                        f[5] ||
                          (f[5] = d(
                            "p",
                            { class: "text-[32px] text-white/30" },
                            " : ",
                            -1
                          )),
                        d("div", Mi, [
                          d(
                            "p",
                            Ei,
                            I(
                              l(
                                (h = a.value.seconds) == null
                                  ? void 0
                                  : h.toFixed(0)
                              )
                            ),
                            1
                          ),
                          f[3] ||
                            (f[3] = d(
                              "p",
                              { class: "text-xs text-white/80" },
                              " SECS ",
                              -1
                            )),
                        ]),
                      ],
                      64
                    ))
                  : P("", !0),
              ]),
              f[6] ||
                (f[6] = d(
                  "p",
                  { class: "text-gradient pt-[46px] text-[32px] font-bold" },
                  " Check whitelist ",
                  -1
                )),
              f[7] ||
                (f[7] = d(
                  "p",
                  { class: "text-center text-base" },
                  " Enter your wallet address to see if you're on the whitelist. Click 'Check' to verify your status instantly! ",
                  -1
                )),
              d(
                "div",
                Ai,
                [
                  mt(
                    d(
                      "input",
                      {
                        class:
                          "z-10 size-full bg-transparent text-base font-bold focus:outline-none",
                        "onUpdate:modelValue":
                          f[0] ||
                          (f[0] = (b) => (vt(r) ? (r.value = b) : null)),
                        placeholder: "0xe7cb9963a4f5....",
                        type: "text",
                      },
                      null,
                      512
                    ),
                    [[gt, o(r)]]
                  ),
                ],
                512
              ),
              m(G, {
                class: "w-full !p-4 text-base font-bold",
                "bg-color": "skyblue-radius-gradient",
                label: "Check",
                "label-align": "center",
                onClick: c,
              }),
            ])
          );
        }
      );
    },
  }),
  Oi = N($i, [["__scopeId", "data-v-b89fc1fc"]]),
  Ri = { key: 0, class: "text-ellipsis whitespace-nowrap" },
  Li = k({
    __name: "MintActiveBadge",
    props: {
      width: { default: 128 },
      height: { default: 48 },
      active: { type: Boolean, default: !1 },
      label: { default: "" },
    },
    setup(e) {
      const t = e;
      return (i, s) => (
        p(),
        g(
          "div",
          {
            class: te([
              "flex w-[128px] items-center justify-center text-base font-bold mobile:max-h-[44px] mobile:w-full mobile:text-xs",
              [
                t.active
                  ? "active-badge rounded-full bg-skyblue-radius-gradient text-white"
                  : "border-radius-gradient-32 text-gradient",
              ],
            ]),
            style: De({ height: `${t.height}px` }),
          },
          [i.label ? (p(), g("span", Ri, I(i.label), 1)) : P("", !0)],
          6
        )
      );
    },
  }),
  ce = N(Li, [["__scopeId", "data-v-d9207955"]]),
  Bi = { class: "flex w-full items-center justify-between gap-2" },
  Fi = k({
    __name: "MintPhaseBadges",
    props: { phase: {} },
    setup(e) {
      const t = e,
        { isMobile: i } = kt();
      return (s, n) => {
        const r = ne;
        return (
          p(),
          g("div", Bi, [
            m(
              ce,
              {
                active:
                  t.phase === o(_).COUNT_DOWN || t.phase === o(_).PRIVATE_1,
                label: "Private 1",
              },
              null,
              8,
              ["active"]
            ),
            m(
              r,
              {
                class: "!h-[2px]",
                src: o(Y)("gradient-line.png"),
                width: o(i) ? 24 : "100%",
              },
              null,
              8,
              ["src", "width"]
            ),
            m(
              ce,
              { active: t.phase === o(_).PRIVATE_2, label: "Private 2" },
              null,
              8,
              ["active"]
            ),
            m(
              r,
              {
                class: "!h-[2px]",
                src: o(Y)("gradient-line.png"),
                width: o(i) ? 24 : "100%",
              },
              null,
              8,
              ["src", "width"]
            ),
            m(
              ce,
              { active: t.phase === o(_).PUBLIC, label: "Public" },
              null,
              8,
              ["active"]
            ),
          ])
        );
      };
    },
  }),
  Ui = { class: "flex flex-col items-center gap-4" },
  ji = { class: "text-center text-base" },
  Di = k({
    __name: "MintAlreadyGot",
    setup(e) {
      return (t, i) => {
        const s = oe;
        return (
          p(),
          g("div", Ui, [
            i[2] ||
              (i[2] = d(
                "p",
                { class: "text-gradient text-[32px] font-bold leading-normal" },
                " NFTs Secured ",
                -1
              )),
            d("p", ji, [
              i[1] ||
                (i[1] = V(
                  " Looks like you’ve already claimed your NFTs! Enjoy your collection or start trading "
                )),
              m(
                s,
                {
                  class: "font-bold text-primary",
                  to: o(ve),
                  target: "_blank",
                },
                { default: R(() => i[0] || (i[0] = [V(" here. ")])), _: 1 },
                8,
                ["to"]
              ),
            ]),
          ])
        );
      };
    },
  }),
  _e = N(Di, [["__scopeId", "data-v-03e44957"]]),
  zi = { class: "flex flex-col items-center gap-4" },
  Wi = { class: "w-full pt-4" },
  Vi = k({
    __name: "MintConnectWallet",
    setup(e) {
      const { open: t } = D();
      return (i, s) => (
        p(),
        g("div", zi, [
          s[0] ||
            (s[0] = d(
              "p",
              { class: "text-gradient text-[32px] font-bold leading-normal" },
              " Connect to Mint ",
              -1
            )),
          s[1] ||
            (s[1] = d(
              "p",
              { class: "text-center text-base" },
              " To participate in NFT mining, first connect your wallet. ",
              -1
            )),
          d("div", Wi, [
            m(
              G,
              {
                class: "flex w-full !rounded-4e !p-4 font-bold",
                "bg-color": "skyblue-radius-gradient",
                label: "Connect Wallet",
                "label-align": "center",
                onClick: o(t),
              },
              null,
              8,
              ["onClick"]
            ),
          ]),
        ])
      );
    },
  }),
  we = N(Vi, [["__scopeId", "data-v-5af9d667"]]),
  Hi = { class: "flex flex-col items-center gap-4" },
  Gi = { class: "text-center text-base" },
  qi = k({
    __name: "MintNotOnWhitelist",
    props: { stageName: {} },
    setup(e) {
      const t = e;
      return (i, s) => (
        p(),
        g("div", Hi, [
          s[0] ||
            (s[0] = d(
              "p",
              {
                class:
                  "text-secondary-gradient text-[32px] font-bold leading-normal",
              },
              " Not on the Whitelist ",
              -1
            )),
          d(
            "p",
            Gi,
            " Please stay tuned for the " + I(t.stageName) + " sale! ",
            1
          ),
        ])
      );
    },
  }),
  Je = N(qi, [["__scopeId", "data-v-d1f3be17"]]),
  Yi = { key: 0, class: "flex flex-col items-center gap-8" },
  Xi = k({
    __name: "MintPhaseOne",
    setup(e) {
      const { address: t, isConnected: i } = D(),
        { data: s } = w.getNFTPurchasable(t),
        { data: n } = w.checkAddressInGTDWhiteList(t),
        { mutate: r } = w.postUserMintingState(t),
        a = M(!1),
        l = async () => {
          var c;
          try {
            a.value = !0;
            const u = await w.getNFTPurchase();
            r({
              projectId: Z,
              collectionAddress: J,
              address: t.value,
              trxHash: u,
              mintSubmitType: me.GTD,
              mintProcessType: "PROCESS",
              price: (c = s.value) == null ? void 0 : c.price,
            });
          } catch {
            a.value = !1;
          }
        };
      return (c, u) => (
        p(),
        g(
          j,
          null,
          [
            o(i) ? P("", !0) : (p(), C(we, { key: 0 })),
            o(s)
              ? (p(),
                g(
                  j,
                  { key: 1 },
                  [
                    o(n) && o(s).amount !== 0
                      ? (p(),
                        g("div", Yi, [
                          u[0] ||
                            (u[0] = ge(
                              '<div class="sale-price-container leading-none" data-v-77ab06e0><p class="text-xs font-bold text-dark/40" data-v-77ab06e0> Sale Price </p><p class="text-gradient text-[32px] font-bold" data-v-77ab06e0> Free </p></div><div class="flex w-full flex-col items-center gap-4" data-v-77ab06e0><p class="text-gradient text-[32px] font-bold leading-normal" data-v-77ab06e0> Congratulations! </p><p class="text-center text-base" data-v-77ab06e0> You have qualified to participate in the One Gravity NFT drop. Click the button below to mint your NFT. </p></div>',
                              2
                            )),
                          m(
                            G,
                            {
                              "is-loading": o(a),
                              class: "flex w-full !rounded-4e !p-4 !font-bold",
                              "bg-color": "skyblue-radius-gradient",
                              label: "Mint New NFT",
                              "label-align": "center",
                              onClick: l,
                            },
                            null,
                            8,
                            ["is-loading"]
                          ),
                        ]))
                      : o(n)
                      ? o(n) && o(s).amount === 0
                        ? (p(), C(_e, { key: 2 }))
                        : P("", !0)
                      : (p(), C(Je, { key: 1, "stage-name": "Private 2" })),
                  ],
                  64
                ))
              : P("", !0),
          ],
          64
        )
      );
    },
  }),
  Ki = N(Xi, [["__scopeId", "data-v-77ab06e0"]]),
  Qi = { key: 0, class: "flex flex-col items-center gap-8" },
  Ji = k({
    __name: "MintPhaseThree",
    setup(e) {
      const { address: t, isConnected: i } = D(),
        { data: s } = w.getNFTPurchasable(t),
        { mutate: n } = w.postUserMintingState(t),
        r = M(!1),
        a = async () => {
          var l, c;
          try {
            r.value = !0;
            const u = await w.getNFTPurchase(
              (l = s.value) == null ? void 0 : l.origin[2]
            );
            n({
              projectId: Z,
              collectionAddress: J,
              address: t.value,
              trxHash: u,
              mintSubmitType: me.PUBLIC,
              mintProcessType: "PROCESS",
              price: (c = s.value) == null ? void 0 : c.price,
            });
          } catch {
            r.value = !1;
          }
        };
      return (l, c) => (
        p(),
        g(
          j,
          null,
          [
            o(i) ? P("", !0) : (p(), C(we, { key: 0 })),
            o(s)
              ? (p(),
                g(
                  j,
                  { key: 1 },
                  [
                    o(s).amount !== 0
                      ? (p(),
                        g("div", Qi, [
                          c[0] ||
                            (c[0] = ge(
                              '<div class="sale-price-container leading-none" data-v-71bed467><p class="text-xs font-bold text-dark/40" data-v-71bed467> Sale Price </p><p class="text-gradient text-[32px] font-bold" data-v-71bed467> 0.2 ETH </p></div><div class="flex w-full flex-col items-center gap-4" data-v-71bed467><p class="text-gradient text-[32px] font-bold leading-normal" data-v-71bed467> Claim now! </p><p class="text-center text-base" data-v-71bed467> Mint your One Gravity NFT drop right away. </p></div>',
                              2
                            )),
                          m(
                            G,
                            {
                              "is-loading": o(r),
                              class:
                                "flex w-full !rounded-4e !p-4 text-base !font-bold",
                              "bg-color": "skyblue-radius-gradient",
                              label: "Mint New NFT",
                              "label-align": "center",
                              onClick: a,
                            },
                            null,
                            8,
                            ["is-loading"]
                          ),
                        ]))
                      : (p(), C(_e, { key: 1 })),
                  ],
                  64
                ))
              : P("", !0),
          ],
          64
        )
      );
    },
  }),
  Zi = N(Ji, [["__scopeId", "data-v-71bed467"]]),
  es = { key: 0, class: "flex flex-col items-center gap-8" },
  ts = k({
    __name: "MintPhaseTwo",
    setup(e) {
      const { address: t, isConnected: i } = D(),
        { data: s } = w.getNFTPurchasable(t),
        { data: n } = w.checkAddressInFCFSWhiteList(t),
        { mutate: r } = w.postUserMintingState(t),
        a = M(!1),
        l = async () => {
          var c, u;
          try {
            a.value = !0;
            const f = await w.getNFTPurchase(
              (c = s.value) == null ? void 0 : c.origin[2]
            );
            r({
              projectId: Z,
              collectionAddress: J,
              address: t.value,
              trxHash: f,
              mintSubmitType: me.FCFS,
              mintProcessType: "PROCESS",
              price: (u = s.value) == null ? void 0 : u.price,
            });
          } catch {
            a.value = !1;
          }
        };
      return (c, u) => (
        p(),
        g(
          j,
          null,
          [
            o(i) ? P("", !0) : (p(), C(we, { key: 0 })),
            o(s)
              ? (p(),
                g(
                  j,
                  { key: 1 },
                  [
                    o(n) && o(s).amount !== 0
                      ? (p(),
                        g("div", es, [
                          u[0] ||
                            (u[0] = ge(
                              '<div class="sale-price-container leading-none" data-v-753bf772><p class="text-xs font-bold text-dark/40" data-v-753bf772> Sale Price </p><p class="text-gradient text-[32px] font-bold" data-v-753bf772> 0.1 ETH </p></div><div class="flex w-full flex-col items-center gap-4" data-v-753bf772><p class="text-gradient text-[32px] font-bold leading-normal" data-v-753bf772> Congratulations! </p><p class="text-center text-base" data-v-753bf772> You have qualified to participate in the One Gravity NFT drop. Click the button below to mint your NFT. </p></div>',
                              2
                            )),
                          m(
                            G,
                            {
                              "is-loading": o(a),
                              class:
                                "flex w-full !rounded-4e !p-4 text-base !font-bold",
                              "bg-color": "skyblue-radius-gradient",
                              label: "Mint New NFT",
                              "label-align": "center",
                              onClick: l,
                            },
                            null,
                            8,
                            ["is-loading"]
                          ),
                        ]))
                      : o(n)
                      ? o(n) && o(s).amount === 0
                        ? (p(), C(_e, { key: 2 }))
                        : P("", !0)
                      : (p(), C(Je, { key: 1, "stage-name": "Public" })),
                  ],
                  64
                ))
              : P("", !0),
          ],
          64
        )
      );
    },
  }),
  is = N(ts, [["__scopeId", "data-v-753bf772"]]);
function Te(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function ss(e, t) {
  for (var i = 0; i < t.length; i++) {
    var s = t[i];
    (s.enumerable = s.enumerable || !1),
      (s.configurable = !0),
      "value" in s && (s.writable = !0),
      Object.defineProperty(e, s.key, s);
  }
}
function Ce(e, t, i) {
  return t && ss(e.prototype, t), e;
}
function $e(e) {
  return +e.replace(/px/, "");
}
function ns(e) {
  var t = window.devicePixelRatio,
    i = getComputedStyle(e),
    s = $e(i.getPropertyValue("width")),
    n = $e(i.getPropertyValue("height"));
  e.setAttribute("width", (s * t).toString()),
    e.setAttribute("height", (n * t).toString());
}
function O(e, t) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
    s = Math.random() * (t - e) + e;
  return Math.floor(s * Math.pow(10, i)) / Math.pow(10, i);
}
function Oe(e) {
  return e[O(0, e.length)];
}
var os = 0.00125,
  as = 5e-4,
  rs = 9e-4,
  ls = 1e-5,
  cs = 6,
  ds = 80,
  us = 0.9,
  fs = 1.7,
  ps = 0.2,
  hs = 0.6,
  ms = 0.03,
  gs = 0.07,
  vs = 15,
  bs = 82,
  xs = 100,
  ys = 250,
  _s = 40,
  ws = [
    "#fcf403",
    "#62fc03",
    "#f4fc03",
    "#03e7fc",
    "#03fca5",
    "#a503fc",
    "#fc03ad",
    "#fc03c2",
  ];
function Re(e) {
  var t = 1920;
  return Math.log(e) / Math.log(t);
}
var Le = (function () {
  function e(t) {
    Te(this, e);
    var i = t.initialPosition,
      s = t.direction,
      n = t.confettiRadius,
      r = t.confettiColors,
      a = t.emojis,
      l = t.emojiSize,
      c = t.canvasWidth,
      u = O(us, fs, 3),
      f = u * Re(c);
    (this.confettiSpeed = { x: f, y: f }),
      (this.finalConfettiSpeedX = O(ps, hs, 3)),
      (this.rotationSpeed = a.length ? 0.01 : O(ms, gs, 3) * Re(c)),
      (this.dragForceCoefficient = O(as, rs, 6)),
      (this.radius = { x: n, y: n }),
      (this.initialRadius = n),
      (this.rotationAngle = s === "left" ? O(0, 0.2, 3) : O(-0.2, 0, 3)),
      (this.emojiSize = l),
      (this.emojiRotationAngle = O(0, 2 * Math.PI)),
      (this.radiusYUpdateDirection = "down");
    var h =
      s === "left"
        ? (O(bs, vs) * Math.PI) / 180
        : (O(-15, -82) * Math.PI) / 180;
    (this.absCos = Math.abs(Math.cos(h))),
      (this.absSin = Math.abs(Math.sin(h)));
    var b = O(-150, 0),
      y = {
        x: i.x + (s === "left" ? -b : b) * this.absCos,
        y: i.y - b * this.absSin,
      };
    (this.currentPosition = Object.assign({}, y)),
      (this.initialPosition = Object.assign({}, y)),
      (this.color = a.length ? null : Oe(r)),
      (this.emoji = a.length ? Oe(a) : null),
      (this.createdAt = new Date().getTime()),
      (this.direction = s);
  }
  return (
    Ce(e, [
      {
        key: "draw",
        value: function (i) {
          var s = this.currentPosition,
            n = this.radius,
            r = this.color,
            a = this.emoji,
            l = this.rotationAngle,
            c = this.emojiRotationAngle,
            u = this.emojiSize,
            f = window.devicePixelRatio;
          r
            ? ((i.fillStyle = r),
              i.beginPath(),
              i.ellipse(s.x * f, s.y * f, n.x * f, n.y * f, l, 0, 2 * Math.PI),
              i.fill())
            : a &&
              ((i.font = "".concat(u, "px serif")),
              i.save(),
              i.translate(f * s.x, f * s.y),
              i.rotate(c),
              (i.textAlign = "center"),
              i.fillText(a, 0, 0),
              i.restore());
        },
      },
      {
        key: "updatePosition",
        value: function (i, s) {
          var n = this.confettiSpeed,
            r = this.dragForceCoefficient,
            a = this.finalConfettiSpeedX,
            l = this.radiusYUpdateDirection,
            c = this.rotationSpeed,
            u = this.createdAt,
            f = this.direction,
            h = s - u;
          if (
            (n.x > a && (this.confettiSpeed.x -= r * i),
            (this.currentPosition.x +=
              n.x * (f === "left" ? -this.absCos : this.absCos) * i),
            (this.currentPosition.y =
              this.initialPosition.y -
              n.y * this.absSin * h +
              (os * Math.pow(h, 2)) / 2),
            (this.rotationSpeed -= this.emoji ? 1e-4 : ls * i),
            this.rotationSpeed < 0 && (this.rotationSpeed = 0),
            this.emoji)
          ) {
            this.emojiRotationAngle += (this.rotationSpeed * i) % (2 * Math.PI);
            return;
          }
          l === "down"
            ? ((this.radius.y -= i * c),
              this.radius.y <= 0 &&
                ((this.radius.y = 0), (this.radiusYUpdateDirection = "up")))
            : ((this.radius.y += i * c),
              this.radius.y >= this.initialRadius &&
                ((this.radius.y = this.initialRadius),
                (this.radiusYUpdateDirection = "down")));
        },
      },
      {
        key: "getIsVisibleOnCanvas",
        value: function (i) {
          return this.currentPosition.y < i + xs;
        },
      },
    ]),
    e
  );
})();
function Ts() {
  var e = document.createElement("canvas");
  return (
    (e.style.position = "fixed"),
    (e.style.width = "100%"),
    (e.style.height = "100%"),
    (e.style.top = "0"),
    (e.style.left = "0"),
    (e.style.zIndex = "1000"),
    (e.style.pointerEvents = "none"),
    document.body.appendChild(e),
    e
  );
}
function Cs(e) {
  var t = e.confettiRadius,
    i = t === void 0 ? cs : t,
    s = e.confettiNumber,
    n = s === void 0 ? e.confettiesNumber || (e.emojis ? _s : ys) : s,
    r = e.confettiColors,
    a = r === void 0 ? ws : r,
    l = e.emojis,
    c = l === void 0 ? e.emojies || [] : l,
    u = e.emojiSize,
    f = u === void 0 ? ds : u;
  return (
    e.emojies &&
      console.error(
        "emojies argument is deprecated, please use emojis instead"
      ),
    e.confettiesNumber &&
      console.error(
        "confettiesNumber argument is deprecated, please use confettiNumber instead"
      ),
    {
      confettiRadius: i,
      confettiNumber: n,
      confettiColors: a,
      emojis: c,
      emojiSize: f,
    }
  );
}
var Ss = (function () {
    function e(t) {
      var i = this;
      Te(this, e),
        (this.canvasContext = t),
        (this.shapes = []),
        (this.promise = new Promise(function (s) {
          return (i.resolvePromise = s);
        }));
    }
    return (
      Ce(e, [
        {
          key: "getBatchCompletePromise",
          value: function () {
            return this.promise;
          },
        },
        {
          key: "addShapes",
          value: function () {
            var i;
            (i = this.shapes).push.apply(i, arguments);
          },
        },
        {
          key: "complete",
          value: function () {
            var i;
            return this.shapes.length
              ? !1
              : ((i = this.resolvePromise) === null ||
                  i === void 0 ||
                  i.call(this),
                !0);
          },
        },
        {
          key: "processShapes",
          value: function (i, s, n) {
            var r = this,
              a = i.timeDelta,
              l = i.currentTime;
            this.shapes = this.shapes.filter(function (c) {
              return (
                c.updatePosition(a, l),
                c.draw(r.canvasContext),
                n ? c.getIsVisibleOnCanvas(s) : !0
              );
            });
          },
        },
      ]),
      e
    );
  })(),
  ks = (function () {
    function e() {
      var t =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      Te(this, e),
        (this.activeConfettiBatches = []),
        (this.canvas = t.canvas || Ts()),
        (this.canvasContext = this.canvas.getContext("2d")),
        (this.requestAnimationFrameRequested = !1),
        (this.lastUpdated = new Date().getTime()),
        (this.iterationIndex = 0),
        (this.loop = this.loop.bind(this)),
        requestAnimationFrame(this.loop);
    }
    return (
      Ce(e, [
        {
          key: "loop",
          value: function () {
            (this.requestAnimationFrameRequested = !1), ns(this.canvas);
            var i = new Date().getTime(),
              s = i - this.lastUpdated,
              n = this.canvas.offsetHeight,
              r = this.iterationIndex % 10 === 0;
            (this.activeConfettiBatches = this.activeConfettiBatches.filter(
              function (a) {
                return (
                  a.processShapes({ timeDelta: s, currentTime: i }, n, r),
                  r ? !a.complete() : !0
                );
              }
            )),
              this.iterationIndex++,
              this.queueAnimationFrameIfNeeded(i);
          },
        },
        {
          key: "queueAnimationFrameIfNeeded",
          value: function (i) {
            this.requestAnimationFrameRequested ||
              this.activeConfettiBatches.length < 1 ||
              ((this.requestAnimationFrameRequested = !0),
              (this.lastUpdated = i || new Date().getTime()),
              requestAnimationFrame(this.loop));
          },
        },
        {
          key: "addConfetti",
          value: function () {
            for (
              var i =
                  arguments.length > 0 && arguments[0] !== void 0
                    ? arguments[0]
                    : {},
                s = Cs(i),
                n = s.confettiRadius,
                r = s.confettiNumber,
                a = s.confettiColors,
                l = s.emojis,
                c = s.emojiSize,
                u = this.canvas.getBoundingClientRect(),
                f = u.width,
                h = u.height,
                b = (h * 5) / 7,
                y = { x: 0, y: b },
                T = { x: f, y: b },
                v = new Ss(this.canvasContext),
                x = 0;
              x < r / 2;
              x++
            ) {
              var $ = new Le({
                  initialPosition: y,
                  direction: "right",
                  confettiRadius: n,
                  confettiColors: a,
                  confettiNumber: r,
                  emojis: l,
                  emojiSize: c,
                  canvasWidth: f,
                }),
                S = new Le({
                  initialPosition: T,
                  direction: "left",
                  confettiRadius: n,
                  confettiColors: a,
                  confettiNumber: r,
                  emojis: l,
                  emojiSize: c,
                  canvasWidth: f,
                });
              v.addShapes($, S);
            }
            return (
              this.activeConfettiBatches.push(v),
              this.queueAnimationFrameIfNeeded(),
              v.getBatchCompletePromise()
            );
          },
        },
        {
          key: "clearCanvas",
          value: function () {
            this.activeConfettiBatches = [];
          },
        },
        {
          key: "destroyCanvas",
          value: function () {
            this.canvas.remove();
          },
        },
      ]),
      e
    );
  })();
const Is = { class: "flex flex-col items-center gap-4" },
  Ps = k({
    __name: "MintError",
    props: { userMintState: {} },
    setup(e) {
      const t = e,
        i = be(),
        { address: s } = D(),
        { mutate: n } = w.updateUserMintingState(),
        r = () => {
          n(
            {
              projectId: Z,
              collectionAddress: J,
              address: s.value,
              trxHash: t.userMintState.txHash,
              mintSubmitType: t.userMintState.step,
              mintProcessType: "NONE",
            },
            {
              onSuccess: () => {
                i.invalidateQueries({ queryKey: [Ue, s] });
              },
            }
          );
        };
      return (a, l) => (
        p(),
        g("div", Is, [
          l[0] ||
            (l[0] = d(
              "p",
              {
                class:
                  "text-secondary-gradient text-[32px] font-bold leading-normal",
              },
              " Something wrong! ",
              -1
            )),
          l[1] ||
            (l[1] = d(
              "p",
              { class: "text-center text-base" },
              " An error occurred while processing your request. Please try again by clicking the button below. ",
              -1
            )),
          m(G, {
            class: "flex w-full !rounded-4e !p-4 font-bold",
            "bg-color": "secondary-gradient",
            label: "Mint again",
            "label-align": "center",
            onClick: r,
          }),
        ])
      );
    },
  }),
  Ns = N(Ps, [["__scopeId", "data-v-025c57f2"]]),
  Ms = {
    class:
      "flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-red bg-white p-4 text-sm",
  },
  Es = { class: "flex w-full flex-col gap-2" },
  As = { class: "flex items-center justify-between" },
  $s = { class: "flex items-center gap-1 font-bold text-red" },
  Os = k({
    __name: "ToastMintFail",
    props: { isApiError: { type: Boolean } },
    setup(e) {
      return (
        ct(),
        be(),
        D(),
        (t, i) => (
          p(),
          g("div", Ms, [
            d("div", Es, [
              d("div", As, [
                d("p", $s, [
                  m(o(pe), { icon: "check-circle", color: "red" }),
                  i[0] ||
                    (i[0] = d(
                      "span",
                      null,
                      "The minting request was failed.",
                      -1
                    )),
                ]),
                m(o(de), { type: "glass", color: "dark", icon: "x" }),
              ]),
              i[1] ||
                (i[1] = d(
                  "p",
                  { class: "text-dark" },
                  " Your transaction has failed in processing. You may not have selected the Ethereum chain in your wallet or your wallet may not have enough ETH. ",
                  -1
                )),
            ]),
          ])
        )
      );
    },
  }),
  Rs = N(Os, [["__scopeId", "data-v-90fac88d"]]),
  Ls = {
    class:
      "flex w-full max-w-[360px] flex-col gap-4 rounded-2xl border border-solid border-green bg-white p-4 text-sm",
  },
  Bs = { class: "flex w-full flex-col gap-2" },
  Fs = { class: "flex items-center justify-between" },
  Us = { class: "flex items-center gap-1 font-bold text-green" },
  js = { class: "text-dark" },
  Ds = k({
    __name: "ToastMintSuccess",
    props: { propsModel: {} },
    setup(e) {
      const t = e,
        i = H(
          () =>
            `You’ve got new NFT(#${t.propsModel.tokenId}) of ‘One Gravity’ collection.`
        ),
        s = () => {
          window.open(`${It}${t.propsModel.hash}`, "_blank");
        };
      return (n, r) => (
        p(),
        g("div", Ls, [
          d("div", Bs, [
            d("div", Fs, [
              d("p", Us, [
                m(o(pe), { icon: "check-circle", color: "green" }),
                r[0] ||
                  (r[0] = d("span", null, "New NFT Minting Success!", -1)),
              ]),
              m(o(de), { type: "glass", color: "dark", icon: "x" }),
            ]),
            d("p", js, I(o(i)), 1),
          ]),
          m(
            o(de),
            {
              class: "w-full font-bold",
              type: "line",
              color: "dark",
              "right-icon": "external-link",
              onClick: s,
            },
            {
              default: R(() => r[1] || (r[1] = [V(" View Transaction ")])),
              _: 1,
            }
          ),
        ])
      );
    },
  }),
  zs = N(Ds, [["__scopeId", "data-v-561eace4"]]),
  fe = (e) => {
    const t = M(null),
      i = H(() => !!t.value),
      s = M(null),
      n = (l, c) => {
        if (typeof window > "u") {
          s.value = { callback: l, time: c };
          return;
        }
        r(l, c);
      },
      r = (l, c) => {
        try {
          (t.value = new Worker(`/workers/${e}.worker.js`)),
            (t.value.onmessage = l),
            t.value.postMessage(c);
        } catch (u) {
          console.error("Worker 생성 중 오류 발생:", u);
        }
      },
      a = () => {
        t.value &&
          (t.value.postMessage("terminate"),
          t.value.terminate(),
          (t.value = null)),
          (s.value = null);
      };
    return (
      bt(() => {
        if (s.value) {
          const { callback: l, time: c } = s.value;
          r(l, c), (s.value = null);
        }
      }),
      { isWorking: i, startWorker: n, terminateWorker: a }
    );
  },
  Ws = { key: 0, class: "flex flex-col items-center gap-4" },
  Vs = { key: 0, class: "flex w-full flex-col items-center gap-4" },
  Hs = { class: "rounded-full bg-dark/10 px-4 py-2 text-2xl font-bold" },
  Gs = {
    class:
      "absolute bottom-0 left-0 flex w-full items-center justify-between gap-2 rounded-b-8e bg-dark/40 px-8 py-2 backdrop-blur-lg",
  },
  qs = { class: "flex items-center justify-center gap-2" },
  Ys = k({
    __name: "MintProcessing",
    props: { userMintState: {} },
    setup(e) {
      const t = e,
        { toast: i } = Ct(),
        s = be(),
        { address: n } = D(),
        { data: r } = w.getNFTPurchasable(n),
        { mutate: a } = w.updateUserMintingState(),
        { startWorker: l, terminateWorker: c } = fe("timer"),
        { startWorker: u, terminateWorker: f } = fe("timer"),
        h = M(!0),
        b = M(!1),
        y = M(!0),
        T = M(),
        v = () => {
          s.invalidateQueries({ queryKey: [...Ue, n] });
        },
        x = () => {
          (h.value = !1),
            a({
              projectId: Z,
              collectionAddress: J,
              address: n.value,
              trxHash: t.userMintState.txHash,
              mintSubmitType: t.userMintState.step,
              mintProcessType: "NONE",
            }),
            i == null || i({ component: Rs });
        };
      return (
        je(
          () => t.userMintState,
          async () => {
            if (t.userMintState && t.userMintState.isProcessing) {
              const $ = async (A) => {
                  try {
                    (T.value = await w.getPureNFTMetadata(A)),
                      (y.value = !1),
                      f();
                  } catch {
                    u(() => {
                      $(A);
                    }, 3e3);
                  }
                },
                S = async () => {
                  var A, L, z;
                  try {
                    const B = await St(Fe.wagmiConfig, {
                      chainId: Mt,
                      hash: t.userMintState.txHash,
                    });
                    c(), B.status !== "success" && x();
                    const W = B.logs.find((re) => {
                      try {
                        return (
                          Ae({ abi: ke, data: re.data, topics: re.topics })
                            .eventName === "Transfer"
                        );
                      } catch {
                        return !1;
                      }
                    });
                    W || x();
                    const q = Ae({ abi: ke, data: W.data, topics: W.topics });
                    ((A = q.args) != null && A.tokenId) || x(),
                      a(
                        {
                          projectId: Z,
                          collectionAddress: J,
                          address: n.value,
                          trxHash: t.userMintState.txHash,
                          mintSubmitType: t.userMintState.step,
                          mintProcessType: "SUCCESS",
                          nftId:
                            (z = (L = q.args) == null ? void 0 : L.tokenId) ==
                            null
                              ? void 0
                              : z.toString(),
                        },
                        {
                          onSuccess: async () => {
                            (h.value = !1),
                              (b.value = !0),
                              await s.invalidateQueries({ queryKey: ut }),
                              await s.invalidateQueries({ queryKey: [ft, n] }),
                              i == null ||
                                i({
                                  component: zs,
                                  props: {
                                    propsModel: {
                                      hash: t.userMintState.txHash,
                                      tokenId: q.args.tokenId.toString(),
                                    },
                                  },
                                }),
                              new ks().addConfetti(),
                              await $(q.args.tokenId.toString());
                          },
                        }
                      );
                  } catch {
                    l(S, 3e3);
                  }
                };
              await S();
            }
          },
          { immediate: !0, deep: !0 }
        ),
        ($, S) => {
          var z, B, W, q;
          const A = ne,
            L = oe;
          return o(h)
            ? (p(),
              g("div", Ws, [
                m(se, { width: "24px", height: "24px" }),
                S[0] ||
                  (S[0] = d(
                    "p",
                    {
                      class:
                        "text-gradient text-[32px] font-bold leading-normal",
                    },
                    " In Progress ",
                    -1
                  )),
                S[1] ||
                  (S[1] = d(
                    "p",
                    { class: "text-center text-base" },
                    " Your request is being processed. Please wait, and the page will update when it's done. ",
                    -1
                  )),
              ]))
            : (p(),
              g(
                j,
                { key: 1 },
                [
                  o(b)
                    ? (p(),
                      g("div", Vs, [
                        d(
                          "p",
                          Hs,
                          " #" + I((z = o(T)) == null ? void 0 : z.tokenId),
                          1
                        ),
                        d(
                          "div",
                          {
                            class: te([
                              "nft-image-container",
                              { "bg-gray/10": o(y) },
                            ]),
                          },
                          [
                            o(y)
                              ? (p(),
                                C(se, {
                                  key: 0,
                                  width: "32px",
                                  height: "32px",
                                }))
                              : o(T)
                              ? (p(),
                                C(
                                  A,
                                  { key: 1, src: o(T).image, alt: "nft" },
                                  null,
                                  8,
                                  ["src"]
                                ))
                              : P("", !0),
                            d("div", Gs, [
                              S[2] ||
                                (S[2] = d(
                                  "p",
                                  { class: "text-xs font-bold text-white" },
                                  " See on Marketplace ",
                                  -1
                                )),
                              d("div", qs, [
                                m(
                                  L,
                                  {
                                    class: "w-8",
                                    to:
                                      o(Pt) +
                                      ((B = o(T)) == null ? void 0 : B.tokenId),
                                    target: "_blank",
                                  },
                                  {
                                    default: R(() => [
                                      m(
                                        A,
                                        {
                                          class:
                                            "marketplace-link rounded-full",
                                          src: o(Y)("opensea-logo.png"),
                                          alt: "opensea",
                                        },
                                        null,
                                        8,
                                        ["src"]
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                  8,
                                  ["to"]
                                ),
                                m(
                                  L,
                                  {
                                    class: "w-8",
                                    to:
                                      o(Nt) +
                                      ((W = o(T)) == null ? void 0 : W.tokenId),
                                    target: "_blank",
                                  },
                                  {
                                    default: R(() => [
                                      m(
                                        A,
                                        {
                                          class:
                                            "marketplace-link rounded-full",
                                          src: o(Y)("blur-logo.png"),
                                          alt: "blur",
                                        },
                                        null,
                                        8,
                                        ["src"]
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                  8,
                                  ["to"]
                                ),
                              ]),
                            ]),
                          ],
                          2
                        ),
                        S[3] ||
                          (S[3] = d(
                            "p",
                            {
                              class:
                                "text-gradient pt-12 text-[32px] font-bold leading-none",
                            },
                            " Mint Successful! ",
                            -1
                          )),
                        S[4] ||
                          (S[4] = d(
                            "p",
                            { class: "break-keep text-center" },
                            " Thanks for participating. It's time to defy gravity 🚀 ",
                            -1
                          )),
                        ((q = o(r)) == null ? void 0 : q.amount) !== 0
                          ? (p(),
                            C(G, {
                              key: 0,
                              class:
                                "flex w-full !rounded-4e !p-4 text-base font-bold",
                              "bg-color": "skyblue-radius-gradient",
                              label: "Mint New NFT",
                              "label-align": "center",
                              onClick: v,
                            }))
                          : P("", !0),
                      ]))
                    : (p(),
                      C(
                        Ns,
                        { key: 1, "user-mint-state": t.userMintState },
                        null,
                        8,
                        ["user-mint-state"]
                      )),
                ],
                64
              ));
        }
      );
    },
  }),
  Xs = N(Ys, [["__scopeId", "data-v-363d2d8c"]]),
  Ks = { class: "flex flex-col items-center gap-4" },
  Qs = { class: "text-center text-base" },
  Js = k({
    __name: "MintSoldOut",
    setup(e) {
      return (t, i) => {
        const s = oe;
        return (
          p(),
          g("div", Ks, [
            i[4] ||
              (i[4] = d(
                "p",
                { class: "text-gradient text-[32px] font-bold leading-normal" },
                " Sold Out! ",
                -1
              )),
            d("p", Qs, [
              i[2] ||
                (i[2] = V(
                  " Wow, the One Gravity NFTs are officially sold out! Don't worry, you can still purchase one on "
                )),
              m(
                s,
                {
                  class: "w-8 text-primary hover:underline",
                  to: o(ve),
                  target: "_blank",
                },
                { default: R(() => i[0] || (i[0] = [V(" opensea ")])), _: 1 },
                8,
                ["to"]
              ),
              i[3] || (i[3] = V(" or ")),
              m(
                s,
                {
                  class: "w-8 text-primary hover:underline",
                  to: o(We),
                  target: "_blank",
                },
                { default: R(() => i[1] || (i[1] = [V(" blur ")])), _: 1 },
                8,
                ["to"]
              ),
            ]),
          ])
        );
      };
    },
  }),
  Zs = N(Js, [["__scopeId", "data-v-61865442"]]),
  en = {
    class: "flex size-full flex-col items-center gap-32 py-4 mobile:gap-24",
  },
  tn = {
    class: "flex w-full max-w-[960px] flex-col items-center gap-8 mobile:gap-4",
  },
  sn = {
    class: "flex w-3/5 flex-col items-center gap-8 mobile:w-full mobile:gap-4",
  },
  nn = { key: 0, class: "flex w-full flex-col gap-2 mobile:w-full" },
  on = { class: "percent-container" },
  an = { class: "flex items-center justify-between gap-2 px-2" },
  rn = { class: "text-sm font-bold" },
  ln = { class: "text-sm font-normal" },
  cn = { class: "mint-container" },
  dn = {
    class:
      "relative flex size-full flex-col items-center gap-8 overflow-hidden rounded-8e p-8 pt-[64px] mobile:p-4 mobile:pt-[40px]",
  },
  un = { class: "flex flex-col gap-2" },
  fn = { key: 0, class: "flex items-center justify-center gap-2" },
  pn = { class: "flex w-full flex-col gap-[64px] p-8 mobile:p-0" },
  hn = { key: 0, class: "loading-container" },
  mn = { class: "flex w-full flex-col gap-4" },
  gn = { class: "social-link-wrapper w-full pt-4" },
  vn = k({
    __name: "index",
    setup(e) {
      const { address: t, chainId: i } = D(),
        { data: s, isLoading: n } = w.getConfig(),
        { data: r } = w.getTotalSupply(),
        { data: a } = w.getUserMintingState(t),
        { startWorker: l, terminateWorker: c } = fe("interval"),
        { data: u } = w.checkAddressInGTDWhiteList(t),
        { data: f } = w.checkAddressInFCFSWhiteList(t),
        h = M(et.now()),
        b = H(() =>
          s.value
            ? h.value < s.value.gtdStartTimeModel.localeTime
              ? _.COUNT_DOWN
              : h.value >= s.value.gtdStartTimeModel.localeTime &&
                h.value < s.value.fcfsStartTimeModel.localeTime
              ? _.PRIVATE_1
              : h.value >= s.value.fcfsStartTimeModel.localeTime &&
                h.value < s.value.publicStartTimeModel.localeTime
              ? _.PRIVATE_2
              : h.value >= s.value.publicStartTimeModel.localeTime
              ? _.PUBLIC
              : _.COUNT_DOWN
            : _.COUNT_DOWN
        ),
        y = H(() =>
          s.value
            ? h.value < s.value.gtdStartTimeModel.localeTime
              ? _.COUNT_DOWN
              : h.value >= s.value.gtdStartTimeModel.localeTime &&
                h.value < s.value.fcfsStartTimeModel.localeTime &&
                u.value
              ? _.PRIVATE_1
              : h.value >= s.value.fcfsStartTimeModel.localeTime &&
                h.value < s.value.publicStartTimeModel.localeTime &&
                f.value
              ? _.PRIVATE_2
              : h.value >= s.value.publicStartTimeModel.localeTime
              ? _.PUBLIC
              : _.COUNT_DOWN
            : _.COUNT_DOWN
        ),
        T = H(() =>
          s.value === void 0 || r.value === void 0
            ? 0
            : ((r.value / s.value.maxSupply) * 100).toFixed()
        );
      return (
        xt(async () => {
          l(() => {
            h.value = h.value.plus({ seconds: 1 });
          }, 1e3);
        }),
        yt(async () => {
          i.value !== Se.id && (await dt(Fe.wagmiConfig, { chainId: Se.id })),
            c();
        }),
        (v, x) => {
          var A, L, z;
          const $ = ne,
            S = oe;
          return (
            p(),
            g("div", en, [
              d("div", tn, [
                x[1] ||
                  (x[1] = d(
                    "div",
                    {
                      class:
                        "mint-background-img flex aspect-[6/1] w-full flex-col justify-between rounded-8e bg-primary p-6 leading-none text-white mobile:rounded-2xl",
                    },
                    null,
                    -1
                  )),
                d("div", sn, [
                  m(Fi, { phase: o(b) }, null, 8, ["phase"]),
                  o(b) !== o(_).COUNT_DOWN
                    ? (p(),
                      g("div", nn, [
                        d("div", on, [
                          d(
                            "div",
                            {
                              class: "percent",
                              style: De({ width: `${o(T)}%` }),
                            },
                            I(o(T)) + "% ",
                            5
                          ),
                        ]),
                        d("div", an, [
                          x[0] ||
                            (x[0] = d(
                              "p",
                              { class: "text-xs text-dark/40" },
                              " Sales Progress ",
                              -1
                            )),
                          d("p", rn, [
                            V(I(o(r) ?? 0) + " ", 1),
                            d(
                              "span",
                              ln,
                              " / " +
                                I(
                                  ((A = o(s)) == null ? void 0 : A.maxSupply) ??
                                    0
                                ),
                              1
                            ),
                          ]),
                        ]),
                      ]))
                    : P("", !0),
                ]),
              ]),
              d("div", cn, [
                x[6] || (x[6] = d("div", { class: "gravity-logo" }, null, -1)),
                d("div", dn, [
                  x[4] ||
                    (x[4] = d(
                      "div",
                      { class: "circle left-circle" },
                      null,
                      -1
                    )),
                  x[5] ||
                    (x[5] = d(
                      "div",
                      { class: "circle right-circle" },
                      null,
                      -1
                    )),
                  d("div", un, [
                    x[2] ||
                      (x[2] = d(
                        "p",
                        { class: "text-2xl font-bold text-black" },
                        " One Gravity ",
                        -1
                      )),
                    o(b) !== o(_).COUNT_DOWN
                      ? (p(),
                        g("div", fn, [
                          m(
                            S,
                            { class: "w-8", to: o(ve), target: "_blank" },
                            {
                              default: R(() => [
                                m(
                                  $,
                                  {
                                    class: "marketplace-link rounded-full",
                                    src: o(Y)("opensea-logo.png"),
                                    alt: "opensea",
                                  },
                                  null,
                                  8,
                                  ["src"]
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["to"]
                          ),
                          m(
                            S,
                            { class: "w-8", to: o(We), target: "_blank" },
                            {
                              default: R(() => [
                                m(
                                  $,
                                  {
                                    class: "marketplace-link rounded-full",
                                    src: o(Y)("blur-logo.png"),
                                    alt: "blur",
                                  },
                                  null,
                                  8,
                                  ["src"]
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["to"]
                          ),
                        ]))
                      : P("", !0),
                  ]),
                  d("div", pn, [
                    o(n)
                      ? (p(),
                        g("div", hn, [
                          m(se, { width: "32px", height: "32px" }),
                        ]))
                      : o(r) === ((L = o(s)) == null ? void 0 : L.maxSupply)
                      ? (p(), C(Zs, { key: 1 }))
                      : o(y) === o(_).COUNT_DOWN
                      ? (p(),
                        C(
                          Oi,
                          {
                            key: 2,
                            "enter-time": h.value,
                            "mint-config": o(s),
                            "is-g-t-d-white-listed": o(u),
                            "is-f-c-f-s-white-listed": o(f),
                          },
                          null,
                          8,
                          [
                            "enter-time",
                            "mint-config",
                            "is-g-t-d-white-listed",
                            "is-f-c-f-s-white-listed",
                          ]
                        ))
                      : (z = o(a)) != null && z.isProcessing
                      ? (p(),
                        C(Xs, { key: 3, "user-mint-state": o(a) }, null, 8, [
                          "user-mint-state",
                        ]))
                      : o(y) === o(_).PRIVATE_1
                      ? (p(), C(Ki, { key: 4 }))
                      : o(y) === o(_).PRIVATE_2
                      ? (p(), C(is, { key: 5 }))
                      : o(y) === o(_).PUBLIC
                      ? (p(), C(Zi, { key: 6 }))
                      : P("", !0),
                    d("div", mn, [
                      (p(!0),
                      g(
                        j,
                        null,
                        _t(
                          o(pt),
                          (B, W) => (
                            p(),
                            C(
                              di,
                              {
                                key: W,
                                title: B.title,
                                description: B.description,
                              },
                              null,
                              8,
                              ["title", "description"]
                            )
                          )
                        ),
                        128
                      )),
                      d("div", gn, [
                        m(
                          S,
                          {
                            class:
                              "hover-effect flex w-full items-center justify-center gap-2 rounded-8e px-4 py-2 duration-300 hover:bg-primary/20",
                            target: "_blank",
                            to: "https://x.com/OneGravityNFT",
                          },
                          {
                            default: R(() => [
                              m(o(pe), {
                                icon: "social/twitter",
                                size: "18",
                                color: "skyblue",
                              }),
                              x[3] ||
                                (x[3] = d(
                                  "p",
                                  { class: "text-sm font-bold text-primary" },
                                  " OneGravityNFT ",
                                  -1
                                )),
                            ]),
                            _: 1,
                          }
                        ),
                      ]),
                    ]),
                  ]),
                ]),
              ]),
            ])
          );
        }
      );
    },
  }),
  Wn = N(vn, [["__scopeId", "data-v-cbe7f999"]]);
export { Wn as default };
//# sourceMappingURL=BXgo-csN.js.map
