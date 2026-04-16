import { _ as e, A as n } from "./chunk.errors_C1VNjpXc.esm.js";
import {
  c as t,
  T as r,
  y as o,
  q as s,
} from "./chunk.index_4uAqGWkW.en.esm.js";
import { a as i } from "./chunk.validators_COWpvBj6.esm.js";
import { i as a } from "./chunk.window_UuUx4ot2.esm.js";
function d({ allowedOrigins: d, destination: c = a, handler: l, source: m }) {
  const { trackPostMessageTransmission: u } = t(),
    v = r(() => new Set(), []);
  o(
    () => (
      v.add(l),
      () => {
        v.delete(l);
      }
    ),
    [l, v]
  ),
    o(() => {
      const e = (e) =>
        (function (e) {
          return (
            "object" == typeof e &&
            null !== e &&
            "messageId" in e &&
            "type" in e
          );
        })(e) && u({ direction: "incoming", event: e });
      return (
        v.add(e),
        () => {
          v.delete(e);
        }
      );
    }, [u, v]);
  const f = s(
      (e) => {
        v.forEach((n) => n(e));
      },
      [v]
    ),
    g = s(
      (e) => {
        const n =
          m.current instanceof HTMLIFrameElement
            ? m.current.contentWindow
            : m.current;
        i({ allowedOrigins: d, event: e, source: n }) && f(e.data);
      },
      [d, f, m]
    ),
    w = s(() => {
      c.removeEventListener("message", g, !1);
    }, [c, g]);
  o(
    () => (
      c.addEventListener("message", g, !1),
      () => {
        w();
      }
    ),
    [c, w, g]
  );
  const p = s(
    (t, r) =>
      e(this, void 0, void 0, function* () {
        let e;
        return new Promise((o, s) => {
          function i() {
            s(new n("Abort signal received", "AbortSignalReceivedError"));
          }
          (null == r ? void 0 : r.aborted) && i(),
            (e = (e) => {
              e.type === t &&
                (null == r || r.removeEventListener("abort", i), o(e));
            }),
            v.add(e),
            null == r || r.addEventListener("abort", i);
        }).finally(() => {
          v.delete(e);
        });
      }),
    [v]
  );
  return { destroy: w, waitForMessage: p };
}
export { d as u };
//# sourceMappingURL=chunk.useEventListener_ChI6rIDq.en.esm.js.map
