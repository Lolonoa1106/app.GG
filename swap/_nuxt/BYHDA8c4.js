import { _ as w0 } from "./pVwOtGTa.js";
import { _ as U0 } from "./CZ_iV7zC.js";
import { _ as F0 } from "./DFQCddF_.js";
import {
  B as T0,
  d as V0,
  b as k0,
  a as z0,
  c as H0,
  u as _0,
} from "./CX47xdct.js";
import { u as C0, a as N0 } from "./C-H0vm4J.js";
import {
  aM as W0,
  a0 as P0,
  b as d0,
  af as p0,
  ag as q0,
  as as Y,
  d as S0,
  i as G0,
} from "./Bdhj2Ie3.js";
import {
  r as $,
  j as j0,
  a4 as l0,
  d as S,
  I as P,
  q as p,
  n as v,
  o as u,
  v as M,
  x as m0,
  b as y,
  t as E,
  D as k,
  C as K0,
  L as F,
  c as T,
  a as g,
  w as _,
  u as c,
  H as Z,
  m as x0,
  h as Y0,
  i as W,
  T as Z0,
  M as Q0,
  F as r0,
  p as J0,
  _ as X0,
  V as e6,
  Y as a6,
  y as t6,
  N as n6,
  a6 as s6,
  E as o6,
} from "./DrLNO3JT.js";
import { p as N, a as L, B as i6, O as d6, U as l6 } from "./D-R77RvP.js";
import { a as b0 } from "./DJKGBIxj.js";
import { _ as I } from "./DlAUqK2U.js";
import {
  X as r6,
  O as B,
  C as y0,
  s as b6,
  b as e0,
  u as c6,
  c as u6,
  T as f6,
  d as p6,
} from "./DbhDAVTE.js";
import { u as m6 } from "./YFXAEeZs.js";
import { B as y6 } from "./gCDV3Qgx.js";
import { _ as h6 } from "./OSrRIG_m.js";
import { a as g6, g as s0 } from "./Dq-fOjVi.js";
import { u as v6, d as w6 } from "./D_jQU-Ps.js";
import { E as K } from "./5nVs--oy.js";
import { S as T6, D as h0 } from "./BMiD9bcb.js";
import { Z as Q } from "./C3aasCai.js";
import { E as k6 } from "./Bv5yeMvl.js";
import { u as _6 } from "./DR4ZqYja.js";
import C6 from "./Dm3W8VhK.js";
import { e as S6 } from "./C1BO-5IF.js";
import "./CLH6TNtY.js";
import "./CuvegsAk.js";
import "./D9TG9val.js";
import "./BRk1mAZJ.js";
import "./Dj3zjjgz.js";
import "./BhQJWbVR.js";
async function x6(a, e) {
  return await a.request(
    { method: "wallet_watchAsset", params: e },
    { retryCount: 0 }
  );
}
class I6 extends T0 {
  constructor() {
    super("Chain not configured."),
      Object.defineProperty(this, "name", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: "ChainNotConfiguredError",
      });
  }
}
let a0 = [];
function B6(a) {
  const e = a.chains;
  return V0(a0, e) ? a0 : ((a0 = e), e);
}
class $6 extends T0 {
  constructor({ connector: e }) {
    super(`"${e.name}" does not support programmatic chain switching.`),
      Object.defineProperty(this, "name", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: "SwitchChainNotSupportedError",
      });
  }
}
async function M6(a, e) {
  var m;
  const { addEthereumChainParameter: t, chainId: i } = e,
    n = a.state.connections.get(
      ((m = e.connector) == null ? void 0 : m.uid) ?? a.state.current
    );
  if (n) {
    const r = n.connector;
    if (!r.switchChain) throw new $6({ connector: r });
    return await r.switchChain({ addEthereumChainParameter: t, chainId: i });
  }
  const l = a.chains.find((r) => r.id === i);
  if (!l) throw new I6();
  return a.setState((r) => ({ ...r, chainId: i })), l;
}
function E6(a) {
  return {
    mutationFn(e) {
      return M6(a, e);
    },
    mutationKey: ["switchChain"],
  };
}
function A6(a, e) {
  const { onChange: t } = e;
  return a._internal.chains.subscribe((i, n) => {
    t(i, n);
  });
}
function L6(a = {}) {
  const e = k0(a),
    t = $(B6(e)),
    i = A6(e, {
      onChange(n) {
        t.value = n;
      },
    });
  return j0(() => i()), l0(t);
}
function O6(a = {}) {
  const { mutation: e } = a,
    t = k0(a),
    i = E6(t),
    { mutate: n, mutateAsync: l, ...m } = z0({ ...e, ...i });
  return {
    ...m,
    chains: L6({ config: t }),
    switchChain: n,
    switchChainAsync: l,
  };
}
async function D6(a, e) {
  const { connector: t, ...i } = e,
    n = await W0(a, { connector: t });
  return P0(n, x6, "watchAsset")(i);
}
const R6 = { class: "bc-shadow-card" },
  U6 = S({
    __name: "BcShadowCard",
    props: {
      shadowColor: { default: "var(--bc-shadowColor)" },
      cardWidth: { default: "352px" },
      cardMaxHeight: {},
      overflowY: { default: "auto" },
    },
    setup(a) {
      P((l) => ({
        b66b8dba: t.value,
        db42a8d4: i.value,
        "728b9d7b": n.value,
        "74144b97": l.overflowY,
      }));
      const e = a,
        t = p(() => e.shadowColor),
        i = p(() => e.cardWidth),
        n = p(() => e.cardMaxHeight);
      return (l, m) => (
        u(), v("div", R6, [M(l.$slots, "default", {}, void 0, !0)])
      );
    },
  }),
  F6 = I(U6, [["__scopeId", "data-v-fcd8a329"]]),
  V6 = ["src"],
  z6 = S({
    __name: "BcUserImage",
    props: {
      size: { default: "32px" },
      imageSrc: {},
      moreCount: {},
      fontSize: { default: "16px" },
      isDark: { type: Boolean, default: !1 },
    },
    setup(a) {
      const e = a,
        t = p(() => ({
          width: N(e.size),
          height: N(e.size),
          borderRadius: N(e.size),
        })),
        i = p(() => ({ fontSize: N(e.fontSize) })),
        n = p(() =>
          e.imageSrc
            ? e.imageSrc
            : e.isDark
            ? "https://globalstatic.xangle.io/images/default/unknown-dark.png"
            : "https://globalstatic.xangle.io/images/default/unknown-light.png"
        );
      return (l, m) => (
        u(),
        v(
          "div",
          { class: "bc-user-image", style: m0(t.value) },
          [
            l.moreCount
              ? (u(),
                v(
                  "div",
                  { key: 1, class: "more-user", style: m0(i.value) },
                  [y("span", null, "+" + E(l.moreCount), 1)],
                  4
                ))
              : (u(),
                v(
                  "img",
                  { key: 0, src: n.value, alt: "user-image", class: "image" },
                  null,
                  8,
                  V6
                )),
          ],
          4
        )
      );
    },
  }),
  H6 = I(z6, [["__scopeId", "data-v-feabebf9"]]),
  N6 = { class: "label-container flex flex-col gap-1" },
  W6 = {
    key: 0,
    class: "label-wrapper flex justify-between self-stretch text-3e",
  },
  P6 = { class: "font-bold" },
  q6 = { key: 0, class: "text-right text-dark/40" },
  I0 = S({
    __name: "BcLabelWrapper",
    props: { value: {}, label: {}, maxCounter: {} },
    setup(a) {
      return (e, t) => (
        u(),
        v("div", N6, [
          e.label || e.maxCounter
            ? (u(),
              v("div", W6, [
                y("span", P6, E(e.label), 1),
                e.maxCounter
                  ? (u(),
                    v(
                      "span",
                      q6,
                      E(`(${e.value ? e.value.length : 0}/${e.maxCounter})`),
                      1
                    ))
                  : k("", !0),
              ]))
            : k("", !0),
          M(e.$slots, "default"),
        ])
      );
    },
  }),
  c0 = (a) => {
    const e = K0(a);
    if (!e)
      throw new Error(
        `부모 컴포넌트에 해당 key:${a.toString()}값을 사용하는 provide가 존재하지 않습니다.`
      );
    return e;
  },
  X = "dropdownProvider",
  G6 = { class: "text-3e" },
  j6 = S({
    __name: "ValidationMessage",
    props: {
      message: {},
      state: { default: null },
      messageIcon: { default: "warning" },
    },
    setup(a) {
      const e = a,
        t = p(() => {
          switch (e.state) {
            case "success":
              return "text-green";
            case "fail":
              return "text-red";
            default:
              return "text-dark/40";
          }
        }),
        i = p(() => {
          switch (e.state) {
            case "success":
              return "green";
            case "fail":
              return "red";
            default:
              return "dark";
          }
        });
      return (n, l) =>
        n.messageIcon && n.message
          ? (u(),
            v(
              "div",
              { key: 0, class: F(["validation-message-container", t.value]) },
              [
                n.messageIcon
                  ? (u(),
                    T(
                      L,
                      { key: 0, icon: n.messageIcon, color: i.value, svg: "" },
                      null,
                      8,
                      ["icon", "color"]
                    ))
                  : k("", !0),
                y("span", G6, E(n.message), 1),
              ],
              2
            ))
          : k("", !0);
    },
  }),
  B0 = I(j6, [["__scopeId", "data-v-f72aeae1"]]),
  K6 = { class: "bc-input-container" },
  Y6 = S({
    __name: "BcInput",
    props: {
      modelValue: {},
      disabled: { type: Boolean },
      placeholder: {},
      label: {},
      leftIcon: {},
      rightIcon: {},
      clearButton: { type: Boolean },
      maxCounter: {},
      type: { default: "text" },
      readonly: { type: Boolean },
      message: {},
      messageIcon: { default: "warning" },
      state: { default: null },
      ellipsis: { type: Boolean },
      dropdown: { type: Boolean },
      isPrefix: { type: Boolean },
      isSuffix: { type: Boolean },
      mask: {},
      name: {},
      debounce: { default: 0 },
    },
    emits: [
      "update:modelValue",
      "change",
      "focusin",
      "focusout",
      "input",
      "keyup",
      "mouseleave",
      "mousemove",
      "onLeftIconClick",
      "onRightIconClick",
    ],
    setup(a, { emit: e }) {
      const t = a,
        i = $(null),
        n = e,
        l = b0(t, "modelValue"),
        m = p(() => (t.dropdown ? "dropdown" : t.type));
      function r() {
        n("update:modelValue", "");
      }
      return (d, b) => (
        u(),
        v("div", K6, [
          g(
            I0,
            {
              label: d.label,
              value: d.modelValue,
              "max-counter": d.maxCounter,
            },
            {
              default: _(() => [
                g(
                  r6,
                  {
                    ref_key: "inputEl",
                    ref: i,
                    type: m.value,
                    mask: d.mask,
                    modelValue: c(l),
                    "onUpdate:modelValue":
                      b[2] || (b[2] = (o) => (Z(l) ? (l.value = o) : null)),
                    onChange: b[3] || (b[3] = (o) => d.$emit("change", o)),
                    onFocusin: b[4] || (b[4] = (o) => d.$emit("focusin", o)),
                    onFocusout: b[5] || (b[5] = (o) => d.$emit("focusout", o)),
                    onKeyup: b[6] || (b[6] = (o) => d.$emit("keyup", o)),
                    onMouseleave:
                      b[7] || (b[7] = (o) => d.$emit("mouseleave", o)),
                    onMousemove:
                      b[8] || (b[8] = (o) => d.$emit("mousemove", o)),
                    placeholder: d.placeholder,
                    disabled: d.disabled,
                    maxlength: d.maxCounter,
                    readonly:
                      ("readonly" in d ? d.readonly : c(l0)) || d.dropdown,
                    name: d.name,
                    state: d.state,
                    debounce: d.debounce,
                  },
                  {
                    prefix: _(() => [
                      d.leftIcon
                        ? (u(),
                          T(
                            L,
                            {
                              key: 0,
                              class: "min-w-[24px]",
                              icon: d.leftIcon,
                              svg: "",
                              onClick:
                                b[0] || (b[0] = (o) => n("onLeftIconClick")),
                            },
                            null,
                            8,
                            ["icon"]
                          ))
                        : k("", !0),
                      M(d.$slots, "prefix", {}, void 0, !0),
                    ]),
                    suffix: _(() => [
                      d.rightIcon
                        ? (u(),
                          T(
                            L,
                            {
                              key: 0,
                              class: "min-w-[24px]",
                              icon: d.rightIcon,
                              svg: "",
                              onClick:
                                b[1] || (b[1] = (o) => n("onRightIconClick")),
                            },
                            null,
                            8,
                            ["icon"]
                          ))
                        : k("", !0),
                      M(d.$slots, "suffix", {}, void 0, !0),
                      d.clearButton && d.modelValue && d.modelValue.length > 0
                        ? (u(),
                          T(L, {
                            key: 1,
                            class: "min-w-[24px]",
                            icon: "x",
                            onClick: r,
                            svg: "",
                          }))
                        : k("", !0),
                    ]),
                    _: 3,
                  },
                  8,
                  [
                    "type",
                    "mask",
                    "modelValue",
                    "placeholder",
                    "disabled",
                    "maxlength",
                    "readonly",
                    "name",
                    "state",
                    "debounce",
                  ]
                ),
              ]),
              _: 3,
            },
            8,
            ["label", "value", "max-counter"]
          ),
          g(
            B0,
            {
              message: d.message,
              state: d.state,
              "message-icon": d.messageIcon,
            },
            null,
            8,
            ["message", "state", "message-icon"]
          ),
        ])
      );
    },
  }),
  $0 = I(Y6, [["__scopeId", "data-v-47b80949"]]),
  t0 = [],
  Z6 = () => {
    const a = () => {
        var o;
        const i = document.body,
          { top: n, overflow: l, width: m, position: r } = i.style,
          d =
            window.scrollY ||
            ((o = document.documentElement) == null ? void 0 : o.scrollTop) ||
            i.scrollTop ||
            0,
          b = {
            scrollTop: d,
            style: { top: n, overflow: l, width: m, position: r },
          };
        t0.push(b),
          window.scrollTo(0, 0),
          (i.style.top = `-${d}px`),
          (i.style.overflow = "hidden"),
          (i.style.width = "100%"),
          (i.style.position = "fixed");
      },
      e = () => {
        const i = t0.pop();
        if (i && t0.length === 0) {
          const { scrollTop: n, style: l = {} } = i;
          for (const [m, r] of Object.entries(l)) {
            const d = document.body.style;
            d[m] = r ?? "";
          }
          window.scrollTo(0, n || 0);
        }
      };
    return {
      lockBodyScroll: a,
      initBodyScroll: e,
      onMountBodyScrollLock: (i) => {
        x0(() => {
          i && a();
        }),
          Y0(() => {
            i && e();
          });
      },
    };
  },
  Q6 = { class: "bottom-sheet" },
  J6 = S({
    __name: "BcBottomSheet",
    props: { isShow: { type: Boolean } },
    emits: ["onOverlayClick", "update:isShow"],
    setup(a, { emit: e }) {
      const t = a,
        i = e,
        { lockBodyScroll: n, initBodyScroll: l } = Z6();
      function m() {
        i("update:isShow", !1), i("onOverlayClick");
      }
      return (
        W(
          () => t.isShow,
          () => {
            t.isShow ? n() : l();
          }
        ),
        (r, d) => (
          u(),
          T(Z0, null, {
            default: _(() => [
              r.isShow
                ? (u(),
                  v(
                    "div",
                    {
                      key: 0,
                      class: "background-overlay",
                      onClick: Q0(m, ["self"]),
                    },
                    [y("div", Q6, [M(r.$slots, "default", {}, void 0, !0)])]
                  ))
                : k("", !0),
            ]),
            _: 3,
          })
        )
      );
    },
  }),
  X6 = I(J6, [["__scopeId", "data-v-eb886384"]]),
  e1 = {},
  a1 = { class: "bc-bottom-sheet-header-container" };
