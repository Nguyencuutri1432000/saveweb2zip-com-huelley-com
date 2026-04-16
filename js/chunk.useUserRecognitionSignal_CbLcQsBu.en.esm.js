import { b as i, q as n } from "./chunk.index_4uAqGWkW.en.esm.js";
import { i as o } from "./chunk.window_UuUx4ot2.esm.js";
function e() {
  const { notify: e } = i();
  return n(
    ({ recognized: i }) => {
      try {
        o.Shopify || (o.Shopify = {}),
          o.Shopify.SignInWithShop || (o.Shopify.SignInWithShop = {}),
          (o.Shopify.SignInWithShop.shopUserRecognized = i),
          o.dispatchEvent(
            new CustomEvent("shop-user-recognition-changed", {
              detail: { recognized: i },
            })
          );
      } catch (i) {
        e(i);
      }
    },
    [e]
  );
}
export { e as u };
//# sourceMappingURL=chunk.useUserRecognitionSignal_CbLcQsBu.en.esm.js.map
