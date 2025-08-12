import { _ as N } from "./DFQCddF_.js";
import { I as te } from "./D-R77RvP.js";
import { B as ne } from "./CuvegsAk.js";
import { b as se, d as le } from "./Bdhj2Ie3.js";
import {
  d as x,
  c as f,
  o as l,
  u as t,
  q as b,
  n as _,
  F as k,
  b as a,
  D as h,
  x as ae,
  L as w,
  t as v,
  G as L,
  Y as U,
  I as oe,
  a as g,
  w as B,
  r as D,
  E as T,
  S as H,
  f as re,
  J as ie,
  e as ce,
  M as ue,
  l as pe,
  H as de,
} from "./DrLNO3JT.js";
import { b as me, s as p, c as _e } from "./CtDsp48j.js";
import { c as fe } from "./DC6jB1m8.js";
import { _ as X } from "./pVwOtGTa.js";
import { E as ge } from "./CJEmxa7u.js";
import { E as M } from "./5nVs--oy.js";
import { _ as S } from "./DlAUqK2U.js";
import { g as W } from "./Dq-fOjVi.js";
import { o as ve } from "./Dhgw7BXa.js";
import { D as he } from "./Ddhd8VmV.js";
import { r as Y, e as $ } from "./C1BO-5IF.js";
import { _ as q } from "./8mUkFei6.js";
import { E as J } from "./DkETCqsW.js";
import { _ as be } from "./CDBEDk_8.js";
import { S as ke } from "./BMiD9bcb.js";
import { u as Q } from "./CZRrwZjH.js";
import { S as ye } from "./C0SPbxF6.js";
import { C as xe } from "./D9TG9val.js";
import { I as Se } from "./DqQLTvOC.js";
const $e = x({
    __name: "XSvg",
    props: { src: {}, width: {}, fill: {}, title: {} },
    emits: ["loaded", "error"],
    setup(o) {
      return (e, s) => (
        l(),
        f(
          t(te),
          {
            src: e.src,
            width: e.width,
            fill: e.fill,
            title: e.title,
            onLoaded: s[0] || (s[0] = (c) => e.$emit("loaded", c)),
            onError: s[1] || (s[1] = (c) => e.$emit("error", c)),
          },
          null,
          8,
          ["src", "width", "fill", "title"]
        )
      );
    },
  }),
  Z = (o) => {
    const e = se(),
      s = le(),
      c = b(() => e.fullPath.split(/[/#?]/)[o.depth] === o.value.split("/")[0]),
      r = b(() =>
        "parentUrl" in o
          ? e.fullPath.split("/")[1] === o.parentUrl.split("/")[0]
          : !1
      );
    return {
      isActive: c,
      isParentActive: r,
      sidebarClick: () => {
        if (o.children && o.children.length) {
          if ("parentUrl" in o) {
            s.push(`/${o.parentUrl}/${o.value}/${o.children[0].value}`);
            return;
          }
          s.push(`/${o.value}/${o.children[0].value}`);
          return;
        }
        if ("isExternalLink" in o && o.isExternalLink) {
          window.open(o.externalLink, "_blank");
          return;
        }
        "parentUrl" in o
          ? s.push(`/${o.parentUrl}/${o.value}`)
          : s.push(`/${o.value}`);
      },
    };
  },
  we = {
    class: "flex min-w-0 grow items-center justify-between px-4 py-2 font-bold",
  },
  Ce = { class: "flex gap-2" },
  Le = x({
    __name: "SidebarSubMenu",
    props: {
      label: {},
      value: {},
      isExternalLink: { type: Boolean },
      externalLink: {},
      children: {},
      preventClick: { type: Boolean },
      tagList: {},
      parentUrl: {},
      depth: {},
    },
    setup(o) {
      const e = o,
        { isActive: s, isParentActive: c, sidebarClick: r } = Z(e),
        i = b(() => `${(2 + 4 * e.depth) * 0.25}rem`);
      return (u, m) => {
        const n = ee;
        return (
          l(),
          _(
            k,
            null,
            [
              a(
                "li",
                {
                  class: w([
                    "sidebar-sub-item",
                    [
                      (t(s), "text-default"),
                      { "bg-active": t(s) && !e.children },
                    ],
                  ]),
                  onClick: m[0] || (m[0] = (...d) => t(r) && t(r)(...d)),
                  style: ae({ gap: t(i) }),
                },
                [
                  a(
                    "div",
                    { class: w(["w-1", { "bg-active-bar": t(c) }]) },
                    null,
                    2
                  ),
                  a("div", we, [
                    a("p", null, v(e.label), 1),
                    a("div", Ce, [
                      e.isExternalLink
                        ? (l(),
                          f(
                            M,
                            {
                              key: 0,
                              name: "launch",
                              size: 20,
                              class: w({ "text-default": !t(s) }),
                            },
                            null,
                            8,
                            ["class"]
                          ))
                        : h("", !0),
                    ]),
                  ]),
                ],
                6
              ),
              e.children && e.children.length > 1
                ? (l(!0),
                  _(
                    k,
                    { key: 0 },
                    L(
                      e.children,
                      (d) => (
                        l(),
                        f(
                          n,
                          U(
                            { key: d.value, ref_for: !0 },
                            {
                              ...d,
                              parentUrl: `${e.parentUrl}/${e.value}`,
                              depth: e.depth + 1,
                            }
                          ),
                          null,
                          16
                        )
                      )
                    ),
                    128
                  ))
                : h("", !0),
            ],
            64
          )
        );
      };
    },
  }),
  ee = S(Le, [["__scopeId", "data-v-9c787495"]]),
  De = {
    class: "relative flex min-w-0 grow items-center justify-between px-4 py-3",
  },
  Ee = { class: "flex w-full items-center gap-2" },
  Oe = { key: 1, class: "image-mask" },
  Ie = { class: "ml-auto flex gap-2" },
  Ae = x({
    __name: "SidebarMenu",
    props: {
      label: {},
      value: {},
      isExternalLink: { type: Boolean },
      externalLink: {},
      children: {},
      preventClick: { type: Boolean },
      tagList: {},
      icon: {},
      image: {},
      depth: {},
    },
    setup(o) {
      oe((i) => ({ "1b44680c": t(r) }));
      const e = o,
        { isActive: s, sidebarClick: c } = Z(e),
        r = b(() => (e.image ? `url(${e.image})` : "none"));
      return (i, u) => {
        const m = X;
        return (
          l(),
          _(
            k,
            null,
            [
              a(
                "li",
                {
                  class: w([
                    "sidebar-item",
                    [
                      (t(s), "text-default"),
                      { "bg-active": t(s) && !e.children },
                      e.preventClick && "pointer-events-none",
                      { "panda-border-radius": e.value === "mint" },
                    ],
                  ]),
                  onClick: u[0] || (u[0] = (...n) => t(c) && t(c)(...n)),
                },
                [
                  a("div", De, [
                    a("div", Ee, [
                      e.icon
                        ? (l(),
                          f(
                            M,
                            {
                              key: 0,
                              class: w([
                                t(s)
                                  ? (e.value === "mint", "text-white")
                                  : e.value === "mint"
                                  ? "text-gradient"
                                  : "text-default",
                              ]),
                              name: e.icon,
                              size: "24",
                            },
                            null,
                            8,
                            ["class", "name"]
                          ))
                        : h("", !0),
                      e.image ? (l(), _("div", Oe)) : h("", !0),
                      a(
                        "p",
                        {
                          class: w([
                            "font-bold leading-normal",
                            [{ "text-gradient": e.value === "mint" && !t(s) }],
                          ]),
                        },
                        v(e.label),
                        3
                      ),
                      a("div", Ie, [
                        (l(!0),
                        _(
                          k,
                          null,
                          L(
                            e.tagList,
                            (n) => (
                              l(),
                              f(
                                ge,
                                {
                                  key: n,
                                  label: n,
                                  "padding-x": 1,
                                  "padding-y": 0.5,
                                  "bg-color": "gray",
                                  "bg-opacity": 10,
                                  "text-color": "gray",
                                  "text-size": 10,
                                  bold: "",
                                },
                                null,
                                8,
                                ["label"]
                              )
                            )
                          ),
                          128
                        )),
                        e.isExternalLink
                          ? (l(),
                            f(
                              M,
                              {
                                key: 0,
                                name: "launch",
                                size: 20,
                                class: w({ "text-default/40": !t(s) }),
                              },
                              null,
                              8,
                              ["class"]
                            ))
                          : h("", !0),
                      ]),
                    ]),
                    e.value === "mint"
                      ? (l(),
                        f(
                          m,
                          {
                            key: 0,
                            class: "absolute bottom-0 right-0",
                            src: t(W)("zerog-panda.png"),
                            width: "64",
                            height: "64",
                          },
                          null,
                          8,
                          ["src"]
                        ))
                      : h("", !0),
                  ]),
                ],
                2
              ),
              e.children
                ? (l(!0),
                  _(
                    k,
                    { key: 0 },
                    L(
                      e.children,
                      (n) => (
                        l(),
                        f(
                          ee,
                          U(
                            { key: n.value, ref_for: !0 },
                            {
                              ...n,
                              parentUrl: `${e.value}`,
                              depth: e.depth + 1,
                            }
                          ),
                          null,
                          16
                        )
                      )
                    ),
                    128
                  ))
                : h("", !0),
            ],
            64
          )
        );
      };
    },
  }),
  Me = S(Ae, [["__scopeId", "data-v-0cbfc81d"]]),
  Re = { SOON: "Soon" },
  Te = [
    { icon: "auto_awesome", label: "One Gravity", value: "mint" },
    { icon: "price_change", label: "Portfolio", value: "portfolio" },
    { icon: "menu_book", label: "Contents", value: "content" },
    // { icon: "token", label: "Ecosystem", value: "ecosystem" },
    // {
    //   icon: "insert_chart",
    //   label: "On-Chain Analytics",
    //   value: "on-chain/analytics",
    // },
    // { icon: "local_drink", label: "Faucet", value: "faucet" },
    { icon: "swap_horizontal_circle", label: "Swap", value: "swap" },
    // {
    //   icon: "settings_ethernet",
    //   label: "Bridge",
    //   value: "bridge",
    //   preventClick: !0,
    //   tagList: [Re.SOON],
    // },
    // {
    //   image: "https://globalstatic.xangle.io/svg/xangle.svg",
    //   label: "Explorer",
    //   value: "explorer",
    //   isExternalLink: !0,
    //   externalLink: "https://chainscan-newton.0g.ai",
    // },
  ],
  Ne = {
    class:
      "sidebar-container flex min-w-[267px] flex-col gap-8 bg-absoluteWhite py-4 pl-3 pr-8 mobile:p-4",
  },
  Be = { class: "flex flex-col gap-y-2" },
  Pe = { class: "mt-auto flex flex-col gap-4 pb-4 pl-4 mobile:p-0" },
  Ue = { class: "z-10 flex flex-wrap" },
  ze = x({
    __name: "Sidebar",
    setup(o) {
      const { data: e } = fe(),
        { data: s } = me(["ALL"]),
        c = (i) => {
          window.open(i, "_blank");
        },
        r = b(() =>
          Te.map((i) => {
            var u;
            return i.value === "profile"
              ? {
                  ...i,
                  children:
                    (u = i.children) == null
                      ? void 0
                      : u.map((m) => {
                          var n, d;
                          return m.value === "token"
                            ? ((n = e.value) == null ? void 0 : n.length) === 1
                              ? {
                                  ...m,
                                  value: `${m.value}/${e.value[0].value}`,
                                }
                              : {
                                  ...m,
                                  children:
                                    (d = e.value) == null
                                      ? void 0
                                      : d.map((y) => ({
                                          label: y.label,
                                          value: y.value,
                                        })),
                                }
                            : m;
                        }),
                }
              : i;
          })
        );
      return (i, u) => {
        const m = N;
        return (
          l(),
          _("div", Ne, [
            g(
              m,
              {
                to: "/",
                class: "flex items-center gap-x-2 px-4 py-2 mobile:hidden",
              },
              {
                default: B(() => [
                  g(t($e), { class: "h-6", src: t(W)("logo.svg") }, null, 8, [
                    "src",
                  ]),
                ]),
                _: 1,
              }
            ),
            a("nav", null, [
              a("ul", Be, [
                (l(!0),
                _(
                  k,
                  null,
                  L(
                    t(r),
                    (n) => (
                      l(),
                      f(
                        Me,
                        U({ key: n.value, ref_for: !0 }, { ...n, depth: 1 }),
                        null,
                        16
                      )
                    )
                  ),
                  128
                )),
              ]),
            ]),
            a("div", Pe, [
              a("div", Ue, [
                (l(!0),
                _(
                  k,
                  null,
                  L(
                    t(s),
                    (n) => (
                      l(),
                      f(
                        t(ne),
                        {
                          class: "!rounded-primary p-2",
                          key: n.link,
                          icon: n.icon,
                          type: "glass",
                          color: "skyblue",
                          onClick: (d) => c(n.link),
                        },
                        null,
                        8,
                        ["icon", "onClick"]
                      )
                    )
                  ),
                  128
                )),
              ]),
              u[0] ||
                (u[0] = a(
                  "span",
                  { class: "text-default" },
                  "Powered by Xangle",
                  -1
                )),
            ]),
          ])
        );
      };
    },
  }),
  Kt = S(ze, [["__scopeId", "data-v-e22c1037"]]),
  Ve = { class: "footer-container" },
  je = {
    id: "disclaimer-wrapper",
    class: "relative flex items-center gap-x-2",
  },
  Fe = { class: "disclaimer" },
  Ge = { class: "mb-2.5 flex items-center justify-between text-xs" },
  Ke = x({
    __name: "Footer",
    setup(o) {
      const e = D(!1),
        s = (r) => {
          e.value = r;
        },
        c = D(null);
      return (
        ve(c, () => {
          s(!1);
        }),
        (r, i) => {
          const u = N;
          return (
            l(),
            _("footer", Ve, [
              i[4] || (i[4] = a("div", null, null, -1)),
              a("div", je, [
                g(
                  u,
                  { class: "footer-button", to: t(Y).getTermsPage() },
                  {
                    default: B(
                      () => i[2] || (i[2] = [T(" Terms of Service ")])
                    ),
                    _: 1,
                  },
                  8,
                  ["to"]
                ),
                a(
                  "div",
                  { ref_key: "disclaimerRef", ref: c },
                  [
                    a(
                      "button",
                      {
                        class: "footer-button",
                        onClick: i[0] || (i[0] = (m) => s(!0)),
                      },
                      " Disclaimer "
                    ),
                  ],
                  512
                ),
              ]),
              t(e)
                ? (l(),
                  f(H, { key: 0, to: "#disclaimer-wrapper" }, [
                    a("div", Fe, [
                      a("div", Ge, [
                        i[3] ||
                          (i[3] = a(
                            "span",
                            { class: "text-base font-bold" },
                            "Disclaimer",
                            -1
                          )),
                        a(
                          "button",
                          {
                            class: "p-2",
                            onClick: i[1] || (i[1] = (m) => s(!1)),
                          },
                          [g(M, { name: "close", size: 20 })]
                        ),
                      ]),
                      T(" " + v(t(he)), 1),
                    ]),
                  ]))
                : h("", !0),
            ])
          );
        }
      );
    },
  }),
  Ht = S(Ke, [["__scopeId", "data-v-27780111"]]),
  He = { class: "header-container" },
  Xe = x({
    __name: "DesktopHeader",
    setup(o) {
      return (e, s) => (l(), _("header", He, [g(q)]));
    },
  }),
  Xt = S(Xe, [["__scopeId", "data-v-d07b4dc5"]]),
  We = window.setInterval,
  P = "developers",
  C = [
    { name: "song jaeyoung", role: "product owner & backend developer" },
    { name: "jeong seongjae", role: "frontend developer" },
    { name: "jeong yelim", role: "frontend developer" },
    { name: "jo wonik", role: "backend developer" },
    { name: "lee dabeen", role: "backend developer" },
    { name: "yoon gyeonghan", role: "backend developer" },
    { name: "song whoseop", role: "backend developer" },
    { name: "hwang yoonha", role: "backend developer" },
    { name: "kim jinwoo", role: "product designer" },
    { name: "kim jinseon", role: "devops engineer" },
    { name: "jeong hyewon", role: "planning & operator" },
    { name: "park taehyeon", role: "planning" },
    { name: "choi aram", role: "planning" },
    { name: "lee hyewon", role: "frontend developer" },
  ],
  Ye = { class: "flex w-full flex-col items-center gap-y-8" },
  qe = { class: "name" },
  Je = { class: "role" },
  Qe = x({
    __name: "Credit",
    emits: ["triggerCredit"],
    setup(o, { emit: e }) {
      const s = e,
        c = D(0),
        r = D(C[0]),
        i = (m) => m.sort(() => Math.random() - 0.5),
        u = We(() => {
          (r.value = C[c.value++]),
            c.value >= C.length && ((c.value = 0), i(C));
        }, 4e3);
      return (
        re(() => {
          i(C);
        }),
        ie(() => {
          clearInterval(u), s("triggerCredit", !1);
        }),
        (m, n) => (
          l(),
          _(
            "div",
            {
              class: "background",
              onClick: n[0] || (n[0] = (d) => s("triggerCredit", !1)),
            },
            [
              n[1] || (n[1] = a("span", { class: "label" }, " MADE BY ", -1)),
              a("div", Ye, [
                a("div", qe, v(t(r).name.toUpperCase()), 1),
                a("div", Je, v(t(r).role.toUpperCase()), 1),
              ]),
              n[2] ||
                (n[2] = a("span", { class: "label" }, "CLICK TO CLOSE", -1)),
            ]
          )
        )
      );
    },
  }),
  Ze = S(Qe, [["__scopeId", "data-v-fa74ad44"]]),
  et = { key: 0 },
  tt = { class: "label" },
  nt = { class: "flex flex-col truncate text-sm" },
  st = { class: "truncate text-xs text-default" },
  lt = { class: "truncate text-xs text-default" },
  at = { key: 2, class: "truncate" },
  ot = x({
    __name: "SearchResultList",
    props: { label: {}, resultList: {}, type: {} },
    setup(o) {
      const e = o,
        s = b(() => {
          if (e.type === p.BLOCK) return "view_in_ar";
          if (e.type === p.TRANSACTION) return "swap_horiz";
          if (e.type === p.ADDRESS) return "account_balance_wallet";
          if (e.type === p.MODULE) return "description";
        }),
        c = (u) => {
          if (e.type === p.BLOCK) return $.getBlockDetailPage(u);
          if (e.type === p.TRANSACTION)
            return $.getTransactionDetailPage(u.version);
          if (e.type === p.ADDRESS) return $.getAccountDetailPage(u);
          if (e.type === p.MODULE)
            return $.getModulePage(u.address, u.moduleName);
        },
        r = b(() => e.type === p.TRANSACTION),
        i = b(() => e.type === p.MODULE);
      return (u, m) => {
        const n = N;
        return u.resultList.length
          ? (l(),
            _("div", et, [
              a("span", tt, v(u.label), 1),
              a("ul", null, [
                (l(!0),
                _(
                  k,
                  null,
                  L(
                    u.resultList,
                    (d) => (
                      l(),
                      _("li", { key: t(r) ? d.version : d }, [
                        g(
                          n,
                          {
                            href: c(d),
                            class: "result-link",
                            target: "_blank",
                          },
                          {
                            default: B(() => [
                              t(s)
                                ? (l(),
                                  f(
                                    M,
                                    { key: 0, name: t(s), size: 20 },
                                    null,
                                    8,
                                    ["name"]
                                  ))
                                : h("", !0),
                              a("span", nt, [
                                t(r)
                                  ? (l(),
                                    _(
                                      k,
                                      { key: 0 },
                                      [
                                        T(v(d.version) + " ", 1),
                                        a("span", st, v(d.hash), 1),
                                      ],
                                      64
                                    ))
                                  : t(i)
                                  ? (l(),
                                    _(
                                      k,
                                      { key: 1 },
                                      [
                                        T(v(d.moduleName) + " ", 1),
                                        a("span", lt, v(d.address), 1),
                                      ],
                                      64
                                    ))
                                  : (l(), _("span", at, v(d), 1)),
                              ]),
                            ]),
                            _: 2,
                          },
                          1032,
                          ["href"]
                        ),
                      ])
                    )
                  ),
                  128
                )),
              ]),
            ]))
          : h("", !0);
      };
    },
  }),
  R = S(ot, [["__scopeId", "data-v-5c17f3a9"]]),
  rt = { key: 0, class: "result not-found" },
  it = { class: "text-default" },
  ct = { class: "text-default" },
  ut = { class: "block font-bold" },
  pt = { key: 1, class: "result" },
  dt = x({
    __name: "SearchResult",
    props: { inputValue: {}, resultMap: {}, isFetching: { type: Boolean } },
    setup(o) {
      const e = o,
        s = ce(e, "inputValue"),
        c = b(() => s.value === P),
        r = D(!1),
        { isMobile: i } = Q(),
        u = b(() =>
          !e.resultMap || !e.resultMap.size
            ? !0
            : !Array.from(e.resultMap.values()).reduce(
                (n, d) => n + d.length,
                0
              )
        ),
        m = (n) => {
          r.value = n;
        };
      return (n, d) => {
        var E, O, I, A, z, V, j, F, G, K;
        const y = be;
        return t(u)
          ? (l(),
            _("div", rt, [
              n.isFetching
                ? (l(), f(ke, { key: 0, width: "20px", height: "20px" }))
                : t(c)
                ? (l(),
                  _(
                    k,
                    { key: 1 },
                    [
                      a("span", it, v(t(C).length) + " Result for", 1),
                      a(
                        "button",
                        {
                          class: "block font-bold text-primary",
                          onClick: d[0] || (d[0] = ue((yt) => m(!0), ["stop"])),
                        },
                        ' "' + v(t(P)) + '" ',
                        1
                      ),
                      (l(),
                      f(H, { to: "body" }, [
                        t(r)
                          ? (l(), f(Ze, { key: 0, onTriggerCredit: m }))
                          : h("", !0),
                      ])),
                    ],
                    64
                  ))
                : (l(),
                  _(
                    k,
                    { key: 2 },
                    [
                      a(
                        "span",
                        ct,
                        "No Search Result " + v(n.inputValue && "for"),
                        1
                      ),
                      a("span", ut, v(n.inputValue && `"${t(s)}"`), 1),
                    ],
                    64
                  )),
            ]))
          : (l(),
            _("div", pt, [
              g(
                R,
                {
                  type: t(p).TRANSACTION,
                  label: "TX ID",
                  "result-list":
                    ((E = n.resultMap) == null
                      ? void 0
                      : E.get(t(p).TRANSACTION)) || [],
                },
                null,
                8,
                ["type", "result-list"]
              ),
              t(i) &&
              (I =
                (O = n.resultMap) == null ? void 0 : O.get(t(p).TRANSACTION)) !=
                null &&
              I.length &&
              (A = n.resultMap.get(t(p).BLOCK)) != null &&
              A.length
                ? (l(), f(y, { key: 0, class: "my-4" }))
                : h("", !0),
              g(
                R,
                {
                  type: t(p).BLOCK,
                  label: "BLOCK",
                  "result-list":
                    ((z = n.resultMap) == null ? void 0 : z.get(t(p).BLOCK)) ||
                    [],
                },
                null,
                8,
                ["type", "result-list"]
              ),
              t(i) &&
              (j =
                (V = n.resultMap) == null ? void 0 : V.get(t(p).TRANSACTION)) !=
                null &&
              j.length &&
              (F = n.resultMap.get(t(p).ADDRESS)) != null &&
              F.length
                ? (l(), f(y, { key: 1, class: "my-4" }))
                : h("", !0),
              g(
                R,
                {
                  type: t(p).ADDRESS,
                  label: "ADDRESS",
                  "result-list":
                    ((G = n.resultMap) == null
                      ? void 0
                      : G.get(t(p).ADDRESS)) || [],
                },
                null,
                8,
                ["type", "result-list"]
              ),
              g(
                R,
                {
                  type: t(p).MODULE,
                  label: "MODULE",
                  "result-list":
                    ((K = n.resultMap) == null ? void 0 : K.get(t(p).MODULE)) ||
                    [],
                },
                null,
                8,
                ["type", "result-list"]
              ),
            ]));
      };
    },
  }),
  mt = S(dt, [["__scopeId", "data-v-420588b4"]]),
  _t = (o) => {
    const e = b(() => o.value !== P && o.value.length >= 5),
      { data: s, isFetching: c } = _e(o, p.ALL, e),
      r = b(() => (s.value ? s.value.resultMap : new Map()));
    return {
      resultMap: r,
      isFetching: c,
      moveToOnlyResult: () => {
        var u, m, n, d, y, E, O, I, A;
        if (!(!s.value || !s.value.resultMap.size)) {
          if (((u = r.value.get(p.BLOCK)) == null ? void 0 : u.length) === 1) {
            window.open(
              $.getBlockDetailPage(
                (m = r.value.get(p.BLOCK)) == null ? void 0 : m[0]
              ),
              "_blank"
            );
            return;
          }
          if (
            ((n = r.value.get(p.TRANSACTION)) == null ? void 0 : n.length) === 1
          ) {
            window.open(
              $.getTransactionDetailPage(
                (d = r.value.get(p.TRANSACTION)) == null ? void 0 : d[0].version
              ),
              "_blank"
            );
            return;
          }
          if (
            ((y = r.value.get(p.ADDRESS)) == null ? void 0 : y.length) === 1
          ) {
            window.open(
              $.getAccountDetailPage(
                (E = r.value.get(p.ADDRESS)) == null ? void 0 : E[0]
              ),
              "_blank"
            );
            return;
          }
          ((O = r.value.get(p.MODULE)) == null ? void 0 : O.length) === 1 &&
            window.open(
              $.getModulePage(
                (I = r.value.get(p.MODULE)) == null ? void 0 : I[0].address,
                (A = r.value.get(p.MODULE)) == null ? void 0 : A[0].moduleName
              ),
              "_blank"
            );
        }
      },
    };
  },
  ft = { class: "mobile-search-container" },
  gt = { class: "mobile-search-input" },
  vt = x({
    __name: "MobileSearch",
    emits: ["update:setMobileSearchOpen", "update:setSidebarOpen"],
    setup(o, { emit: e }) {
      const s = e,
        c = D(""),
        { resultMap: r, isFetching: i, moveToOnlyResult: u } = _t(c),
        { isDesktop: m } = Q();
      return (
        pe(() => {
          m.value && (c.value = "");
        }),
        (n, d) => (
          l(),
          _("div", ft, [
            a("div", gt, [
              g(J, {
                "icon-name": "west",
                "icon-size": 20,
                value: !1,
                onClick:
                  d[0] || (d[0] = (y) => s("update:setMobileSearchOpen")),
              }),
              g(
                ye,
                {
                  placeholder: "Search by Address, TX ID, Block",
                  modelValue: t(c),
                  "onUpdate:modelValue":
                    d[1] || (d[1] = (y) => (de(c) ? (c.value = y) : null)),
                  onEnter: t(u),
                },
                null,
                8,
                ["modelValue", "onEnter"]
              ),
            ]),
            g(
              mt,
              {
                class: "result",
                "input-value": t(c),
                "result-map": t(r),
                "is-fetching": t(i),
              },
              null,
              8,
              ["input-value", "result-map", "is-fetching"]
            ),
          ])
        )
      );
    },
  }),
  Wt = S(vt, [["__scopeId", "data-v-f98bd9b8"]]),
  ht = { class: "header-container" },
  bt = { class: "logo" },
  kt = x({
    __name: "MobileHeader",
    props: { isSidebarOpen: { type: Boolean } },
    emits: ["update:setMobileSearchOpen", "update:setSidebarOpen"],
    setup(o, { emit: e }) {
      const s = e;
      return (c, r) => {
        const i = X,
          u = N;
        return (
          l(),
          _("header", ht, [
            g(
              J,
              {
                "icon-name": c.isSidebarOpen ? "close" : "menu",
                "icon-size": 20,
                onClick: r[0] || (r[0] = (m) => s("update:setSidebarOpen")),
              },
              null,
              8,
              ["icon-name"]
            ),
            a("h1", bt, [
              g(
                u,
                { to: t(Y).getRootPage(), class: "flex items-center gap-x-2" },
                {
                  default: B(() => [
                    g(
                      i,
                      { class: "h-5", src: t(Se).logo, alt: `${t(xe)} Hub` },
                      null,
                      8,
                      ["src", "alt"]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["to"]
              ),
            ]),
            g(q, { class: "ml-auto", "show-copy-btn": !1 }),
          ])
        );
      };
    },
  }),
  Yt = S(kt, [["__scopeId", "data-v-2e01eeac"]]);
export { Xt as D, Ht as F, Yt as M, Kt as S, Wt as a };
//# sourceMappingURL=Qzk9fPSY.js.map