function t1(a, e) {
  return u(), v("div", a1);
}
const n1 = I(e1, [
    ["render", t1],
    ["__scopeId", "data-v-d100c7c6"],
  ]),
  s1 = { class: "bottom-sheet-inner" },
  o1 = { class: "bottom-sheet-inner-title-wrapper" },
  i1 = { class: "title" },
  d1 = { class: "bottom-sheet-inner-content-wrapper" },
  l1 = S({
    __name: "BcDropdownWrapper",
    props: {
      isShow: { type: Boolean },
      tooltipPosition: {},
      topMargin: {},
      leftMargin: {},
      zIndex: {},
      width: {},
      isUseMobileBottomSheet: { type: Boolean },
      bottomSheetTitle: {},
      bottomSheetHeight: {},
      useBottomSheetXButton: { type: Boolean },
      triggerType: { default: "click" },
      cardShadowColor: {},
      cardWidth: {},
      disabled: { type: Boolean },
      target: {},
      lockOutsideClick: { type: Boolean },
    },
    emits: ["update:isShow"],
    setup(a) {
      P((s) => ({ "2964ab00": o.value, "168b72df": i.value }));
      const { isMn: e } = m6(),
        t = a,
        i = p(() => t.bottomSheetHeight || "initial"),
        n = $(null),
        l = p(() => {
          if (!n.value) return "200px";
          const { top: s, height: h } = n.value.getBoundingClientRect(),
            f = window.innerHeight;
          return s > f * 0.8 ? void 0 : `${f - (s + h) - 16}px`;
        }),
        m = p(() => {
          if (t.cardWidth && t.cardWidth !== "100%") return N(t.cardWidth);
          if (!n.value) return "100%";
          const { width: s } = n.value.getBoundingClientRect();
          return `${s + 8}px`;
        }),
        r = b0(t, "isShow"),
        d = () => {
          r.value = !r.value;
        },
        b = () => {
          r.value = !1;
        },
        o = p(() => t.width);
      return (s, h) => (
        u(),
        v(
          "div",
          {
            class: "bc-dropdown-wrapper-container",
            ref_key: "dropdownWrapperEl",
            ref: n,
          },
          [
            s.isUseMobileBottomSheet && c(e)
              ? (u(),
                v(
                  r0,
                  { key: 0 },
                  [
                    y("div", { onClick: d }, [
                      M(s.$slots, "activator", { isShow: c(r) }, void 0, !0),
                    ]),
                    g(
                      X6,
                      {
                        "is-show": c(r),
                        "onUpdate:isShow":
                          h[0] || (h[0] = (f) => (Z(r) ? (r.value = f) : null)),
                        class: "bottom-sheet-wrapper",
                        onOnOverlayClick: b,
                      },
                      {
                        default: _(() => [
                          y("div", s1, [
                            g(n1),
                            y("div", o1, [
                              y("p", i1, E(s.bottomSheetTitle), 1),
                              s.useBottomSheetXButton
                                ? (u(),
                                  v(
                                    "div",
                                    {
                                      key: 0,
                                      class: "x-button-wrapper",
                                      onClick: b,
                                    },
                                    [g(L, { icon: "bc-x", size: "18px" })]
                                  ))
                                : k("", !0),
                            ]),
                            y("div", d1, [
                              M(s.$slots, "default", {}, void 0, !0),
                            ]),
                          ]),
                        ]),
                        _: 3,
                      },
                      8,
                      ["is-show"]
                    ),
                  ],
                  64
                ))
              : (u(),
                T(
                  y6,
                  {
                    key: 1,
                    "is-show": c(r),
                    "onUpdate:isShow":
                      h[1] || (h[1] = (f) => (Z(r) ? (r.value = f) : null)),
                    "is-use-mobile-bottom-sheet": s.isUseMobileBottomSheet,
                    "left-margin": s.leftMargin,
                    "tooltip-position": s.tooltipPosition,
                    "top-margin": s.topMargin,
                    "trigger-type": s.triggerType,
                    width: s.width,
                    "z-index": s.zIndex,
                    disabled: s.disabled,
                    target: s.target,
                    "lock-outside-click": s.lockOutsideClick,
                  },
                  {
                    activator: _(() => [
                      M(
                        s.$slots,
                        "activator",
                        { isShow: s.isShow },
                        void 0,
                        !0
                      ),
                    ]),
                    default: _(() => [
                      g(
                        F6,
                        {
                          "card-width": m.value,
                          "shadow-color": s.cardShadowColor,
                          "card-max-height": l.value,
                        },
                        {
                          default: _(() => [
                            M(s.$slots, "default", {}, void 0, !0),
                          ]),
                          _: 3,
                        },
                        8,
                        ["card-width", "shadow-color", "card-max-height"]
                      ),
                    ]),
                    _: 3,
                  },
                  8,
                  [
                    "is-show",
                    "is-use-mobile-bottom-sheet",
                    "left-margin",
                    "tooltip-position",
                    "top-margin",
                    "trigger-type",
                    "width",
                    "z-index",
                    "disabled",
                    "target",
                    "lock-outside-click",
                  ]
                )),
          ],
          512
        )
      );
    },
  }),
  r1 = I(l1, [["__scopeId", "data-v-0891708e"]]),
  b1 = ({ value: a, list: e }) => {
    const t = $(!1),
      i = { label: "", value: "" },
      n = p(() => {
        if (!e.value) return i;
        for (const l of e.value) {
          if (JSON.stringify(l.value) === JSON.stringify(a.value)) return l;
          if (l.subItems) {
            const m = l.subItems.find(
              (r) => JSON.stringify(r.value) === JSON.stringify(a.value)
            );
            if (m) return m;
          }
        }
        return i;
      });
    return (
      J0(X, { list: e, value: a, selectedItem: n, isShow: t }),
      { isShow: t, selectedItem: n }
    );
  },
  c1 = ["src"],
  u1 = S({
    __name: "BcDropdownInput",
    props: {
      placeholder: {},
      disabled: { type: Boolean },
      isEllipsis: { type: Boolean },
      width: {},
      state: {},
      loading: { type: Boolean },
      activeAllSelect: { type: Boolean },
      allSelectLabel: {},
      icon: {},
    },
    setup(a) {
      P((o) => ({ "67979f4f": r.value }));
      const e = a,
        { selectedItem: t, isShow: i } = c0(X),
        n = p(() => {
          if (!t.value.imageSrc)
            return t.value.iconName ? l(t.value.iconName) : e.icon;
        }),
        l = (o) => (o == null ? void 0 : o.replace("bc-", "")),
        m = p(() =>
          e.activeAllSelect
            ? t.value.value
              ? t.value.label || ""
              : e.allSelectLabel || ""
            : t.value.label || ""
        ),
        r = p(() => e.width);
      function d(o) {
        const s = o.target;
        s &&
          (s.src =
            "https://globalstatic.xangle.io/images/default/project-logo.png");
      }
      const b = p(
        () => "https://globalstatic.xangle.io/lottie/processing_thema.json"
      );
      return (o, s) => {
        var h, f;
        return (
          u(),
          T(
            $0,
            {
              class: F([
                "bc-dropdown-input-container",
                { "font-bold": !!m.value },
              ]),
              "model-value": m.value,
              placeholder: o.loading ? "" : o.placeholder,
              "left-icon": n.value,
              ellipsis: o.isEllipsis,
              disabled: o.disabled,
              "is-prefix": !!((h = c(t)) != null && h.imageSrc) || !!o.icon,
              "is-suffix": !0,
              state: o.state,
              dropdown: "",
            },
            X0(
              {
                suffix: _(() => [
                  o.loading
                    ? (u(),
                      T(
                        h6,
                        { key: 0, width: r.value, path: b.value },
                        null,
                        8,
                        ["width", "path"]
                      ))
                    : (u(),
                      T(
                        L,
                        {
                          key: 1,
                          class: F([
                            "expend-icon min-w-[24px]",
                            c(i) ? "expend" : "contract",
                          ]),
                          color: "dark",
                          icon: "caret-down",
                        },
                        null,
                        8,
                        ["class"]
                      )),
                ]),
                _: 2,
              },
              [
                (f = c(t)) != null && f.imageSrc
                  ? {
                      name: "prefix",
                      fn: _(() => [
                        y(
                          "img",
                          {
                            src: c(t).imageSrc,
                            alt: "icon",
                            class: "image h-5 w-5 rounded-full object-cover",
                            onError: d,
                          },
                          null,
                          40,
                          c1
                        ),
                      ]),
                      key: "0",
                    }
                  : void 0,
              ]
            ),
            1032,
            [
              "class",
              "model-value",
              "placeholder",
              "left-icon",
              "ellipsis",
              "disabled",
              "is-prefix",
              "state",
            ]
          )
        );
      };
    },
  }),
  f1 = I(u1, [["__scopeId", "data-v-1eea454d"]]),
  p1 = { class: "item-wrapper" },
  m1 = { class: "text" },
  y1 = S({
    __name: "BcDropdownAllSelectItem",
    props: {
      padding: { default: "8px" },
      hoverColor: { default: "rgba(var(--bc-dark), var(--o01))" },
      minHeight: { default: "auto" },
      maxHeight: { default: "none" },
      borderRadius: { default: "4px" },
      fontSize: { default: "14px" },
      label: { default: "All" },
      value: {},
      minWidth: { default: "auto" },
      disabled: { type: Boolean, default: !1 },
    },
    setup(a) {
      P((f) => ({
        "6a11a219": t.value,
        e12cbbbe: n.value,
        "615e8bb3": l.value,
        "580a158c": d.value,
        "023fca54": m.value,
        "632f587f": i.value,
        80540830: r.value,
      }));
      const e = a,
        t = p(() => e.padding),
        i = p(() => e.hoverColor),
        n = p(() => e.minHeight),
        l = p(() => e.maxHeight),
        m = p(() => e.borderRadius),
        r = p(() => e.fontSize),
        d = p(() => e.minWidth),
        { value: b, selectedItem: o } = c0(X),
        s = () => {
          b.value = "";
        },
        h = p(() => o.value.label === "");
      return (f, D) => (
        u(),
        v(
          "div",
          {
            class: F([
              "bc-dropdown-menu-item-container",
              { disabled: f.disabled },
              { selected: h.value },
            ]),
            onClick: s,
          },
          [y("div", p1, [y("span", m1, E(f.label), 1)])],
          2
        )
      );
    },
  }),
  h1 = I(y1, [["__scopeId", "data-v-26403258"]]),
  g1 = { class: "item-wrapper" },
  v1 = { key: 0, class: "image-wrapper" },
  w1 = { class: "label-wrapper flex flex-col" },
  T1 = { class: "flex items-center gap-2" },
  k1 = { class: "text font-bold" },
  _1 = { key: 0, class: "sub-text" },
  C1 = { key: 0, class: "sub-text" },
  S1 = S({
    __name: "BcDropdownMenuItem",
    props: {
      label: {},
      value: {},
      imageSrc: {},
      userImageSrc: {},
      isUsingUserImage: { type: Boolean },
      imageWidth: { default: "auto" },
      iconName: {},
      subText: {},
      padding: { default: "8px" },
      hoverColor: { default: "rgba(var(--bc-dark), var(--o01))" },
      minHeight: { default: "auto" },
      maxHeight: { default: "none" },
      borderRadius: { default: "4px" },
      iconSize: { default: "16px" },
      fontSize: { default: "14px" },
      isDepth: { type: Boolean, default: !1 },
      disabled: { type: Boolean, default: !1 },
      isCategoryTitle: { type: Boolean },
      isDark: { type: Boolean, default: !1 },
      minWidth: {},
      svg: { type: Boolean },
      desc: {},
    },
    setup(a) {
      P((w) => ({
        "0147c774": t.value,
        "080375e4": l.value,
        "6419a2c0": m.value,
        "6c0ee0ff": s.value,
        b848166e: r.value,
        eda1d99c: n.value,
        "5a289c06": b.value,
        "242b6cd6": i.value,
        "584a714a": d.value,
      }));
      const e = a,
        t = p(() => e.padding),
        i = p(() => e.imageWidth),
        n = p(() => e.hoverColor),
        l = p(() => e.minHeight),
        m = p(() => e.maxHeight),
        r = p(() => e.borderRadius),
        d = p(() => e.fontSize),
        b = p(() => (e.isDepth ? "16px" : "")),
        o = p(() => e.isUsingUserImage || e.userImageSrc),
        s = p(() => e.minWidth),
        { value: h, selectedItem: f } = c0(X),
        D = () => {
          e.disabled || (h && (h.value = e.value));
        };
      return (w, z) => (
        u(),
        v(
          "div",
          {
            class: F([
              "bc-dropdown-menu-item-container",
              { disabled: w.disabled },
              { "category-title": w.isCategoryTitle },
              { selected: c(f) && w.value === c(f).value },
            ]),
            onClick: D,
          },
          [
            y("div", g1, [
              w.iconName || w.imageSrc || o.value
                ? (u(),
                  v("div", v1, [
                    w.iconName
                      ? (u(),
                        T(
                          L,
                          {
                            key: 0,
                            icon: w.iconName,
                            size: w.iconSize,
                            color:
                              c(f) && w.value === c(f).value ? "theme" : void 0,
                            class: "image-icon",
                          },
                          null,
                          8,
                          ["icon", "size", "color"]
                        ))
                      : k("", !0),
                    o.value
                      ? (u(),
                        T(
                          H6,
                          {
                            key: 1,
                            "image-src": w.userImageSrc,
                            size: w.iconSize,
                            "is-dark": w.isDark,
                          },
                          null,
                          8,
                          ["image-src", "size", "is-dark"]
                        ))
                      : k("", !0),
                    w.imageSrc
                      ? (u(),
                        T(
                          i6,
                          {
                            key: 2,
                            "image-src": w.imageSrc,
                            width: w.iconSize,
                          },
                          null,
                          8,
                          ["image-src", "width"]
                        ))
                      : k("", !0),
                  ]))
                : k("", !0),
              y("div", w1, [
                y("div", T1, [
                  y("span", k1, E(w.label), 1),
                  w.subText ? (u(), v("span", _1, E(w.subText), 1)) : k("", !0),
                ]),
                w.desc ? (u(), v("span", C1, E(w.desc), 1)) : k("", !0),
              ]),
            ]),
          ],
          2
        )
      );
    },
  }),
  x1 = I(S1, [["__scopeId", "data-v-a5c80fb8"]]),
  I1 = { class: "bc-dropdown-container flex flex-col gap-1" },
  B1 = { key: 0, class: "p-2" },
  $1 = S({
    __name: "BcDropdown",
    props: {
      modelValue: {},
      loading: { type: Boolean },
      list: {},
      label: {},
      placeholder: {},
      width: {},
      isUseMobileBottomSheet: { type: Boolean, default: !1 },
      tooltipWidth: {},
      disabled: { type: Boolean },
      message: {},
      messageIcon: { default: "warning" },
      state: { default: null },
      target: {},
      activeAllSelect: { type: Boolean, default: !1 },
      allSelectLabel: { default: "All" },
      search: { type: Boolean },
      searchPlaceholder: {},
      icon: {},
      dropdownOptions: {},
    },
    emits: ["getSelectedItem", "update:modelValue", "change"],
    setup(a, { emit: e }) {
      const t = e,
        i = a,
        n = b0(i, "modelValue"),
        { list: l } = e6(i),
        m = $(""),
        r = p(() => {
          const s = m.value.toLowerCase();
          return m.value === ""
            ? l.value
            : l.value.filter((h) => {
                var z, q;
                const f = h.label.toLowerCase().includes(s),
                  D =
                    ((z = h.subText) == null
                      ? void 0
                      : z.toLowerCase().includes(s)) || !1,
                  w =
                    ((q = h.desc) == null
                      ? void 0
                      : q.toLowerCase().includes(s)) || !1;
                return f || D || w;
              });
        }),
        { isShow: d, selectedItem: b } = b1({ list: l, value: n }),
        o = () => {
          (d.value = !1),
            setTimeout(() => {
              d.value = !1;
            }, 50);
        };
      return (
        W(n, () => {
          t("getSelectedItem", b.value), t("change", b.value);
        }),
        (s, h) => (
          u(),
          v("div", I1, [
            g(
              I0,
              { label: s.label },
              {
                default: _(() => [
                  g(
                    r1,
                    a6(
                      {
                        isShow: c(d),
                        "onUpdate:isShow":
                          h[1] || (h[1] = (f) => (Z(d) ? (d.value = f) : null)),
                        "is-use-mobile-bottom-sheet": s.isUseMobileBottomSheet,
                        width: s.width,
                      },
                      s.dropdownOptions,
                      {
                        "tooltip-width": s.tooltipWidth,
                        disabled: s.disabled,
                        target: s.target,
                        "lock-outside-click": "",
                      }
                    ),
                    {
                      activator: _(() => [
                        M(s.$slots, "activator", { isShow: c(d) }, () => [
                          g(
                            f1,
                            {
                              width: s.width,
                              "is-ellipsis": !!s.width,
                              placeholder: s.placeholder,
                              state: s.state,
                              loading: s.loading,
                              disabled: s.disabled,
                              "all-select-label": s.allSelectLabel,
                              "active-all-select": s.activeAllSelect,
                              icon: s.icon,
                            },
                            null,
                            8,
                            [
                              "width",
                              "is-ellipsis",
                              "placeholder",
                              "state",
                              "loading",
                              "disabled",
                              "all-select-label",
                              "active-all-select",
                              "icon",
                            ]
                          ),
                        ]),
                      ]),
                      default: _(() => [
                        g(
                          c(d6),
                          { onTrigger: o },
                          {
                            default: _(() => [
                              s.search
                                ? (u(),
                                  v("div", B1, [
                                    g(
                                      $0,
                                      {
                                        modelValue: m.value,
                                        "onUpdate:modelValue":
                                          h[0] || (h[0] = (f) => (m.value = f)),
                                        "left-icon": "search",
                                        placeholder: s.searchPlaceholder,
                                      },
                                      null,
                                      8,
                                      ["modelValue", "placeholder"]
                                    ),
                                  ]))
                                : k("", !0),
                            ]),
                            _: 1,
                          }
                        ),
                        M(s.$slots, "default", { list: r.value }, () => [
                          s.activeAllSelect
                            ? (u(),
                              T(
                                h1,
                                {
                                  key: 0,
                                  label: s.allSelectLabel,
                                  value: "",
                                  "min-width": s.width,
                                },
                                null,
                                8,
                                ["label", "min-width"]
                              ))
                            : k("", !0),
                          g(
                            c(l6),
                            {
                              options: { itemHeight: 37 },
                              list: r.value,
                              height: "100%",
                            },
                            {
                              default: _((f) => [
                                (u(),
                                T(
                                  x1,
                                  {
                                    key: f.data.value,
                                    desc: f.data.desc,
                                    disabled: f.data.disabled,
                                    "icon-name": f.data.iconName,
                                    "image-src": f.data.imageSrc,
                                    "sub-text": f.data.subText,
                                    label: f.data.label,
                                    value: f.data.value,
                                    "min-width": s.width,
                                  },
                                  null,
                                  8,
                                  [
                                    "desc",
                                    "disabled",
                                    "icon-name",
                                    "image-src",
                                    "sub-text",
                                    "label",
                                    "value",
                                    "min-width",
                                  ]
                                )),
                              ]),
                              _: 1,
                            },
                            8,
                            ["list"]
                          ),
                        ]),
                      ]),
                      _: 3,
                    },
                    16,
                    [
                      "isShow",
                      "is-use-mobile-bottom-sheet",
                      "width",
                      "tooltip-width",
                      "disabled",
                      "target",
                    ]
                  ),
                ]),
                _: 3,
              },
              8,
              ["label"]
            ),
            g(
              B0,
              {
                message: s.message,
                state: s.state,
                "message-icon": s.messageIcon,
              },
              null,
              8,
              ["message", "state", "message-icon"]
            ),
          ])
        )
      );
    },
  }),
  g0 = "hcaptcha-api-script-id",
  M0 = "_hcaptchaOnLoad";
