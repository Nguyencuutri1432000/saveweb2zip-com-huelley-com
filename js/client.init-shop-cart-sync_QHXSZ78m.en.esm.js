import "./client.shop-cart-sync_xZjb9bVs.en.esm.js";
import { d as t } from "./chunk.defineInitFunction_CUc8AL0V.esm.js";
import { _ as e, i as n } from "./chunk.errors_C1VNjpXc.esm.js";
import { B as i, h as r } from "./chunk.index_4uAqGWkW.en.esm.js";
import { i as s } from "./chunk.document_wK9XgDsR.esm.js";
import "./chunk.authorize_CvvY-RZO.esm.js";
import "./chunk.window_UuUx4ot2.esm.js";
import "./chunk.useEventListener_ChI6rIDq.en.esm.js";
import "./chunk.validators_COWpvBj6.esm.js";
import "./chunk.useUserRecognitionSignal_CbLcQsBu.en.esm.js";
import "./chunk.v4_CSBSzmbm.esm.js";
import "./chunk.debounce_Cw7GgcT5.esm.js";
function o() {
  return e(this, void 0, void 0, function* () {
    if (c()) return !1;
    if ("userAgentData" in n && n.userAgentData)
      try {
        const t = n.userAgentData.brands || [];
        return t.some(({ brand: t }) => /chrome|edge|chromium/i.test(t));
      } catch (t) {}
    return (
      !(void 0 === n || !n.userAgent) &&
      (function () {
        const t = n.userAgent;
        if (c()) return !1;
        const e = /(chrome|crios)\/([\w.]+)/i.test(t),
          i = /(edg|edge|edga|edgios)\/([\w.]+)/i.test(t),
          r = /(opr|opera|brave|vivaldi)\/([\w.]+)/i.test(t);
        return (e || i) && !r;
      })()
    );
  });
}
function c() {
  const t = n.userAgent;
  return /iphone|ipad|ipod|crios|edgios/i.test(t);
}
function u(t) {
  return e(this, void 0, void 0, function* () {
    const e = new i("initShopCartSync");
    try {
      let e,
        n = !1;
      if (!(yield o())) return;
      (e = s.querySelector("shop-cart-sync")),
        e || ((e = r("shop-cart-sync")), (n = !0)),
        e.setAttribute(
          "experiments",
          JSON.stringify((null == t ? void 0 : t.experiments) || {})
        ),
        (null == t ? void 0 : t.ctx) && e.setAttribute("ctx", t.ctx),
        n && s.body.appendChild(e);
    } catch (t) {
      t instanceof Error && e.notify(t);
    }
  });
}
t("initShopCartSync", u);
//# sourceMappingURL=client.init-shop-cart-sync_QHXSZ78m.en.esm.js.map
