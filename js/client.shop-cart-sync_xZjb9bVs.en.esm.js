import { a as r } from "./chunk.errors_C1VNjpXc.esm.js";
import {
  b as e,
  u as n,
  q as o,
  r as s,
  d as t,
  R as i,
  A as a,
  a as c,
  y as u,
  T as m,
} from "./chunk.index_4uAqGWkW.en.esm.js";
import { P as d } from "./chunk.authorize_CvvY-RZO.esm.js";
import { i as h } from "./chunk.window_UuUx4ot2.esm.js";
import { u as l } from "./chunk.useEventListener_ChI6rIDq.en.esm.js";
import { u as f } from "./chunk.useUserRecognitionSignal_CbLcQsBu.en.esm.js";
import "./chunk.v4_CSBSzmbm.esm.js";
import "./chunk.document_wK9XgDsR.esm.js";
import "./chunk.debounce_Cw7GgcT5.esm.js";
import "./chunk.validators_COWpvBj6.esm.js";
function p({ source: r }) {
  const { notify: s } = e(),
    { recordCounter: t } = n(),
    i = f(),
    a = o(
      (r) => {
        "completed" === r.type &&
          (t("shop_js_cart_sync_finalize_fetch"),
          (function ({ onError: r, onResolve: e }) {
            fetch(
              `${h.location.origin}/services/login_with_shop/buyer/finalize`
            )
              .then((r) => e(r.status))
              .catch((e) => r(e));
          })({
            onError: (r) => {
              const e = (function (r) {
                if (r instanceof Error) return r;
                switch (typeof r) {
                  case "string":
                    return new Error(r);
                  case "object":
                    return "message" in r
                      ? new Error(r.message)
                      : new Error(JSON.stringify(r));
                  default:
                    return new Error(String(r));
                }
              })(r);
              t("shop_js_cart_sync_finalize_error"), s(e);
            },
            onResolve: (r) => {
              t("shop_js_cart_sync_finalize_resolve", {
                attributes: { status: r },
              }),
                200 === r && i({ recognized: !0 });
            },
          }));
      },
      [i, s, t]
    ),
    { destroy: c } = l({
      allowedOrigins: [d, h.location.origin],
      handler: a,
      source: r,
    });
  return { destroy: c };
}
const _ = ({ ctx: r }) => {
  const { log: e } = n(),
    o = a(null),
    { instanceId: s } = c(),
    { destroy: i } = p({ source: o });
  u(() => {
    const r = o.current;
    return () => {
      r && i();
    };
  }, [i]);
  const l = m(() => {
    var n, o;
    const t = h.location.origin,
      i = null === (n = h.Shopify) || void 0 === n ? void 0 : n.shop;
    if (!i)
      return (
        e({
          body: "Missing Shopify domain from window.Shopify",
          attributes: { analyticsTraceId: s, domain: h.location.origin },
        }),
        ""
      );
    if (null === (o = h.Shopify) || void 0 === o ? void 0 : o.designMode)
      return "";
    const a = new URLSearchParams({
      analytics_trace_id: s,
      target_origin: t,
      client_handle: i,
    });
    r && a.set("ctx", r);
    return `${d}/pay/hop?${a}`;
  }, [r, s, e]);
  return t("iframe", {
    "aria-hidden": "true",
    className: "hidden",
    "data-testid": "shop-cart-sync-iframe",
    ref: o,
    src: l,
    tabIndex: -1,
    title: "Shop Pay cart sync",
  });
};
s(
  (e) => {
    var { element: n } = e,
      o = r(e, ["element"]);
    return t(i, {
      element: n,
      featureName: "ShopCartSync",
      children: t(_, Object.assign({}, o)),
    });
  },
  { name: "shop-cart-sync", props: { ctx: "string" }, shadow: "open" }
);
//# sourceMappingURL=client.shop-cart-sync_xZjb9bVs.en.esm.js.map