let o0, E0;
const n0 = new Promise((a, e) => {
  (o0 = a), (E0 = e);
});
function M1(a) {
  if (window.hcaptcha) return o0(), n0;
  if (document.getElementById(g0)) return n0;
  window[M0] = o0;
  const e = E1(a),
    t = document.createElement("script");
  return (
    (t.id = g0),
    (t.src = e),
    (t.async = !0),
    (t.defer = !0),
    (t.onerror = (i) => {
      console.error("Failed to load api: " + e, i), E0("Failed to load api.js");
    }),
    document.head.appendChild(t),
    n0
  );
}
function E1(a) {
  let e = a.apiEndpoint;
  return (
    (e = A(e, "render", "explicit")),
    (e = A(e, "onload", M0)),
    (e = A(e, "recaptchacompat", a.reCaptchaCompat === !1 ? "off" : null)),
    (e = A(e, "hl", a.language)),
    (e = A(e, "sentry", a.sentry)),
    (e = A(e, "custom", a.custom)),
    (e = A(e, "endpoint", a.endpoint)),
    (e = A(e, "assethost", a.assethost)),
    (e = A(e, "imghost", a.imghost)),
    (e = A(e, "reportapi", a.reportapi)),
    e
  );
}
function A(a, e, t) {
  if (t != null) {
    const i = a.includes("?") ? "&" : "?";
    return a + i + e + "=" + encodeURIComponent(t);
  }
  return a;
}
var A1 = (a, e) => {
  for (const [t, i] of e) a[t] = i;
  return a;
};
const L1 = {
    name: "VueHcaptcha",
    props: {
      sitekey: { type: String, required: !0 },
      theme: { type: String, default: void 0 },
      size: { type: String, default: void 0 },
      tabindex: { type: String, default: void 0 },
      language: { type: String, default: void 0 },
      reCaptchaCompat: { type: Boolean, default: !0 },
      challengeContainer: { type: String, default: void 0 },
      rqdata: { type: String, default: void 0 },
      sentry: { type: Boolean, default: !0 },
      custom: { type: Boolean, default: void 0 },
      apiEndpoint: { type: String, default: "https://hcaptcha.com/1/api.js" },
      endpoint: { type: String, default: void 0 },
      reportapi: { type: String, default: void 0 },
      assethost: { type: String, default: void 0 },
      imghost: { type: String, default: void 0 },
    },
    data: () => ({ widgetId: null, hcaptcha: null, renderedCb: null }),
    mounted() {
      return M1(this.$props).then(this.onApiLoaded).catch(this.onError);
    },
    unmounted() {
      this.teardown();
    },
    destroyed() {
      this.teardown();
    },
    methods: {
      teardown() {
        this.widgetId &&
          (this.hcaptcha.reset(this.widgetId),
          this.hcaptcha.remove(this.widgetId));
      },
      onApiLoaded() {
        this.hcaptcha = window.hcaptcha;
        const a = {
          sitekey: this.sitekey,
          theme: this.theme,
          size: this.size,
          tabindex: this.tabindex,
          callback: this.onVerify,
          "expired-callback": this.onExpired,
          "chalexpired-callback": this.onChallengeExpired,
          "error-callback": this.onError,
          "open-callback": this.onOpen,
          "close-callback": this.onClose,
        };
        this.challengeContainer &&
          (a["challenge-container"] = this.challengeContainer),
          (this.widgetId = this.hcaptcha.render(this.$el, a)),
          this.rqdata &&
            this.hcaptcha.setData(this.widgetId, { rqdata: this.rqdata }),
          this.onRendered();
      },
      execute() {
        this.widgetId
          ? (this.hcaptcha.execute(this.widgetId), this.onExecuted())
          : (this.renderedCb = () => {
              (this.renderedCb = null), this.execute();
            });
      },
      executeAsync() {
        if (this.widgetId)
          return (
            this.onExecuted(),
            this.hcaptcha.execute(this.widgetId, { async: !0 })
          );
        let a;
        const e = new Promise((t) => {
          a = t;
        });
        return (
          (this.renderedCb = () => {
            (this.renderedCb = null), a();
          }),
          e.then(this.executeAsync)
        );
      },
      reset() {
        this.widgetId
          ? (this.hcaptcha.reset(this.widgetId), this.onReset())
          : this.$emit(
              "error",
              "Element is not rendered yet and thus cannot reset it. Wait for `rendered` event to safely call reset."
            );
      },
      onRendered() {
        this.$emit("rendered"), this.renderedCb && this.renderedCb();
      },
      onExecuted() {
        this.$emit("executed");
      },
      onReset() {
        this.$emit("reset");
      },
      onError(a) {
        this.$emit("error", a), this.reset();
      },
      onVerify() {
        const a = this.hcaptcha.getResponse(this.widgetId),
          e = this.hcaptcha.getRespKey(this.widgetId);
        this.$emit("verify", a, e);
      },
      onExpired() {
        this.$emit("expired");
      },
      onChallengeExpired() {
        this.$emit("challengeExpired");
      },
      onOpen() {
        this.$emit("opened");
      },
      onClose() {
        this.$emit("closed");
      },
    },
  },
  O1 = { id: "hcap-script" };
