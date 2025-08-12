import {
  d as I,
  I as T,
  q as t,
  n as s,
  o as r,
  L as u,
  D as a,
  b as n,
  a as N,
  c as i,
  t as p,
  v as z,
} from "./DrLNO3JT.js";
import { g as E, a as c } from "./D-R77RvP.js";
import { _ as V } from "./OSrRIG_m.js";
import { _ as W } from "./DlAUqK2U.js";
const j = ["type", "disabled"],
  D = { key: 0, class: "absolute" },
  L = { key: 0, class: "left-wrapper" },
  P = { class: "content-wrapper" },
  S = { key: 1, class: u(["text-wrapper"]) },
  q = { class: "sub-text" },
  A = { key: 0, class: "text" },
  G = { class: "sub-text" },
  J = { key: 1, class: "right-wrapper" },
  F = I({
    __name: "BcButton",
    props: {
      type: { default: "solid" },
      icon: { default: void 0 },
      leftIcon: { default: void 0 },
      rightIcon: { default: void 0 },
      upText: { default: void 0 },
      downText: { default: void 0 },
      color: { default: "absoluteWhite" },
      backgroundColor: { default: "theme" },
      disabled: { type: Boolean, default: !1 },
      submit: { type: Boolean, default: !1 },
      loading: { type: Boolean, default: !1 },
      dropdownBtn: { type: Boolean, default: !1 },
      svg: { type: Boolean, default: !0 },
      gaEventName: {},
    },
    emits: ["click"],
    setup(b, { emit: v }) {
      T((e) => ({
        "03222432": g.value,
        "063c0e0f": d.value,
        "2977c9fa": C.value,
        e999dc14: h.value,
        "50a86924": k.value,
      }));
      const o = b,
        f = v,
        d = t(() =>
          o.type === "solid"
            ? `rgb(var(--bc-${o.backgroundColor}))`
            : "transparent"
        ),
        g = t(() =>
          (o.type === "line" || o.type === "glass") &&
          o.color === "absoluteWhite"
            ? "rgb(var(--bc-dark))"
            : `rgb(var(--bc-${o.color}))`
        ),
        m = t(() =>
          o.disabled
            ? "cursor-not-allowed select-none opacity-20"
            : "cursor-pointer"
        ),
        y = t(() => (o.type === "line" ? "border border-dark/20" : "")),
        h = t(() =>
          o.type === "solid"
            ? `rgba(var(--bc-${o.backgroundColor}), 0.8)`
            : o.type === "glass"
            ? o.color === "absoluteWhite"
              ? "rgba(var(--bc-dark), 0.1)"
              : `rgba(var(--bc-${o.color}), 0.1)`
            : "rgba(var(--bc-dark), 0.1)"
        ),
        k = t(() =>
          o.type === "solid"
            ? `rgba(var(--bc-${o.backgroundColor}), 0.4)`
            : o.type === "glass"
            ? `rgba(var(--bc-${o.color}), 0.2)`
            : "rgba(var(--bc-dark), 0.2)"
        ),
        l = t(() => o.leftIcon || o.rightIcon),
        C = t(() => (l.value ? "space-between" : "center")),
        B = t(() => (o.dropdownBtn ? "py-1e px-2e" : "p-2e")),
        w = t(() => E(o.gaEventName)),
        _ = t(() => {
          const e = "https://globalstatic.xangle.io/lottie";
          return o.backgroundColor === "white" ||
            o.backgroundColor === "absoluteWhite" ||
            d.value === "transparent"
            ? `${e}/processing_thema.json`
            : `${e}/processing_white.json`;
        }),
        $ = () => {
          o.loading || o.disabled || f("click");
        };
      return (e, H) => (
        r(),
        s(
          "button",
          {
            class: u([
              "bc-button-container relative duration-300 ease-in-out",
              y.value,
              m.value,
              B.value,
              w.value,
            ]),
            onClickCapture: $,
            type: e.submit ? "submit" : "button",
            disabled: e.disabled,
          },
          [
            e.loading
              ? (r(), s("div", D, [N(V, { path: _.value }, null, 8, ["path"])]))
              : a("", !0),
            n(
              "div",
              {
                class: u([
                  "button-wrapper flex items-center gap-2e",
                  e.loading ? "opacity-0" : "opacity-100",
                ]),
              },
              [
                l.value
                  ? (r(),
                    s("div", L, [
                      e.leftIcon
                        ? (r(),
                          i(
                            c,
                            {
                              key: 0,
                              icon: e.leftIcon,
                              size: "1.5em",
                              color: e.color,
                              svg: e.svg,
                            },
                            null,
                            8,
                            ["icon", "color", "svg"]
                          ))
                        : a("", !0),
                    ]))
                  : a("", !0),
                n("div", P, [
                  e.icon
                    ? (r(),
                      i(
                        c,
                        {
                          key: 0,
                          icon: e.icon,
                          size: "1.5em",
                          color: e.color,
                          svg: e.svg,
                        },
                        null,
                        8,
                        ["icon", "color", "svg"]
                      ))
                    : a("", !0),
                  e.$slots.default || e.upText || e.downText
                    ? (r(),
                      s("div", S, [
                        n("span", q, p(e.upText), 1),
                        e.$slots.default
                          ? (r(),
                            s("div", A, [
                              z(e.$slots, "default", {}, void 0, !0),
                            ]))
                          : a("", !0),
                        n("span", G, p(e.downText), 1),
                      ])
                    )
                    : a("", !0),
                ]),
                l.value
                  ? (r(),
                    s("div", J, [
                      e.rightIcon
                        ? (r(),
                          i(
                            c,
                            {
                              key: 0,
                              icon: e.rightIcon,
                              size: "1.5em",
                              color: e.color,
                              svg: e.svg,
                            },
                            null,
                            8,
                            ["icon", "color", "svg"]
                          ))
                        : a("", !0),
                    ]))
                  : a("", !0),
              ],
              2
            ),
          ],
          42,
          j
        )
      );
    },
  }),
  R = W(F, [["__scopeId", "data-v-a9d1187d"]]);
export { R as B };
//# sourceMappingURL=CuvegsAk.js.map