function D1(a, e, t, i, n, l) {
  return u(), v("div", O1);
}
var R1 = A1(L1, [["render", D1]]);
const J = (a) => {
    var t;
    const e = d0();
    return !e.query || !Object.keys(e.query).length || !e.query[a]
      ? ""
      : Array.isArray(e.query[a])
      ? String(((t = e.query[a]) == null ? void 0 : t[0]) ?? "")
      : e.query[a]
      ? String(e.query[a])
      : "";
  },
  U1 = {
    _format: "hh-sol-artifact-1",
    contractName: "BTC",
    sourceName: "contracts/faucet/BTC.sol",
    abi: [
      { inputs: [], stateMutability: "nonpayable", type: "constructor" },
      {
        anonymous: !1,
        inputs: [
          {
            indexed: !0,
            internalType: "address",
            name: "owner",
            type: "address",
          },
          {
            indexed: !0,
            internalType: "address",
            name: "spender",
            type: "address",
          },
          {
            indexed: !1,
            internalType: "uint256",
            name: "value",
            type: "uint256",
          },
        ],
        name: "Approval",
        type: "event",
      },
      {
        anonymous: !1,
        inputs: [
          {
            indexed: !0,
            internalType: "address",
            name: "from",
            type: "address",
          },
          { indexed: !0, internalType: "address", name: "to", type: "address" },
          {
            indexed: !1,
            internalType: "uint256",
            name: "value",
            type: "uint256",
          },
        ],
        name: "Transfer",
        type: "event",
      },
      {
        inputs: [
          { internalType: "address", name: "owner", type: "address" },
          { internalType: "address", name: "spender", type: "address" },
        ],
        name: "allowance",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "approve",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ internalType: "address", name: "account", type: "address" }],
        name: "balanceOf",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "decimals",
        outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "subtractedValue", type: "uint256" },
        ],
        name: "decreaseAllowance",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "addedValue", type: "uint256" },
        ],
        name: "increaseAllowance",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ internalType: "address", name: "", type: "address" }],
        name: "lastMint",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "mint",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [],
        name: "name",
        outputs: [{ internalType: "string", name: "", type: "string" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "symbol",
        outputs: [{ internalType: "string", name: "", type: "string" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "totalSupply",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "recipient", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "transfer",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "sender", type: "address" },
          { internalType: "address", name: "recipient", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "transferFrom",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
    ],
    bytecode:
      "0x60806040523480156200001157600080fd5b506040518060400160405280600381526020016242544360e81b8152506040518060400160405280600381526020016242544360e81b8152508160039080519060200190620000629291906200021c565b508051620000789060049060208401906200021c565b50506005805460ff1916601217905550620000a0336b033b2e3c9fd0803ce8000000620000a6565b620002c8565b6001600160a01b03821662000102576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b6200011060008383620001b5565b6200012c81600254620001ba60201b6200064d1790919060201c565b6002556001600160a01b038216600090815260208181526040909120546200015f9183906200064d620001ba821b17901c565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b505050565b60008282018381101562000215576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b828054600181600116156101000203166002900490600052602060002090601f0160209004810192826200025457600085556200029f565b82601f106200026f57805160ff19168380011785556200029f565b828001600101855582156200029f579182015b828111156200029f57825182559160200191906001019062000282565b50620002ad929150620002b1565b5090565b5b80821115620002ad5760008155600101620002b2565b610b9380620002d86000396000f3fe608060405234801561001057600080fd5b50600436106100bf5760003560e01c8063395093511161007c57806339509351146101f957806370a082311461022557806395d89b411461024b578063a457c2d714610253578063a9059cbb1461027f578063adc20b1c146102ab578063dd62ed3e146102d1576100bf565b806306fdde03146100c4578063095ea7b3146101415780631249c58b1461018157806318160ddd1461018b57806323b872dd146101a5578063313ce567146101db575b600080fd5b6100cc6102ff565b6040805160208082528351818301528351919283929083019185019080838360005b838110156101065781810151838201526020016100ee565b50505050905090810190601f1680156101335780820380516001836020036101000a031916815260200191505b509250505060405180910390f35b61016d6004803603604081101561015757600080fd5b506001600160a01b038135169060200135610395565b604080519115158252519081900360200190f35b6101896103b2565b005b610193610434565b60408051918252519081900360200190f35b61016d600480360360608110156101bb57600080fd5b506001600160a01b0381358116916020810135909116906040013561043a565b6101e36104c1565b6040805160ff9092168252519081900360200190f35b61016d6004803603604081101561020f57600080fd5b506001600160a01b0381351690602001356104ca565b6101936004803603602081101561023b57600080fd5b50356001600160a01b0316610518565b6100cc610533565b61016d6004803603604081101561026957600080fd5b506001600160a01b038135169060200135610594565b61016d6004803603604081101561029557600080fd5b506001600160a01b0381351690602001356105fc565b610193600480360360208110156102c157600080fd5b50356001600160a01b0316610610565b610193600480360360408110156102e757600080fd5b506001600160a01b0381358116916020013516610622565b60038054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b820191906000526020600020905b81548152906001019060200180831161036e57829003601f168201915b5050505050905090565b60006103a96103a26106ae565b84846106b2565b50600192915050565b33600090815260066020526040902054620151804291909103101561040e576040805162461bcd60e51b815260206004820152600d60248201526c5761697420323420686f75727360981b604482015290519081900360640190fd5b6104203367016345785d8a000061079e565b336000908152600660205260409020429055565b60025490565b600061044784848461088e565b6104b7846104536106ae565b6104b285604051806060016040528060288152602001610af1602891396001600160a01b038a166000908152600160205260408120906104916106ae565b6001600160a01b0316815260208101919091526040016000205491906109e9565b6106b2565b5060019392505050565b60055460ff1690565b60006103a96104d76106ae565b846104b285600160006104e86106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918c16815292529020549061064d565b6001600160a01b031660009081526020819052604090205490565b60048054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b60006103a96105a16106ae565b846104b285604051806060016040528060258152602001610b6260259139600160006105cb6106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918d168152925290205491906109e9565b60006103a96106096106ae565b848461088e565b60066020526000908152604090205481565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b6000828201838110156106a7576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b3390565b6001600160a01b0383166106f75760405162461bcd60e51b8152600401808060200182810382526024815260200180610b3e6024913960400191505060405180910390fd5b6001600160a01b03821661073c5760405162461bcd60e51b8152600401808060200182810382526022815260200180610aa96022913960400191505060405180910390fd5b6001600160a01b03808416600081815260016020908152604080832094871680845294825291829020859055815185815291517f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9259281900390910190a3505050565b6001600160a01b0382166107f9576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b61080560008383610a80565b600254610812908261064d565b6002556001600160a01b038216600090815260208190526040902054610838908261064d565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b6001600160a01b0383166108d35760405162461bcd60e51b8152600401808060200182810382526025815260200180610b196025913960400191505060405180910390fd5b6001600160a01b0382166109185760405162461bcd60e51b8152600401808060200182810382526023815260200180610a866023913960400191505060405180910390fd5b610923838383610a80565b61096081604051806060016040528060268152602001610acb602691396001600160a01b03861660009081526020819052604090205491906109e9565b6001600160a01b03808516600090815260208190526040808220939093559084168152205461098f908261064d565b6001600160a01b038084166000818152602081815260409182902094909455805185815290519193928716927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92918290030190a3505050565b60008184841115610a785760405162461bcd60e51b81526004018080602001828103825283818151815260200191508051906020019080838360005b83811015610a3d578181015183820152602001610a25565b50505050905090810190601f168015610a6a5780820380516001836020036101000a031916815260200191505b509250505060405180910390fd5b505050900390565b50505056fe45524332303a207472616e7366657220746f20746865207a65726f206164647265737345524332303a20617070726f766520746f20746865207a65726f206164647265737345524332303a207472616e7366657220616d6f756e7420657863656564732062616c616e636545524332303a207472616e7366657220616d6f756e74206578636565647320616c6c6f77616e636545524332303a207472616e736665722066726f6d20746865207a65726f206164647265737345524332303a20617070726f76652066726f6d20746865207a65726f206164647265737345524332303a2064656372656173656420616c6c6f77616e63652062656c6f77207a65726fa164736f6c6343000706000a",
    deployedBytecode:
      "0x608060405234801561001057600080fd5b50600436106100bf5760003560e01c8063395093511161007c57806339509351146101f957806370a082311461022557806395d89b411461024b578063a457c2d714610253578063a9059cbb1461027f578063adc20b1c146102ab578063dd62ed3e146102d1576100bf565b806306fdde03146100c4578063095ea7b3146101415780631249c58b1461018157806318160ddd1461018b57806323b872dd146101a5578063313ce567146101db575b600080fd5b6100cc6102ff565b6040805160208082528351818301528351919283929083019185019080838360005b838110156101065781810151838201526020016100ee565b50505050905090810190601f1680156101335780820380516001836020036101000a031916815260200191505b509250505060405180910390f35b61016d6004803603604081101561015757600080fd5b506001600160a01b038135169060200135610395565b604080519115158252519081900360200190f35b6101896103b2565b005b610193610434565b60408051918252519081900360200190f35b61016d600480360360608110156101bb57600080fd5b506001600160a01b0381358116916020810135909116906040013561043a565b6101e36104c1565b6040805160ff9092168252519081900360200190f35b61016d6004803603604081101561020f57600080fd5b506001600160a01b0381351690602001356104ca565b6101936004803603602081101561023b57600080fd5b50356001600160a01b0316610518565b6100cc610533565b61016d6004803603604081101561026957600080fd5b506001600160a01b038135169060200135610594565b61016d6004803603604081101561029557600080fd5b506001600160a01b0381351690602001356105fc565b610193600480360360208110156102c157600080fd5b50356001600160a01b0316610610565b610193600480360360408110156102e757600080fd5b506001600160a01b0381358116916020013516610622565b60038054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b820191906000526020600020905b81548152906001019060200180831161036e57829003601f168201915b5050505050905090565b60006103a96103a26106ae565b84846106b2565b50600192915050565b33600090815260066020526040902054620151804291909103101561040e576040805162461bcd60e51b815260206004820152600d60248201526c5761697420323420686f75727360981b604482015290519081900360640190fd5b6104203367016345785d8a000061079e565b336000908152600660205260409020429055565b60025490565b600061044784848461088e565b6104b7846104536106ae565b6104b285604051806060016040528060288152602001610af1602891396001600160a01b038a166000908152600160205260408120906104916106ae565b6001600160a01b0316815260208101919091526040016000205491906109e9565b6106b2565b5060019392505050565b60055460ff1690565b60006103a96104d76106ae565b846104b285600160006104e86106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918c16815292529020549061064d565b6001600160a01b031660009081526020819052604090205490565b60048054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b60006103a96105a16106ae565b846104b285604051806060016040528060258152602001610b6260259139600160006105cb6106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918d168152925290205491906109e9565b60006103a96106096106ae565b848461088e565b60066020526000908152604090205481565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b6000828201838110156106a7576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b3390565b6001600160a01b0383166106f75760405162461bcd60e51b8152600401808060200182810382526024815260200180610b3e6024913960400191505060405180910390fd5b6001600160a01b03821661073c5760405162461bcd60e51b8152600401808060200182810382526022815260200180610aa96022913960400191505060405180910390fd5b6001600160a01b03808416600081815260016020908152604080832094871680845294825291829020859055815185815291517f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9259281900390910190a3505050565b6001600160a01b0382166107f9576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b61080560008383610a80565b600254610812908261064d565b6002556001600160a01b038216600090815260208190526040902054610838908261064d565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b6001600160a01b0383166108d35760405162461bcd60e51b8152600401808060200182810382526025815260200180610b196025913960400191505060405180910390fd5b6001600160a01b0382166109185760405162461bcd60e51b8152600401808060200182810382526023815260200180610a866023913960400191505060405180910390fd5b610923838383610a80565b61096081604051806060016040528060268152602001610acb602691396001600160a01b03861660009081526020819052604090205491906109e9565b6001600160a01b03808516600090815260208190526040808220939093559084168152205461098f908261064d565b6001600160a01b038084166000818152602081815260409182902094909455805185815290519193928716927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92918290030190a3505050565b60008184841115610a785760405162461bcd60e51b81526004018080602001828103825283818151815260200191508051906020019080838360005b83811015610a3d578181015183820152602001610a25565b50505050905090810190601f168015610a6a5780820380516001836020036101000a031916815260200191505b509250505060405180910390fd5b505050900390565b50505056fe45524332303a207472616e7366657220746f20746865207a65726f206164647265737345524332303a20617070726f766520746f20746865207a65726f206164647265737345524332303a207472616e7366657220616d6f756e7420657863656564732062616c616e636545524332303a207472616e7366657220616d6f756e74206578636565647320616c6c6f77616e636545524332303a207472616e736665722066726f6d20746865207a65726f206164647265737345524332303a20617070726f76652066726f6d20746865207a65726f206164647265737345524332303a2064656372656173656420616c6c6f77616e63652062656c6f77207a65726fa164736f6c6343000706000a",
    linkReferences: {},
    deployedLinkReferences: {},
  },
  F1 = {
    _format: "hh-sol-artifact-1",
    contractName: "ETH",
    sourceName: "contracts/faucet/ETH.sol",
    abi: [
      { inputs: [], stateMutability: "nonpayable", type: "constructor" },
      {
        anonymous: !1,
        inputs: [
          {
            indexed: !0,
            internalType: "address",
            name: "owner",
            type: "address",
          },
          {
            indexed: !0,
            internalType: "address",
            name: "spender",
            type: "address",
          },
          {
            indexed: !1,
            internalType: "uint256",
            name: "value",
            type: "uint256",
          },
        ],
        name: "Approval",
        type: "event",
      },
      {
        anonymous: !1,
        inputs: [
          {
            indexed: !0,
            internalType: "address",
            name: "from",
            type: "address",
          },
          { indexed: !0, internalType: "address", name: "to", type: "address" },
          {
            indexed: !1,
            internalType: "uint256",
            name: "value",
            type: "uint256",
          },
        ],
        name: "Transfer",
        type: "event",
      },
      {
        inputs: [
          { internalType: "address", name: "owner", type: "address" },
          { internalType: "address", name: "spender", type: "address" },
        ],
        name: "allowance",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "approve",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ internalType: "address", name: "account", type: "address" }],
        name: "balanceOf",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "decimals",
        outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "subtractedValue", type: "uint256" },
        ],
        name: "decreaseAllowance",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "addedValue", type: "uint256" },
        ],
        name: "increaseAllowance",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ internalType: "address", name: "", type: "address" }],
        name: "lastMint",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "mint",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [],
        name: "name",
        outputs: [{ internalType: "string", name: "", type: "string" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "symbol",
        outputs: [{ internalType: "string", name: "", type: "string" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "totalSupply",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "recipient", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "transfer",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "sender", type: "address" },
          { internalType: "address", name: "recipient", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "transferFrom",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
    ],
    bytecode:
      "0x60806040523480156200001157600080fd5b506040518060400160405280600381526020016208aa8960eb1b8152506040518060400160405280600381526020016208aa8960eb1b8152508160039080519060200190620000629291906200021c565b508051620000789060049060208401906200021c565b50506005805460ff1916601217905550620000a0336b204fce5e3e25026110000000620000a6565b620002c8565b6001600160a01b03821662000102576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b6200011060008383620001b5565b6200012c81600254620001ba60201b6200064d1790919060201c565b6002556001600160a01b038216600090815260208181526040909120546200015f9183906200064d620001ba821b17901c565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b505050565b60008282018381101562000215576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b828054600181600116156101000203166002900490600052602060002090601f0160209004810192826200025457600085556200029f565b82601f106200026f57805160ff19168380011785556200029f565b828001600101855582156200029f579182015b828111156200029f57825182559160200191906001019062000282565b50620002ad929150620002b1565b5090565b5b80821115620002ad5760008155600101620002b2565b610b9380620002d86000396000f3fe608060405234801561001057600080fd5b50600436106100bf5760003560e01c8063395093511161007c57806339509351146101f957806370a082311461022557806395d89b411461024b578063a457c2d714610253578063a9059cbb1461027f578063adc20b1c146102ab578063dd62ed3e146102d1576100bf565b806306fdde03146100c4578063095ea7b3146101415780631249c58b1461018157806318160ddd1461018b57806323b872dd146101a5578063313ce567146101db575b600080fd5b6100cc6102ff565b6040805160208082528351818301528351919283929083019185019080838360005b838110156101065781810151838201526020016100ee565b50505050905090810190601f1680156101335780820380516001836020036101000a031916815260200191505b509250505060405180910390f35b61016d6004803603604081101561015757600080fd5b506001600160a01b038135169060200135610395565b604080519115158252519081900360200190f35b6101896103b2565b005b610193610434565b60408051918252519081900360200190f35b61016d600480360360608110156101bb57600080fd5b506001600160a01b0381358116916020810135909116906040013561043a565b6101e36104c1565b6040805160ff9092168252519081900360200190f35b61016d6004803603604081101561020f57600080fd5b506001600160a01b0381351690602001356104ca565b6101936004803603602081101561023b57600080fd5b50356001600160a01b0316610518565b6100cc610533565b61016d6004803603604081101561026957600080fd5b506001600160a01b038135169060200135610594565b61016d6004803603604081101561029557600080fd5b506001600160a01b0381351690602001356105fc565b610193600480360360208110156102c157600080fd5b50356001600160a01b0316610610565b610193600480360360408110156102e757600080fd5b506001600160a01b0381358116916020013516610622565b60038054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b820191906000526020600020905b81548152906001019060200180831161036e57829003601f168201915b5050505050905090565b60006103a96103a26106ae565b84846106b2565b50600192915050565b33600090815260066020526040902054620151804291909103101561040e576040805162461bcd60e51b815260206004820152600d60248201526c5761697420323420686f75727360981b604482015290519081900360640190fd5b61042033678ac7230489e8000061079e565b336000908152600660205260409020429055565b60025490565b600061044784848461088e565b6104b7846104536106ae565b6104b285604051806060016040528060288152602001610af1602891396001600160a01b038a166000908152600160205260408120906104916106ae565b6001600160a01b0316815260208101919091526040016000205491906109e9565b6106b2565b5060019392505050565b60055460ff1690565b60006103a96104d76106ae565b846104b285600160006104e86106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918c16815292529020549061064d565b6001600160a01b031660009081526020819052604090205490565b60048054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b60006103a96105a16106ae565b846104b285604051806060016040528060258152602001610b6260259139600160006105cb6106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918d168152925290205491906109e9565b60006103a96106096106ae565b848461088e565b60066020526000908152604090205481565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b6000828201838110156106a7576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b3390565b6001600160a01b0383166106f75760405162461bcd60e51b8152600401808060200182810382526024815260200180610b3e6024913960400191505060405180910390fd5b6001600160a01b03821661073c5760405162461bcd60e51b8152600401808060200182810382526022815260200180610aa96022913960400191505060405180910390fd5b6001600160a01b03808416600081815260016020908152604080832094871680845294825291829020859055815185815291517f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9259281900390910190a3505050565b6001600160a01b0382166107f9576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b61080560008383610a80565b600254610812908261064d565b6002556001600160a01b038216600090815260208190526040902054610838908261064d565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b6001600160a01b0383166108d35760405162461bcd60e51b8152600401808060200182810382526025815260200180610b196025913960400191505060405180910390fd5b6001600160a01b0382166109185760405162461bcd60e51b8152600401808060200182810382526023815260200180610a866023913960400191505060405180910390fd5b610923838383610a80565b61096081604051806060016040528060268152602001610acb602691396001600160a01b03861660009081526020819052604090205491906109e9565b6001600160a01b03808516600090815260208190526040808220939093559084168152205461098f908261064d565b6001600160a01b038084166000818152602081815260409182902094909455805185815290519193928716927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92918290030190a3505050565b60008184841115610a785760405162461bcd60e51b81526004018080602001828103825283818151815260200191508051906020019080838360005b83811015610a3d578181015183820152602001610a25565b50505050905090810190601f168015610a6a5780820380516001836020036101000a031916815260200191505b509250505060405180910390fd5b505050900390565b50505056fe45524332303a207472616e7366657220746f20746865207a65726f206164647265737345524332303a20617070726f766520746f20746865207a65726f206164647265737345524332303a207472616e7366657220616d6f756e7420657863656564732062616c616e636545524332303a207472616e7366657220616d6f756e74206578636565647320616c6c6f77616e636545524332303a207472616e736665722066726f6d20746865207a65726f206164647265737345524332303a20617070726f76652066726f6d20746865207a65726f206164647265737345524332303a2064656372656173656420616c6c6f77616e63652062656c6f77207a65726fa164736f6c6343000706000a",
    deployedBytecode:
      "0x608060405234801561001057600080fd5b50600436106100bf5760003560e01c8063395093511161007c57806339509351146101f957806370a082311461022557806395d89b411461024b578063a457c2d714610253578063a9059cbb1461027f578063adc20b1c146102ab578063dd62ed3e146102d1576100bf565b806306fdde03146100c4578063095ea7b3146101415780631249c58b1461018157806318160ddd1461018b57806323b872dd146101a5578063313ce567146101db575b600080fd5b6100cc6102ff565b6040805160208082528351818301528351919283929083019185019080838360005b838110156101065781810151838201526020016100ee565b50505050905090810190601f1680156101335780820380516001836020036101000a031916815260200191505b509250505060405180910390f35b61016d6004803603604081101561015757600080fd5b506001600160a01b038135169060200135610395565b604080519115158252519081900360200190f35b6101896103b2565b005b610193610434565b60408051918252519081900360200190f35b61016d600480360360608110156101bb57600080fd5b506001600160a01b0381358116916020810135909116906040013561043a565b6101e36104c1565b6040805160ff9092168252519081900360200190f35b61016d6004803603604081101561020f57600080fd5b506001600160a01b0381351690602001356104ca565b6101936004803603602081101561023b57600080fd5b50356001600160a01b0316610518565b6100cc610533565b61016d6004803603604081101561026957600080fd5b506001600160a01b038135169060200135610594565b61016d6004803603604081101561029557600080fd5b506001600160a01b0381351690602001356105fc565b610193600480360360208110156102c157600080fd5b50356001600160a01b0316610610565b610193600480360360408110156102e757600080fd5b506001600160a01b0381358116916020013516610622565b60038054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b820191906000526020600020905b81548152906001019060200180831161036e57829003601f168201915b5050505050905090565b60006103a96103a26106ae565b84846106b2565b50600192915050565b33600090815260066020526040902054620151804291909103101561040e576040805162461bcd60e51b815260206004820152600d60248201526c5761697420323420686f75727360981b604482015290519081900360640190fd5b61042033678ac7230489e8000061079e565b336000908152600660205260409020429055565b60025490565b600061044784848461088e565b6104b7846104536106ae565b6104b285604051806060016040528060288152602001610af1602891396001600160a01b038a166000908152600160205260408120906104916106ae565b6001600160a01b0316815260208101919091526040016000205491906109e9565b6106b2565b5060019392505050565b60055460ff1690565b60006103a96104d76106ae565b846104b285600160006104e86106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918c16815292529020549061064d565b6001600160a01b031660009081526020819052604090205490565b60048054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b60006103a96105a16106ae565b846104b285604051806060016040528060258152602001610b6260259139600160006105cb6106ae565b6001600160a01b03908116825260208083019390935260409182016000908120918d168152925290205491906109e9565b60006103a96106096106ae565b848461088e565b60066020526000908152604090205481565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b6000828201838110156106a7576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b3390565b6001600160a01b0383166106f75760405162461bcd60e51b8152600401808060200182810382526024815260200180610b3e6024913960400191505060405180910390fd5b6001600160a01b03821661073c5760405162461bcd60e51b8152600401808060200182810382526022815260200180610aa96022913960400191505060405180910390fd5b6001600160a01b03808416600081815260016020908152604080832094871680845294825291829020859055815185815291517f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9259281900390910190a3505050565b6001600160a01b0382166107f9576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b61080560008383610a80565b600254610812908261064d565b6002556001600160a01b038216600090815260208190526040902054610838908261064d565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b6001600160a01b0383166108d35760405162461bcd60e51b8152600401808060200182810382526025815260200180610b196025913960400191505060405180910390fd5b6001600160a01b0382166109185760405162461bcd60e51b8152600401808060200182810382526023815260200180610a866023913960400191505060405180910390fd5b610923838383610a80565b61096081604051806060016040528060268152602001610acb602691396001600160a01b03861660009081526020819052604090205491906109e9565b6001600160a01b03808516600090815260208190526040808220939093559084168152205461098f908261064d565b6001600160a01b038084166000818152602081815260409182902094909455805185815290519193928716927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92918290030190a3505050565b60008184841115610a785760405162461bcd60e51b81526004018080602001828103825283818151815260200191508051906020019080838360005b83811015610a3d578181015183820152602001610a25565b50505050905090810190601f168015610a6a5780820380516001836020036101000a031916815260200191505b509250505060405180910390fd5b505050900390565b50505056fe45524332303a207472616e7366657220746f20746865207a65726f206164647265737345524332303a20617070726f766520746f20746865207a65726f206164647265737345524332303a207472616e7366657220616d6f756e7420657863656564732062616c616e636545524332303a207472616e7366657220616d6f756e74206578636565647320616c6c6f77616e636545524332303a207472616e736665722066726f6d20746865207a65726f206164647265737345524332303a20617070726f76652066726f6d20746865207a65726f206164647265737345524332303a2064656372656173656420616c6c6f77616e63652062656c6f77207a65726fa164736f6c6343000706000a",
    linkReferences: {},
    deployedLinkReferences: {},
  },
  V1 = {
    _format: "hh-sol-artifact-1",
    contractName: "USDT",
    sourceName: "contracts/faucet/USDT.sol",
    abi: [
      { inputs: [], stateMutability: "nonpayable", type: "constructor" },
      {
        anonymous: !1,
        inputs: [
          {
            indexed: !0,
            internalType: "address",
            name: "owner",
            type: "address",
          },
          {
            indexed: !0,
            internalType: "address",
            name: "spender",
            type: "address",
          },
          {
            indexed: !1,
            internalType: "uint256",
            name: "value",
            type: "uint256",
          },
        ],
        name: "Approval",
        type: "event",
      },
      {
        anonymous: !1,
        inputs: [
          {
            indexed: !0,
            internalType: "address",
            name: "from",
            type: "address",
          },
          { indexed: !0, internalType: "address", name: "to", type: "address" },
          {
            indexed: !1,
            internalType: "uint256",
            name: "value",
            type: "uint256",
          },
        ],
        name: "Transfer",
        type: "event",
      },
      {
        inputs: [
          { internalType: "address", name: "owner", type: "address" },
          { internalType: "address", name: "spender", type: "address" },
        ],
        name: "allowance",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "approve",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ internalType: "address", name: "account", type: "address" }],
        name: "balanceOf",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "decimals",
        outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "subtractedValue", type: "uint256" },
        ],
        name: "decreaseAllowance",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "spender", type: "address" },
          { internalType: "uint256", name: "addedValue", type: "uint256" },
        ],
        name: "increaseAllowance",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [{ internalType: "address", name: "", type: "address" }],
        name: "lastMint",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "mint",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [],
        name: "name",
        outputs: [{ internalType: "string", name: "", type: "string" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "symbol",
        outputs: [{ internalType: "string", name: "", type: "string" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [],
        name: "totalSupply",
        outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "recipient", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "transfer",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
      {
        inputs: [
          { internalType: "address", name: "sender", type: "address" },
          { internalType: "address", name: "recipient", type: "address" },
          { internalType: "uint256", name: "amount", type: "uint256" },
        ],
        name: "transferFrom",
        outputs: [{ internalType: "bool", name: "", type: "bool" }],
        stateMutability: "nonpayable",
        type: "function",
      },
    ],
    bytecode:
      "0x60806040523480156200001157600080fd5b506040805180820182526004808252631554d11560e21b60208084018281528551808701909652928552840152815191929162000051916003916200020b565b508051620000679060049060208401906200020b565b50506005805460ff19166012179055506200008f336b033b2e3c9fd0803ce800000062000095565b620002b7565b6001600160a01b038216620000f1576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b620000ff60008383620001a4565b6200011b81600254620001a960201b6200064f1790919060201c565b6002556001600160a01b038216600090815260208181526040909120546200014e9183906200064f620001a9821b17901c565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b505050565b60008282018381101562000204576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b828054600181600116156101000203166002900490600052602060002090601f0160209004810192826200024357600085556200028e565b82601f106200025e57805160ff19168380011785556200028e565b828001600101855582156200028e579182015b828111156200028e57825182559160200191906001019062000271565b506200029c929150620002a0565b5090565b5b808211156200029c5760008155600101620002a1565b610b9580620002c76000396000f3fe608060405234801561001057600080fd5b50600436106100bf5760003560e01c8063395093511161007c57806339509351146101f957806370a082311461022557806395d89b411461024b578063a457c2d714610253578063a9059cbb1461027f578063adc20b1c146102ab578063dd62ed3e146102d1576100bf565b806306fdde03146100c4578063095ea7b3146101415780631249c58b1461018157806318160ddd1461018b57806323b872dd146101a5578063313ce567146101db575b600080fd5b6100cc6102ff565b6040805160208082528351818301528351919283929083019185019080838360005b838110156101065781810151838201526020016100ee565b50505050905090810190601f1680156101335780820380516001836020036101000a031916815260200191505b509250505060405180910390f35b61016d6004803603604081101561015757600080fd5b506001600160a01b038135169060200135610395565b604080519115158252519081900360200190f35b6101896103b2565b005b610193610436565b60408051918252519081900360200190f35b61016d600480360360608110156101bb57600080fd5b506001600160a01b0381358116916020810135909116906040013561043c565b6101e36104c3565b6040805160ff9092168252519081900360200190f35b61016d6004803603604081101561020f57600080fd5b506001600160a01b0381351690602001356104cc565b6101936004803603602081101561023b57600080fd5b50356001600160a01b031661051a565b6100cc610535565b61016d6004803603604081101561026957600080fd5b506001600160a01b038135169060200135610596565b61016d6004803603604081101561029557600080fd5b506001600160a01b0381351690602001356105fe565b610193600480360360208110156102c157600080fd5b50356001600160a01b0316610612565b610193600480360360408110156102e757600080fd5b506001600160a01b0381358116916020013516610624565b60038054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b820191906000526020600020905b81548152906001019060200180831161036e57829003601f168201915b5050505050905090565b60006103a96103a26106b0565b84846106b4565b50600192915050565b33600090815260066020526040902054620151804291909103101561040e576040805162461bcd60e51b815260206004820152600d60248201526c5761697420323420686f75727360981b604482015290519081900360640190fd5b6104223369021e19e0c9bab24000006107a0565b336000908152600660205260409020429055565b60025490565b6000610449848484610890565b6104b9846104556106b0565b6104b485604051806060016040528060288152602001610af3602891396001600160a01b038a166000908152600160205260408120906104936106b0565b6001600160a01b0316815260208101919091526040016000205491906109eb565b6106b4565b5060019392505050565b60055460ff1690565b60006103a96104d96106b0565b846104b485600160006104ea6106b0565b6001600160a01b03908116825260208083019390935260409182016000908120918c16815292529020549061064f565b6001600160a01b031660009081526020819052604090205490565b60048054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b60006103a96105a36106b0565b846104b485604051806060016040528060258152602001610b6460259139600160006105cd6106b0565b6001600160a01b03908116825260208083019390935260409182016000908120918d168152925290205491906109eb565b60006103a961060b6106b0565b8484610890565b60066020526000908152604090205481565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b6000828201838110156106a9576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b3390565b6001600160a01b0383166106f95760405162461bcd60e51b8152600401808060200182810382526024815260200180610b406024913960400191505060405180910390fd5b6001600160a01b03821661073e5760405162461bcd60e51b8152600401808060200182810382526022815260200180610aab6022913960400191505060405180910390fd5b6001600160a01b03808416600081815260016020908152604080832094871680845294825291829020859055815185815291517f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9259281900390910190a3505050565b6001600160a01b0382166107fb576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b61080760008383610a82565b600254610814908261064f565b6002556001600160a01b03821660009081526020819052604090205461083a908261064f565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b6001600160a01b0383166108d55760405162461bcd60e51b8152600401808060200182810382526025815260200180610b1b6025913960400191505060405180910390fd5b6001600160a01b03821661091a5760405162461bcd60e51b8152600401808060200182810382526023815260200180610a886023913960400191505060405180910390fd5b610925838383610a82565b61096281604051806060016040528060268152602001610acd602691396001600160a01b03861660009081526020819052604090205491906109eb565b6001600160a01b038085166000908152602081905260408082209390935590841681522054610991908261064f565b6001600160a01b038084166000818152602081815260409182902094909455805185815290519193928716927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92918290030190a3505050565b60008184841115610a7a5760405162461bcd60e51b81526004018080602001828103825283818151815260200191508051906020019080838360005b83811015610a3f578181015183820152602001610a27565b50505050905090810190601f168015610a6c5780820380516001836020036101000a031916815260200191505b509250505060405180910390fd5b505050900390565b50505056fe45524332303a207472616e7366657220746f20746865207a65726f206164647265737345524332303a20617070726f766520746f20746865207a65726f206164647265737345524332303a207472616e7366657220616d6f756e7420657863656564732062616c616e636545524332303a207472616e7366657220616d6f756e74206578636565647320616c6c6f77616e636545524332303a207472616e736665722066726f6d20746865207a65726f206164647265737345524332303a20617070726f76652066726f6d20746865207a65726f206164647265737345524332303a2064656372656173656420616c6c6f77616e63652062656c6f77207a65726fa164736f6c6343000706000a",
    deployedBytecode:
      "0x608060405234801561001057600080fd5b50600436106100bf5760003560e01c8063395093511161007c57806339509351146101f957806370a082311461022557806395d89b411461024b578063a457c2d714610253578063a9059cbb1461027f578063adc20b1c146102ab578063dd62ed3e146102d1576100bf565b806306fdde03146100c4578063095ea7b3146101415780631249c58b1461018157806318160ddd1461018b57806323b872dd146101a5578063313ce567146101db575b600080fd5b6100cc6102ff565b6040805160208082528351818301528351919283929083019185019080838360005b838110156101065781810151838201526020016100ee565b50505050905090810190601f1680156101335780820380516001836020036101000a031916815260200191505b509250505060405180910390f35b61016d6004803603604081101561015757600080fd5b506001600160a01b038135169060200135610395565b604080519115158252519081900360200190f35b6101896103b2565b005b610193610436565b60408051918252519081900360200190f35b61016d600480360360608110156101bb57600080fd5b506001600160a01b0381358116916020810135909116906040013561043c565b6101e36104c3565b6040805160ff9092168252519081900360200190f35b61016d6004803603604081101561020f57600080fd5b506001600160a01b0381351690602001356104cc565b6101936004803603602081101561023b57600080fd5b50356001600160a01b031661051a565b6100cc610535565b61016d6004803603604081101561026957600080fd5b506001600160a01b038135169060200135610596565b61016d6004803603604081101561029557600080fd5b506001600160a01b0381351690602001356105fe565b610193600480360360208110156102c157600080fd5b50356001600160a01b0316610612565b610193600480360360408110156102e757600080fd5b506001600160a01b0381358116916020013516610624565b60038054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b820191906000526020600020905b81548152906001019060200180831161036e57829003601f168201915b5050505050905090565b60006103a96103a26106b0565b84846106b4565b50600192915050565b33600090815260066020526040902054620151804291909103101561040e576040805162461bcd60e51b815260206004820152600d60248201526c5761697420323420686f75727360981b604482015290519081900360640190fd5b6104223369021e19e0c9bab24000006107a0565b336000908152600660205260409020429055565b60025490565b6000610449848484610890565b6104b9846104556106b0565b6104b485604051806060016040528060288152602001610af3602891396001600160a01b038a166000908152600160205260408120906104936106b0565b6001600160a01b0316815260208101919091526040016000205491906109eb565b6106b4565b5060019392505050565b60055460ff1690565b60006103a96104d96106b0565b846104b485600160006104ea6106b0565b6001600160a01b03908116825260208083019390935260409182016000908120918c16815292529020549061064f565b6001600160a01b031660009081526020819052604090205490565b60048054604080516020601f600260001961010060018816150201909516949094049384018190048102820181019092528281526060939092909183018282801561038b5780601f106103605761010080835404028352916020019161038b565b60006103a96105a36106b0565b846104b485604051806060016040528060258152602001610b6460259139600160006105cd6106b0565b6001600160a01b03908116825260208083019390935260409182016000908120918d168152925290205491906109eb565b60006103a961060b6106b0565b8484610890565b60066020526000908152604090205481565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b6000828201838110156106a9576040805162461bcd60e51b815260206004820152601b60248201527f536166654d6174683a206164646974696f6e206f766572666c6f770000000000604482015290519081900360640190fd5b9392505050565b3390565b6001600160a01b0383166106f95760405162461bcd60e51b8152600401808060200182810382526024815260200180610b406024913960400191505060405180910390fd5b6001600160a01b03821661073e5760405162461bcd60e51b8152600401808060200182810382526022815260200180610aab6022913960400191505060405180910390fd5b6001600160a01b03808416600081815260016020908152604080832094871680845294825291829020859055815185815291517f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9259281900390910190a3505050565b6001600160a01b0382166107fb576040805162461bcd60e51b815260206004820152601f60248201527f45524332303a206d696e7420746f20746865207a65726f206164647265737300604482015290519081900360640190fd5b61080760008383610a82565b600254610814908261064f565b6002556001600160a01b03821660009081526020819052604090205461083a908261064f565b6001600160a01b0383166000818152602081815260408083209490945583518581529351929391927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef9281900390910190a35050565b6001600160a01b0383166108d55760405162461bcd60e51b8152600401808060200182810382526025815260200180610b1b6025913960400191505060405180910390fd5b6001600160a01b03821661091a5760405162461bcd60e51b8152600401808060200182810382526023815260200180610a886023913960400191505060405180910390fd5b610925838383610a82565b61096281604051806060016040528060268152602001610acd602691396001600160a01b03861660009081526020819052604090205491906109eb565b6001600160a01b038085166000908152602081905260408082209390935590841681522054610991908261064f565b6001600160a01b038084166000818152602081815260409182902094909455805185815290519193928716927fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef92918290030190a3505050565b60008184841115610a7a5760405162461bcd60e51b81526004018080602001828103825283818151815260200191508051906020019080838360005b83811015610a3f578181015183820152602001610a27565b50505050905090810190601f168015610a6c5780820380516001836020036101000a031916815260200191505b509250505060405180910390fd5b505050900390565b50505056fe45524332303a207472616e7366657220746f20746865207a65726f206164647265737345524332303a20617070726f766520746f20746865207a65726f206164647265737345524332303a207472616e7366657220616d6f756e7420657863656564732062616c616e636545524332303a207472616e7366657220616d6f756e74206578636565647320616c6c6f77616e636545524332303a207472616e736665722066726f6d20746865207a65726f206164647265737345524332303a20617070726f76652066726f6d20746865207a65726f206164647265737345524332303a2064656372656173656420616c6c6f77616e63652062656c6f77207a65726fa164736f6c6343000706000a",
    linkReferences: {},
    deployedLinkReferences: {},
  },
  z1 = "faucet",
  H1 = [z1, "token", "list"],
  i0 = {
    useGetFaucetTokenList: () =>
      v6({
        queryKey: H1,
        queryFn: async () => {
          const t = [];
          return (
            (await w6.get(g6("token-list-v3.json"))).data
              .filter((n) => n.name !== "WA0GI")
              .forEach((n) => {
                t.push({
                  label: n.name,
                  value: new y0({
                    name: n.name,
                    symbol: n.name,
                    logoURI: n.logo,
                    chainId: Y.id,
                    address: n.address,
                    decimals: 18,
                    extensions: { bridgeInfo: {} },
                  }),
                  imageSrc: n.logo,
                });
              }),
            t.unshift({
              label: B.name,
              value: new y0({
                name: B.name,
                symbol: B.symbol,
                logoURI: B.logoURI,
                chainId: Y.id,
                address: "",
                decimals: B.decimals,
                extensions: { bridgeInfo: {} },
              }),
              imageSrc: B.logoURI,
            }),
            t
          );
        },
      }),
    useGetFaucet: async (a) => {
      var e, t, i;
      if (((e = a.token) == null ? void 0 : e.name) === B.name) {
        const n = J("oauth_token"),
          l = J("oauth_verifier");
        if (!n || !l)
          throw new Error(
            "Twitter authentication tokens not found. Please log in with Twitter again."
          );
        return (
          await $fetch(
            "https://992dkn4ph6.execute-api.us-west-1.amazonaws.com",
            {
              method: "POST",
              body: {
                address: a.address,
                hcaptchaToken: a.hcaptchaToken,
                oauth_token: n,
                oauth_verifier: l,
              },
            }
          )
        ).message;
      } else {
        let n;
        switch ((t = a.token) == null ? void 0 : t.name) {
          case "USDT":
            n = V1;
            break;
          case "BTC":
            n = U1;
            break;
          case "ETH":
            n = F1;
            break;
        }
        return await q0(p0.wagmiConfig, {
          address: (i = a.token) == null ? void 0 : i.address,
          abi: n == null ? void 0 : n.abi,
          functionName: "mint",
        });
      }
    },
    useAddTokenToWallet: async (a) =>
      await D6(p0.wagmiConfig, {
        type: "ERC20",
        options: {
          address: a.address,
          symbol: a.symbol,
          decimals: a.decimals,
          image: a.logoUrl,
        },
      }),
  },
  N1 = S({
    __name: "AddCustomTokenBtn",
    setup(a) {
      const { data: e } = b6.useGetTokenList(),
        t = $(!1),
        i = () => {
          !e.value ||
            t.value ||
            ((t.value = !0),
            e.value.forEach((n) => {
              i0.useAddTokenToWallet(n);
            }),
            setTimeout(() => {
              t.value = !1;
            }, 1500));
        };
      return (n, l) => (
        u(),
        v("div", { class: "add-custom-token-btn-container", onClick: i }, [
          c(t)
            ? (u(), T(T6, { key: 0, width: "24px", height: "24px" }))
            : (u(),
              v(
                r0,
                { key: 1 },
                [
                  g(K, {
                    class: "gradient-icon",
                    name: "generating_tokens",
                    size: "24",
                  }),
                  l[0] ||
                    (l[0] = y("p", { class: "btn-label" }, " Add Tokens ", -1)),
                ],
                64
              )),
        ])
      );
    },
  }),
  W1 = I(N1, [["__scopeId", "data-v-2418f394"]]),
  P1 = {
    class: "flex w-[30rem] max-w-full flex-col rounded-8e bg-absoluteWhite",
  },
  q1 = { class: "px-8 pb-4 pt-8 text-center font-bold" },
  G1 = { class: "flex justify-between gap-x-2 px-8 py-4" },
  v0 = S({
    __name: "ZgConfirmModal",
    props: {
      message: {},
      showCancelButton: { type: Boolean, default: !1 },
      headerText: {},
      confirmButtonText: {},
    },
    setup(a) {
      const e = a,
        { onDialogConfirm: t, onDialogCancel: i } = C0();
      return (n, l) => (
        u(),
        v("div", P1, [
          y("p", q1, E(e.message), 1),
          y("div", G1, [
            e.showCancelButton
              ? (u(),
                T(
                  Q,
                  {
                    key: 0,
                    onClick: c(i),
                    class: "w-full",
                    "bg-color": "primary",
                    "label-align": "center",
                    label: "Cancel",
                  },
                  null,
                  8,
                  ["onClick"]
                ))
              : k("", !0),
            g(
              Q,
              {
                onClick: c(t),
                class: "w-full",
                "bg-color": "primary",
                "label-align": "center",
                label: e.confirmButtonText || "Confirm",
              },
              null,
              8,
              ["onClick", "label"]
            ),
          ]),
        ])
      );
    },
  }),
  j1 = S({
    __name: "ConnectTestnetButton",
    props: { label: {}, wallet: {} },
    setup(a) {
      const { switchChain: e } = O6(),
        t = H0(),
        { isConnected: i } = _0(),
        { dialog: n } = C0(),
        l = p(() => {
          var b, o;
          return (
            i.value &&
            ((o = (b = t.connector) == null ? void 0 : b.value) == null
              ? void 0
              : o.name) === "MetaMask"
          );
        }),
        m = p(() => {
          var b;
          return ((b = t.chainId) == null ? void 0 : b.value) === Y.id;
        }),
        r = async () => {
          try {
            e({ chainId: Y.id });
          } catch (b) {
            console.error("error", b);
          }
        },
        d = () => {
          if (!l.value) {
            n({
              component: v0,
              componentProps: {
                message: "MetaMask not connected. Please connect to proceed.",
                showCancelButton: !1,
                confirmButtonText: "OK",
              },
            }).onDialogConfirm(() => {});
            return;
          }
          if (m.value) {
            n({
              component: v0,
              componentProps: {
                message: "0G Testnet is already added!",
                showCancelButton: !1,
                confirmButtonText: "OK",
              },
            }).onDialogConfirm(() => {});
            return;
          }
          r();
        };
      return (b, o) => {
        const s = w0;
        return (
          u(),
          v("div", { class: "metamask-btn zerog-transition", onClick: d }, [
            g(
              s,
              {
                src: c(s0)("metamask-icon.svg"),
                alt: "metamask-icon",
                width: "20",
                height: "20",
              },
              null,
              8,
              ["src"]
            ),
            o[0] ||
              (o[0] = y(
                "p",
                { class: "metamask-btn-label" },
                " Add 0G Testnet ",
                -1
              )),
          ])
        );
      };
    },
  }),
  K1 = I(j1, [["__scopeId", "data-v-f0aa678e"]]),
  A0 = () => {
    const a = G0();
    S0(), d0();
    const e = t6({
        isLoading: !1,
        isAuthenticated: !1,
        userInfo: null,
        error: null,
        qualification: null,
      }),
      t = async () => {
        try {
          (e.isLoading = !0), (e.error = null);
          const r = await $fetch(
            "https://992dkn4ph6.execute-api.us-west-1.amazonaws.com/request-token",
            {
              method: "POST",
              body: {
                domain:
                  a.public.serviceEnv === "production" ? "hub" : "hub-dev",
              },
            }
          );
          if (r != null && r.url) return r.url;
          throw new Error("Failed to get Twitter login URL");
        } catch (r) {
          return (
            console.error("Error requesting Twitter login URL:", r),
            (e.error = `Error code: ${e0.FAIL_TO_GET_AUTH_DOMAIN}`),
            null
          );
        } finally {
          e.isLoading = !1;
        }
      },
      i = async () => {
        const r = await t();
        r &&
          (sessionStorage.setItem(
            "twitter_auth_return_url",
            window.location.href
          ),
          (window.location.href = r));
      },
      n = async (r, d) => {
        try {
          (e.isLoading = !0), (e.error = null);
          const b = await $fetch(
            `https://992dkn4ph6.execute-api.us-west-1.amazonaws.com/user-x-profile?oauth_token=${r}&oauth_verifier=${d}`
          );
          if (!b)
            return (e.error = `Error code: ${e0.FAIL_TO_GET_USER_IFNO}`), !1;
          (e.userInfo = b), (e.isAuthenticated = !0);
          const o = h0.now(),
            s = h0.fromJSDate(new Date(b.created_at)),
            f =
              o.diff(s, "days").days >= b.min_creation_days &&
              b.following_count >= b.min_followers_count;
          return (e.qualification = f), !0;
        } catch (b) {
          return (
            console.error("Error fetching Twitter user info:", b),
            (e.error = `Error code: ${e0.FAIL_TO_GET_USER_IFNO}`),
            !1
          );
        } finally {
          e.isLoading = !1;
        }
      },
      l = async () => {
        const r = new URLSearchParams(window.location.search),
          d = r.get("oauth_token"),
          b = r.get("oauth_verifier");
        if (d && b) return await n(d, b);
      },
      m = () => {
        (e.isAuthenticated = !1),
          (e.userInfo = null),
          (e.error = null),
          (e.qualification = null);
      };
    return {
      state: l0(e),
      startTwitterLogin: i,
      handleTwitterCallback: l,
      logout: m,
    };
  },
  Y1 = S({
    __name: "TwitterLoginBtn",
    setup(a) {
      const { startTwitterLogin: e, state: t } = A0(),
        i = async () => {
          await e();
        };
      return (n, l) => (
        u(),
        T(
          Q,
          {
            class: "w-full !bg-default font-bold text-white",
            label: c(t).isLoading ? "Loading..." : "Login to Request",
            "label-align": "center",
            disabled: c(t).isLoading,
            onClick: i,
          },
          {
            prefix: _(() => [g(L, { icon: "social/twitter", color: "white" })]),
            _: 1,
          },
          8,
          ["label", "disabled"]
        )
      );
    },
  }),
  Z1 = {},
  Q1 = { class: "disable-container" };
function J1(a, e) {
  return (
    u(),
    v(
      "div",
      Q1,
      e[0] ||
        (e[0] = [
          y("p", { class: "text-5xl font-bold text-primary" }, " Notice ", -1),
          y("br", null, null, -1),
          y(
            "p",
            { class: "text-center text-lg" },
            " We are currently working on enabling Faucet and Swap functionalities on mobile. ",
            -1
          ),
          y("br", null, null, -1),
          y(
            "p",
            { class: "text-center text-lg" },
            " Until this is fully supported, please use the PC web browser. ",
            -1
          ),
        ])
    )
  );
}
const X1 = I(Z1, [
    ["render", J1],
    ["__scopeId", "data-v-28c18dac"],
  ]),
  ee = { class: "faucet-container" },
  ae = { class: "faucet-wrapper" },
  te = {
    class:
      "flex w-full flex-col items-center gap-8 px-8 mobile:gap-4 mobile:p-0",
  },
  ne = { class: "flex w-full items-center gap-1" },
  se = ["readonly"],
  oe = {
    class: "flex w-full flex-col items-center gap-4 mobile:gap-4 mobile:pt-4",
  },
  ie = ["innerHTML"],
  de = {
    class:
      "flex w-full items-center justify-between gap-2 mobile:flex-col-reverse",
  },
  le = {
    class:
      "mobile: flex w-full items-center justify-between gap-x-4 mobile:flex-col mobile:justify-center",
  },
  re = S({
    __name: "index",
    setup(a) {
      const e = /^0x[a-fA-F0-9]{40}$/,
        { address: t } = _0(),
        { pushTransaction: i } = c6(),
        { toast: n } = N0(),
        { data: l } = i0.useGetFaucetTokenList();
      S0(), d0();
      const { state: m, handleTwitterCallback: r } = A0(),
        d = p(() => !!J("oauth_token") || m.isAuthenticated),
        b = $(!1),
        o = $({ address: "", hcaptchaToken: "", token: void 0 }),
        s = $(!1),
        h = $(!1),
        f = $(""),
        D = p(() => "1230eb62-f50c-4da4-a736-da5c3c342e8e"),
        w = p(() => {
          var O;
          const C = o.value.address.length === 0,
            x = o.value.hcaptchaToken.length === 0,
            R =
              ((O = o.value.token) == null ? void 0 : O.name) === B.name &&
              !b.value;
          return C || x || R;
        }),
        z = p(() => {
          var C;
          if (h.value)
            return "Please enter a valid wallet address to receive the transaction.";
          switch ((C = o.value.token) == null ? void 0 : C.name) {
            case B.name:
              return d.value
                ? b.value
                  ? "You can earn 0G Token on the testnet every 24 hrs."
                  : "Only for accounts 30+ days old with 10+ followers"
                : "Log in with X to request OG Faucet.<br />(Only for accounts 30+ days old with 10+ followers)";
            case "USDT":
              return `You can earn ${G(
                o.value.token.name
              )} USDT on the testnet every 24 hrs.`;
            case "BTC":
              return `You can earn ${G(
                o.value.token.name
              )} BTC on the testnet every 24 hrs.`;
            case "ETH":
              return `You can earn ${G(
                o.value.token.name
              )} ETH on the testnet every 24 hrs.`;
            default:
              return "Log in with X to request OG Faucet. (Only for accounts 30+ days old with 10+ followers)";
          }
        }),
        q = p(() => navigator.userAgent.toLowerCase().includes("mobile")),
        u0 = p(() =>
          f.value ? `${f.value.slice(0, 6)}...${f.value.slice(-4)}` : ""
        ),
        f0 = () => {
          (s.value = !1), (h.value = !1), (f.value = "");
        },
        G = (C) => {
          switch (C) {
            case "USDT":
              return "10,000";
            case "BTC":
              return "0.1";
            case "ETH":
              return "10";
            default:
              return "";
          }
        },
        L0 = () => {
          window.open("https://discord.com/invite/0glabs", "_blank");
        },
        O0 = async () => {
          var C, x, V, R, H, O;
          if (!e.test(o.value.address)) {
            h.value = !0;
            return;
          }
          f0();
          try {
            (s.value = !0),
              (f.value = await i0.useGetFaucet(o.value)),
              ((C = o.value.token) == null ? void 0 : C.name) === B.name
                ? n == null ||
                  n({
                    component: u6,
                    props: {
                      propsModel: {
                        outputAmount: 0,
                        outputSymbol: B.symbol,
                        hash: f.value,
                      },
                    },
                  })
                : (n == null ||
                    n({
                      component: f6,
                      props: { type: "Faucet", hash: f.value },
                    }),
                  i({
                    type: "faucet",
                    hash: f.value,
                    args: {
                      outputAmount: G(
                        (x = o.value.token) == null ? void 0 : x.name
                      ),
                      outputSymbol:
                        (V = o.value.token) == null ? void 0 : V.symbol,
                    },
                  })),
              (s.value = !1);
          } catch (U) {
            console.log(U),
              (s.value = !1),
              n == null ||
                n({
                  component: p6,
                  props: {
                    message:
                      ((R = o.value.token) == null ? void 0 : R.name) === B.name
                        ? (O =
                            (H = U == null ? void 0 : U.response) == null
                              ? void 0
                              : H.data) == null
                          ? void 0
                          : O.message
                        : void 0,
                  },
                });
          }
        },
        D0 = (C) => {
          console.log("err :", C);
        },
        R0 = (C) => {
          o.value.hcaptchaToken = C;
        };
      return (
        W(
          () => o.value,
          () => {
            f0();
          },
          { deep: !0 }
        ),
        W(
          () => t.value,
          () => {
            t.value && (o.value.address = t.value);
          },
          { immediate: !0 }
        ),
        W(
          () => l.value,
          () => {
            var C;
            l.value &&
              (o.value.token =
                ((C = l.value.find((x) => x.value.name === J("token"))) == null
                  ? void 0
                  : C.value) || l.value[0].value);
          },
          { immediate: !0 }
        ),
        x0(async () => {
          (await r()) && (b.value = !0);
        }),
        _6({ title: "Faucet" }),
        (C, x) => {
          const V = w0,
            R = U0,
            H = F0;
          return (
            u(),
            T(C6, null, {
              default: _(() => {
                var O, U;
                return [
                  y("div", ee, [
                    g(
                      V,
                      {
                        class: "faucet-image",
                        src: c(s0)("faucet-background.png"),
                      },
                      null,
                      8,
                      ["src"]
                    ),
                    y("div", ae, [
                      g(
                        V,
                        { src: c(s0)("only-logo.png"), width: "64" },
                        null,
                        8,
                        ["src"]
                      ),
                      y("div", te, [
                        y("div", ne, [
                          y(
                            "div",
                            {
                              class: F([
                                "border-radius-gradient-32 flex min-w-0 grow items-center gap-x-1 rounded-full px-4 py-3 mobile:w-full",
                                {
                                  "bg-fail/5 text-fail": c(h),
                                  "pointer-events-none": c(s),
                                },
                              ]),
                            },
                            [
                              g(R, null, {
                                default: _(() => [
                                  n6(
                                    y(
                                      "input",
                                      {
                                        class:
                                          "z-[1] w-full bg-transparent text-sm font-bold placeholder:font-normal placeholder:text-default/40 read-only:opacity-20 read-only:outline-0 focus:outline-0",
                                        "onUpdate:modelValue":
                                          x[0] ||
                                          (x[0] = (j) => (c(o).address = j)),
                                        placeholder: "0xe7cb9963a4f5....",
                                        readonly: c(s),
                                      },
                                      null,
                                      8,
                                      se
                                    ),
                                    [[s6, c(o).address]]
                                  ),
                                  !c(s) && c(o).address
                                    ? (u(),
                                      T(K, {
                                        key: 0,
                                        class: "z-[1] ml-auto cursor-pointer",
                                        name: "clear",
                                        size: "16",
                                        onClick:
                                          x[1] ||
                                          (x[1] = (j) => (c(o).address = "")),
                                      }))
                                    : k("", !0),
                                ]),
                                _: 1,
                              }),
                            ],
                            2
                          ),
                          c(l)
                            ? (u(),
                              T(
                                c($1),
                                {
                                  key: 0,
                                  modelValue: c(o).token,
                                  "onUpdate:modelValue":
                                    x[2] || (x[2] = (j) => (c(o).token = j)),
                                  list: c(l),
                                  width: "120px",
                                },
                                null,
                                8,
                                ["modelValue", "list"]
                              ))
                            : k("", !0),
                        ]),
                        y("div", oe, [
                          ((O = c(o).token) == null ? void 0 : O.name) ===
                            c(B).name && !c(d)
                            ? (u(), T(Y1, { key: 0 }))
                            : (u(),
                              v(
                                r0,
                                { key: 1 },
                                [
                                  g(
                                    c(R1),
                                    {
                                      class: "max-w-full overflow-hidden",
                                      sitekey: c(D),
                                      onError: D0,
                                      onVerify: R0,
                                    },
                                    null,
                                    8,
                                    ["sitekey"]
                                  ),
                                  g(
                                    Q,
                                    {
                                      class: "request-btn",
                                      "is-loading": c(s),
                                      disabled: c(w),
                                      label: `Request ${
                                        (U = c(o).token) == null
                                          ? void 0
                                          : U.name
                                      }`,
                                      "label-align": "center",
                                      onClick: O0,
                                    },
                                    null,
                                    8,
                                    ["is-loading", "disabled", "label"]
                                  ),
                                ],
                                64
                              )),
                          y(
                            "div",
                            {
                              class: F([
                                "flex w-full flex-col items-center justify-center gap-2 rounded-4e bg-gray/10 p-4 text-center text-xs",
                                { "bg-fail/5 text-fail": c(h) },
                              ]),
                            },
                            [
                              y("p", { innerHTML: c(z) }, null, 8, ie),
                              c(u0)
                                ? (u(),
                                  T(
                                    H,
                                    {
                                      key: 0,
                                      class:
                                        "flex items-center gap-2 rounded-lg border border-solid border-gray/40 p-2",
                                      target: "_blank",
                                      to: c(S6).getTransactionDetailPage(c(f)),
                                    },
                                    {
                                      default: _(() => [
                                        o6(
                                          " View Transaction(" +
                                            E(c(u0)) +
                                            ") ",
                                          1
                                        ),
                                        g(c(L), {
                                          icon: "external-link",
                                          size: "20",
                                        }),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ["to"]
                                  ))
                                : k("", !0),
                            ],
                            2
                          ),
                          g(R, null, {
                            default: _(() => [
                              y("div", de, [
                                g(K1, {
                                  class: "w-1/2",
                                  label: "Add 0G Testnet to MetaMask",
                                }),
                                g(W1, { class: "w-1/2" }),
                              ]),
                            ]),
                            _: 1,
                          }),
                        ]),
                      ]),
                      y("div", le, [
                        x[3] ||
                          (x[3] = y(
                            "p",
                            { class: "text-sm text-dark/40" },
                            " Do you need more? ",
                            -1
                          )),
                        g(
                          k6,
                          { label: "Ask in the Community", onClick: L0 },
                          {
                            prefix: _(() => [
                              g(K, { name: "discord", size: "18" }),
                            ]),
                            suffix: _(() => [g(K, { name: "launch" })]),
                            _: 1,
                          }
                        ),
                      ]),
                    ]),
                  ]),
                  c(q) ? (u(), T(X1, { key: 0 })) : k("", !0),
                ];
              }),
              _: 1,
            })
          );
        }
      );
    },
  }),
  Ve = I(re, [["__scopeId", "data-v-c645db15"]]);
export { Ve as default };
//# sourceMappingURL=BYHDA8c4.js.map
