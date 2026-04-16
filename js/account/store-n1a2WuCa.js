var e,
  t,
  r,
  n,
  i,
  a,
  s,
  o,
  l,
  c,
  u,
  d,
  f,
  p,
  h,
  y,
  v = (e) => {
    throw TypeError(e);
  },
  m = (e, t, r) => t.has(e) || v("Cannot " + r),
  g = (e, t, r) => (
    m(e, t, "read from private field"), r ? r.call(e) : t.get(e)
  ),
  b = (e, t, r) =>
    t.has(e)
      ? v("Cannot add the same private member more than once")
      : t instanceof WeakSet
      ? t.add(e)
      : t.set(e, r),
  $ = (e, t, r, n) => (
    m(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r
  ),
  w = (e, t, r) => (m(e, t, "access private method"), r);
import { h as A, d as k, g as x, S as V, a as S } from "../account.js";
const q = "GraphQL Client",
  O =
    "An error occurred while fetching from the API. Review 'graphQLErrors' for details.",
  j = "Response returned unexpected Content-Type:",
  C =
    "An unknown error has occurred. The API did not return a data object or any errors in its response.",
  T = "application/json",
  F = "X-SDK-Variant",
  E = "X-SDK-Version",
  P = "shopify-graphql-client",
  L = "1.4.1",
  D = [429, 503],
  M = /@(defer)\b/i;
function _(e, t = q) {
  return e.startsWith(`${t}`) ? e : `${t}: ${e}`;
}
function I(e) {
  return e instanceof Error ? e.message : JSON.stringify(e);
}
function U({ client: e, retries: t }) {
  if (void 0 !== t && ("number" != typeof t || t < 0 || t > 3))
    throw new Error(
      `${e}: The provided "retries" value (${t}) is invalid - it cannot be less than 0 or greater than 3`
    );
}
function N(e, t) {
  return t &&
    ("object" != typeof t ||
      Array.isArray(t) ||
      ("object" == typeof t && Object.keys(t).length > 0))
    ? { [e]: t }
    : {};
}
function W({
  clientLogger: e,
  customFetchApi: t = fetch,
  client: r = q,
  defaultRetryWaitTime: n = 1e3,
  retriableCodes: i = D,
}) {
  const a = async (s, o, l) => {
    const c = o + 1,
      u = l + 1;
    let d;
    try {
      if (
        ((d = await t(...s)),
        e({
          type: "HTTP-Response",
          content: { requestParams: s, response: d },
        }),
        !d.ok && i.includes(d.status) && c <= u)
      )
        throw new Error();
      const r =
        (null == d
          ? void 0
          : d.headers.get("X-Shopify-API-Deprecated-Reason")) || "";
      return (
        r &&
          e({
            type: "HTTP-Response-GraphQL-Deprecation-Notice",
            content: { requestParams: s, deprecationNotice: r },
          }),
        d
      );
    } catch (f) {
      if (c <= u) {
        const t = null == d ? void 0 : d.headers.get("Retry-After");
        return (
          await (async function (e) {
            return new Promise((t) => setTimeout(t, e));
          })(t ? parseInt(t, 10) : n),
          e({
            type: "HTTP-Retry",
            content: {
              requestParams: s,
              lastResponse: d,
              retryAttempt: o,
              maxRetries: l,
            },
          }),
          a(s, c, l)
        );
      }
      throw new Error(
        _(
          `${
            l > 0
              ? `Attempted maximum number of ${l} network retries. Last message - `
              : ""
          }${I(f)}`,
          r
        )
      );
    }
  };
  return a;
}
function R({
  headers: e,
  url: t,
  customFetchApi: r = fetch,
  retries: n = 0,
  logger: i,
}) {
  U({ client: q, retries: n });
  const a = { headers: e, url: t, retries: n },
    s = (function (e) {
      return (t) => {
        e && e(t);
      };
    })(i),
    o = (function (e, { url: t, headers: r, retries: n }) {
      return async (i, a = {}) => {
        const {
            variables: s,
            headers: o,
            url: l,
            retries: c,
            keepalive: u,
            signal: d,
          } = a,
          f = JSON.stringify({ query: i, variables: s });
        U({ client: q, retries: c });
        const p = Object.entries({ ...r, ...o }).reduce(
          (e, [t, r]) => (
            (e[t] = Array.isArray(r) ? r.join(", ") : r.toString()), e
          ),
          {}
        );
        p[F] || p[E] || ((p[F] = P), (p[E] = L));
        return e(
          [
            l ?? t,
            { method: "POST", headers: p, body: f, signal: d, keepalive: u },
          ],
          1,
          c ?? n
        );
      };
    })(W({ customFetchApi: r, clientLogger: s, defaultRetryWaitTime: 1e3 }), a),
    l = (function (e) {
      return async (...t) => {
        if (M.test(t[0]))
          throw new Error(
            _(
              "This operation will result in a streamable response - use requestStream() instead."
            )
          );
        let r = null;
        try {
          r = await e(...t);
          const { status: n, statusText: i } = r,
            a = r.headers.get("content-type") || "";
          return r.ok
            ? a.includes(T)
              ? await (async function (e) {
                  const { errors: t, data: r, extensions: n } = await e.json();
                  return {
                    ...N("data", r),
                    ...N("extensions", n),
                    headers: e.headers,
                    ...(t || !r
                      ? {
                          errors: {
                            networkStatusCode: e.status,
                            message: _(t ? O : C),
                            ...N("graphQLErrors", t),
                            response: e,
                          },
                        }
                      : {}),
                  };
                })(r)
              : {
                  errors: {
                    networkStatusCode: n,
                    message: _(`${j} ${a}`),
                    response: r,
                  },
                }
            : { errors: { networkStatusCode: n, message: _(i), response: r } };
        } catch (n) {
          return {
            errors: {
              message: I(n),
              ...(null == r
                ? {}
                : { networkStatusCode: r.status, response: r }),
            },
          };
        }
      };
    })(o);
  return { config: a, fetch: o, request: l };
}
function Q({
  client: e,
  currentSupportedApiVersions: t,
  apiVersion: r,
  logger: n,
}) {
  const i = `${e}: the provided apiVersion ("${r}")`,
    a = `Currently supported API versions: ${t.join(", ")}`;
  if (!r || "string" != typeof r) throw new Error(`${i} is invalid. ${a}`);
  const s = r.trim();
  t.includes(s) ||
    (n
      ? n({
          type: "Unsupported_Api_Version",
          content: { apiVersion: r, supportedApiVersions: t },
        })
      : console.warn(`${i} is likely deprecated or not supported. ${a}`));
}
function z(e) {
  const t = 3 * e - 2;
  return 10 === t ? t : `0${t}`;
}
function H(e, t, r) {
  const n = t - r;
  return n <= 0 ? `${e - 1}-${z(n + 4)}` : `${e}-${z(n)}`;
}
function K() {
  const {
      year: e,
      quarter: t,
      version: r,
    } = (function () {
      const e = new Date(),
        t = e.getUTCMonth(),
        r = e.getUTCFullYear(),
        n = Math.floor(t / 3 + 1);
      return { year: r, quarter: n, version: `${r}-${z(n)}` };
    })(),
    n = 4 === t ? `${e + 1}-01` : `${e}-${z(t + 1)}`;
  return [H(e, t, 3), H(e, t, 2), H(e, t, 1), r, n, "unstable"];
}
const X = "application/json",
  Z = "X-Shopify-Storefront-Access-Token",
  J = "Shopify-Storefront-Private-Token",
  B = "X-SDK-Variant",
  G = "X-SDK-Version",
  Y = "X-SDK-Variant-Source",
  ee = "Storefront API Client";
function te({
  storeDomain: e,
  apiVersion: t,
  publicAccessToken: r,
  privateAccessToken: n,
  clientName: i,
  retries: a = 0,
  customFetchApi: s,
  logger: o,
}) {
  const l = K(),
    c = (function ({ client: e, storeDomain: t }) {
      try {
        if (!t || "string" != typeof t) throw new Error();
        const e = t.trim(),
          r = e.match(/^https?:/) ? e : `https://${e}`,
          n = new URL(r);
        return (n.protocol = "https"), n.origin;
      } catch (r) {
        throw new Error(
          `${e}: a valid store domain ("${t}") must be provided`,
          { cause: r }
        );
      }
    })({ client: ee, storeDomain: e }),
    u = { client: ee, currentSupportedApiVersions: l, logger: o };
  Q({ ...u, apiVersion: t }),
    (function (e, t) {
      if (e && t)
        throw new Error(
          `${ee}: only provide either a public or private access token`
        );
    })(r, n),
    (function (e) {
      if (e && "undefined" != typeof window)
        throw new Error(
          `${ee}: private access tokens and headers should only be used in a server-to-server implementation. Use the public API access token in nonserver environments.`
        );
    })(n);
  const d = (function (e, t, r) {
      return (n) => {
        if (e.includes("mock.shop") && !e.includes("demostore.mock.shop"))
          return new URL("/api", e).href;
        n && Q({ ...r, apiVersion: n });
        const i = (n ?? t).trim();
        return `${e}/api/${i}/graphql.json`;
      };
    })(c, t, u),
    f = {
      storeDomain: c,
      apiVersion: t,
      ...(r ? { publicAccessToken: r } : { privateAccessToken: n }),
      headers: {
        "Content-Type": X,
        Accept: X,
        [B]: "storefront-api-client",
        [G]: "1.0.3",
        ...(i ? { [Y]: i } : {}),
        ...(r ? { [Z]: r } : { [J]: n }),
      },
      apiUrl: d(),
      clientName: i,
    },
    p = R({
      headers: f.headers,
      url: f.apiUrl,
      retries: a,
      customFetchApi: s,
      logger: o,
    }),
    h = (function (e) {
      return (t) => ({ ...(t ?? {}), ...e.headers });
    })(f),
    y = (function (e, t) {
      return (r) => (r ? t(r) : e.apiUrl);
    })(f, d),
    v = (function ({ getHeaders: e, getApiUrl: t }) {
      return (r, n) => {
        const i = [r];
        if (n && Object.keys(n).length > 0) {
          const {
            variables: r,
            apiVersion: a,
            headers: s,
            retries: o,
            signal: l,
          } = n;
          i.push({
            ...(r ? { variables: r } : {}),
            ...(s ? { headers: e(s) } : {}),
            ...(a ? { url: t(a) } : {}),
            ...(o ? { retries: o } : {}),
            ...(l ? { signal: l } : {}),
          });
        }
        return i;
      };
    })({ getHeaders: h, getApiUrl: y }),
    m = {
      config: f,
      getHeaders: h,
      getApiUrl: y,
      fetch: (...e) => p.fetch(...v(...e)),
      request: (...e) => p.request(...v(...e)),
      requestStream: (...e) => p.requestStream(...v(...e)),
    };
  return Object.freeze(m);
}
function re(e, t) {
  var r, n;
  let i = e.getAttribute(t) ?? void 0;
  if (!i) {
    const a = `shopify-${t}`;
    i =
      (null == (r = e.closest(`[${a}]`)) ? void 0 : r.getAttribute(a)) ??
      (null == (n = e.closest(`[${t}]`)) ? void 0 : n.getAttribute(t)) ??
      void 0;
  }
  return i;
}
const ne = {
  media:
    "\n  fragment Media on Media {\n    __typename\n    mediaContentType\n    alt\n    previewImage {\n      url\n    }\n    ... on MediaImage {\n      id\n      image {\n        id\n        url\n        width\n        height\n      }\n    }\n    ... on Video {\n      id\n      sources {\n        mimeType\n        url\n      }\n    }\n    ... on Model3d {\n      id\n      sources {\n        mimeType\n        url\n      }\n    }\n    ... on ExternalVideo {\n      id\n      embedUrl\n      host\n    }\n  }\n",
};
function ie(e) {
  const t = e.toLowerCase();
  if (t in ne) return ne[t];
  throw new Error(`Fragment ${e} not found`);
}
function ae(e) {
  if (!e) return "";
  let t = 5381;
  const r = e.length;
  for (let n = 0; n < r; n++) t = (33 * t) ^ e.charCodeAt(n);
  return "h" + Math.abs(t >>> 0).toString(36);
}
function se(e) {
  return e ? (0 === e.length ? e : e.charAt(0).toUpperCase() + e.slice(1)) : "";
}
const oe =
    "selectedOptions: $SelectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true",
  le = ["__typename"],
  ce = [
    ...le,
    "title",
    `selectedOrFirstAvailableVariant(${oe}).id`,
    `selectedOrFirstAvailableVariant(${oe}).selectedOptions.name`,
    `selectedOrFirstAvailableVariant(${oe}).selectedOptions.value`,
    `selectedOrFirstAvailableVariant(${oe}).image.url`,
    `selectedOrFirstAvailableVariant(${oe}).image.altText`,
  ],
  ue = [...le, "handle"],
  de = [...ce, "handle"];
function fe(e, t, r) {
  const {
    first: n,
    query: i,
    template: a,
    type: s,
    handle: o,
    gid: l,
    waitForUpdate: c,
    namespace: u,
    key: d,
    metaobject: f,
    sortKey: p,
    reverse: h,
  } = (function (e) {
    const t = e.getAttribute("type"),
      r = e.getAttribute("handle"),
      n = e.getAttribute("gid"),
      i = e.getAttribute("first"),
      a = e.getAttribute("query"),
      s = e.getAttribute("wait-for-update"),
      o = e.getAttribute("namespace"),
      l = e.getAttribute("key"),
      c = e.getAttribute("metaobject-definition-type"),
      u = e.getAttribute("sort-key"),
      d = e.hasAttribute("reverse-order"),
      f = e.querySelector(":scope > template:not([type])");
    return {
      first: i,
      query: a,
      template: f,
      type: t,
      handle: r,
      gid: n,
      key: l,
      namespace: o,
      metaobject: c,
      sortKey: u,
      waitForUpdate: null !== s && "false" !== s,
      reverse: d,
    };
  })(r);
  if (!s)
    return void console.warn("Context element needs to have a type attribute");
  if (!a)
    return void console.warn("Context element needs to have a template child");
  const y = (function (e, t, r, n, i, a, s, o, l, c, u, d, f, p, h) {
    const y = (function (e, t) {
        if (!e || !t) return null;
        const r = t.split(".")[0];
        let n = e;
        for (;;) {
          if (n.type === r) return n;
          if (null === n.domParent) return null;
          n = n.domParent;
        }
      })(t, s),
      v =
        "shopify-list-context" === r.tagName.toLowerCase()
          ? a && s
            ? (function (e, t, r, n, i, a, s, o, l, c, u, d, f) {
                var p, h, y;
                if (!("metafield" !== i || (l && c))) return null;
                const v = {
                    first: parseInt(a, 10),
                    sortKey: d ?? void 0,
                    reverse: f ?? void 0,
                  },
                  m = pe(
                    t
                      ? s.split(".")[1]
                      : s +
                          "_" +
                          ae(
                            Object.entries(v)
                              .map(([e, t]) => `${e}_${t}`)
                              .join("_")
                          ),
                    e,
                    o
                  );
                r.setAttribute("shopify-alias", m);
                const g = new Set(
                  "product" === i ? de : "collection" === i ? ue : le
                );
                s.includes("selectedOrFirstAvailableVariant") &&
                  (s = s.replace(
                    "selectedOrFirstAvailableVariant",
                    `selectedOrFirstAvailableVariant(${oe})`
                  ));
                return {
                  namespace: l,
                  key: c,
                  metaobject: u,
                  alias: m,
                  template: n,
                  type: i,
                  query: s,
                  parent: e,
                  domParent: t,
                  kind: "array",
                  variables: v,
                  fields: g,
                  contexts: [],
                  currentPage: {
                    reverse:
                      (null == (p = r.currentPage) ? void 0 : p.reverse) ?? !1,
                    after: null == (h = r.currentPage) ? void 0 : h.after,
                    before: null == (y = r.currentPage) ? void 0 : y.before,
                  },
                };
              })(y, t, r, n, i, a, s, e, u, d, f, p, h)
            : null
          : (function (e, t, r, n, i, a, s, o, l, c, u, d, f) {
              if (s && o)
                return (
                  console.error(
                    "Error: You must set either handle or gid, but not both."
                  ),
                  null
                );
              if (!("metafield" !== i || (u && d))) return null;
              const p = {};
              s && (p.handle = s);
              o && (p.gid = o);
              const h = (function (e, t, r, n, i, a) {
                if ("metaobject" === (null == e ? void 0 : e.type)) {
                  if (!n)
                    throw new Error(
                      "Metafield context must have a key attribute when the parent context is a metaobject"
                    );
                  return n;
                }
                return pe(
                  t
                    ? a
                    : a +
                        "_" +
                        ae(
                          Object.entries(i)
                            .filter(([e, t]) => null != t)
                            .map(([e, t]) => `${e}_${t}`)
                            .join("_")
                        ),
                  e,
                  r
                );
              })(e, t, l, d, p, i);
              r.setAttribute("shopify-alias", h);
              const y = new Set("product" === i ? ce : le);
              return {
                alias: h,
                template: n,
                skipQuery: (c && !s && !o) || "cart" === i || "catalog" === i,
                type: i,
                kind: "regular",
                parent: e,
                domParent: t,
                query: a ?? void 0,
                variables: p,
                fields: y,
                contexts: [],
                namespace: u,
                key: d,
                metaobject: f,
              };
            })(y, t, r, n, i, s, o, l, e, c, u, d, f);
    if (!v) return null;
    return (
      (function (e, t, r) {
        r ? r.contexts.push(t) : e.contexts.push(t);
      })(e, v, y),
      v
    );
  })(e, t, r, a, s, n, i, o, l, c, u, d, f, p, h);
  y &&
    a.content.childNodes.forEach((t) => {
      he(e, y, t);
    });
}
function pe(e, t, r) {
  let n = 1,
    i = e;
  const a = (null == t ? void 0 : t.contexts) ?? r.contexts;
  for (; a.find((e) => e.alias === i); ) (i = e + `___${n}`), n++;
  return i;
}
function he(e, t, r) {
  if (!(r instanceof HTMLElement)) return;
  Array.from(r.attributes).forEach((e) => {
    if (
      (function (e) {
        return e.startsWith("shopify-attr--");
      })(e.name)
    ) {
      const n = (function (e) {
        return (
          e
            .trim()
            .replace(/["'`].*?["'`]/g, "")
            .replace(/\w+(?=\s*\([^)]*\))/g, "")
            .match(/[a-zA-Z][a-zA-Z0-9_.]*/g) || []
        )
          .filter((e) => !/^\d+$/.test(e))
          .map((e) => {
            const [t, ...r] = e.split(".");
            return { type: t, query: r };
          });
      })(e.value);
      if (
        n.find((e) => {
          const { query: t } = e;
          return !Ae(t.join("."));
        })
      ) {
        const t = `Invalid query attribute value: ${e.value}`;
        return (r.dataset.shopifyAttributeError = t), void console.error(t, r);
      }
      n.map(({ query: e, type: t }) => {
        return {
          type: t,
          query:
            ((r = e),
            r.map((e) =>
              "selectedOrFirstAvailableVariant" === e
                ? `selectedOrFirstAvailableVariant(${oe})`
                : e
            )),
        };
        var r;
      }).forEach(({ type: n, query: i }) => {
        const a = ye(n, t);
        if (a) a.fields.add(i.join("."));
        else {
          const t = `Invalid query attribute value: ${e.value} must be within a ${n} context`;
          (r.dataset.shopifyAttributeError = t), console.error(t, r);
        }
      });
    }
  });
  const n = r.tagName.toLowerCase();
  if ("shopify-context" !== n && "shopify-list-context" !== n) {
    if (
      "shopify-data" === n ||
      "shopify-media" === n ||
      "shopify-money" === n ||
      "shopify-variant-selector" === n ||
      "shopify-add-to-cart" === n
    ) {
      r.dataset.processed = "true";
      const { fields: e, type: i } = (function (e) {
          const t = e.tagName.toLowerCase();
          if ("shopify-variant-selector" === t)
            return {
              type: "product",
              fields: [
                `selectedOrFirstAvailableVariant(${oe}).id`,
                `selectedOrFirstAvailableVariant(${oe}).price.amount`,
                `selectedOrFirstAvailableVariant(${oe}).price.currencyCode`,
                `selectedOrFirstAvailableVariant(${oe}).product.title`,
                `selectedOrFirstAvailableVariant(${oe}).product.handle`,
                `selectedOrFirstAvailableVariant(${oe}).selectedOptions.name`,
                `selectedOrFirstAvailableVariant(${oe}).selectedOptions.value`,
                `adjacentVariants(${oe}).id`,
                `adjacentVariants(${oe}).price.amount`,
                `adjacentVariants(${oe}).price.currencyCode`,
                `adjacentVariants(${oe}).product.title`,
                `adjacentVariants(${oe}).product.handle`,
                `adjacentVariants(${oe}).selectedOptions.name`,
                `adjacentVariants(${oe}).selectedOptions.value`,
                "options.name",
                "options.optionValues.name",
                "options.optionValues.swatch.color",
                "options.optionValues.swatch.image.previewImage.url",
                "options.optionValues.firstSelectableVariant.id",
                "options.optionValues.firstSelectableVariant.price.amount",
                "options.optionValues.firstSelectableVariant.price.currencyCode",
                "options.optionValues.firstSelectableVariant.product.title",
                "options.optionValues.firstSelectableVariant.product.handle",
                "options.optionValues.firstSelectableVariant.selectedOptions.name",
                "options.optionValues.firstSelectableVariant.selectedOptions.value",
                "encodedVariantAvailability",
                "encodedVariantExistence",
                "handle",
              ],
            };
          const r = e.getAttribute("query"),
            n = { type: "", fields: [] };
          if (!r) return n;
          const [i, ...a] = r.split(".");
          let s = a.join(".");
          if (!Ae(r)) {
            const t = `Invalid query attribute: ${r}`;
            return (e.dataset.shopifySyntaxError = t), console.error(t, e), n;
          }
          s.includes("selectedOrFirstAvailableVariant") &&
            (s = s.replace(
              "selectedOrFirstAvailableVariant",
              `selectedOrFirstAvailableVariant(${oe})`
            ));
          if ("shopify-money" === t)
            return "metafield" === i
              ? { type: i, fields: ["value"] }
              : { type: i, fields: [`${s}.amount`, `${s}.currencyCode`] };
          if ("shopify-add-to-cart" === t)
            return { type: i, fields: [`${s}.id`] };
          if ("shopify-media" === t)
            return r.toLowerCase().endsWith("media")
              ? { type: i, fields: ["...Media"] }
              : {
                  type: i,
                  fields: [
                    `${s}.__typename`,
                    `${s}.url`,
                    `${s}.altText`,
                    `${s}.width`,
                    `${s}.height`,
                  ],
                };
          return { type: i, fields: [s] };
        })(r),
        a = ye(i, t);
      if (a) e.forEach((e) => a.fields.add(e));
      else {
        const e =
          "shopify-variant-selector" === n
            ? "<shopify-variant-selector> must exist within a product context"
            : `Invalid query attribute: ${r.getAttribute(
                "query"
              )} must be within a ${i} context`;
        t.skipQuery ||
          ((r.dataset.shopifySyntaxError = e), console.error(e, r));
      }
    }
    r.childNodes.forEach((r) => {
      he(e, t, r);
    });
  } else fe(e, t, r);
}
function ye(e, t) {
  let r = t;
  for (; null !== r; ) {
    if (r.type === e) return r;
    r = r.domParent;
  }
  return null;
}
function ve(e, t, r) {
  const n = e.currentPage.after ? `after: "${e.currentPage.after}", ` : "",
    i = e.currentPage.before ? `before: "${e.currentPage.before}", ` : "",
    a = [
      n,
      e.currentPage.reverse || e.variables.reverse
        ? `reverse: ${e.currentPage.reverse || e.variables.reverse}, `
        : "",
      i,
    ]
      .filter(Boolean)
      .join(", "),
    s = r ? `type: "${r}", ` : "",
    { sortKey: o } = e.variables;
  return `${i ? "last" : "first"}: ${t}, ${
    o ? `sortKey: ${o}, ` : ""
  } ${s} ${a}`;
}
function me(e) {
  const t = {},
    r = new Set();
  for (const n of e.contexts) {
    if (n.skipQuery) continue;
    const e = ge(n, r),
      i = se(n.type);
    let a = `fragment ${e} on ${"array" === n.kind ? i + "Connection" : i} {\n`;
    "array" === n.kind &&
      (a +=
        "pageInfo { startCursor endCursor hasNextPage hasPreviousPage } nodes {\n");
    const s = [];
    a += be(n, s);
    for (const t of n.contexts) a += we(t, s) + "\n";
    "array" === n.kind && (a += "}\n"), (a += "}\n");
    const o = "regular" === n.kind ? n.type : n.query,
      l = n.alias;
    let c = "",
      u = [],
      d = {};
    if ("regular" === n.kind)
      if (n.variables.gid) {
        const e = `id_${ae(n.variables.gid)}`;
        (c = `${l}: node(id: $${e})`),
          (u = [[e, "ID!"]]),
          (d = { [e]: n.variables.gid });
      } else if (n.variables.handle) {
        const e = `handle_${ae(n.variables.handle)}`;
        (u = [[e, "String!"]]),
          (d = { [e]: n.variables.handle }),
          (c = n.metaobject
            ? `${l}: ${o}(handle: {handle: $${e}, type: "${n.metaobject}"})`
            : `${l}: ${o}(handle: $${e})`);
      } else c = `${l}: ${o}`;
    else if ("array" === n.kind) {
      const e = `first_${ae(n.variables.first + "")}`;
      (c = `${l}: ${o}(${ve(n, `$${e}`, n.metaobject)})`),
        (u = [[e, "Int"]]),
        (d = { [e]: n.variables.first });
    }
    a.includes("SelectedOptions") &&
      u.push(["SelectedOptions", "[SelectedOptionInput!]"]),
      t[e] || (t[e] = []),
      t[e].push({
        fragment: a,
        variables: d,
        topLevelField: c,
        definitions: u,
        extraFragments: s,
      }),
      (t[e][t[e].length - 1].variables.SelectedOptions = []);
  }
  return t;
}
function ge(e, t) {
  const r = [e.type];
  switch (e.kind) {
    case "regular":
      null != e.variables.handle && r.push(ae(e.variables.handle)),
        null != e.query && r.push(ae(e.query));
      break;
    case "array":
      r.push(e.query, ae(e.variables.first + ""));
      break;
    default:
      !(function (e) {
        throw new Error("Unexpected value: " + e);
      })(e);
  }
  return (function (e, t) {
    let r = e,
      n = 0;
    for (; t.has(r); ) r = e + "_" + n++;
    return t.add(r), r;
  })(r.join("_"), t);
}
function be(e, t) {
  let r = "";
  for (const n of e.fields)
    if (n.startsWith("...")) t.push(ie(n.slice(3))), (r += `${$e(e)}${n}\n`);
    else {
      const t = n.split(".").filter((e) => "" !== e),
        i =
          t.join(" { ") +
          " ".repeat(t.length > 0 ? 1 : 0) +
          "}".repeat(t.length - 1);
      r += `${$e(e)}${i}\n`;
    }
  return r;
}
function $e(e) {
  let t = 1,
    r = e;
  for (; r.parent; ) t++, (r = r.parent);
  return " ".repeat(2 * t);
}
function we(e, t) {
  let r = "";
  if ("array" === e.kind) {
    const n = e.query.substring(e.query.indexOf(".") + 1).split("."),
      i = n.join(" { "),
      a = e.query.includes("field.references");
    (r += `${$e(e.parent)}${e.alias}: ${i} (${ve(
      e,
      e.variables.first + ""
    )}) { pageInfo { startCursor endCursor hasNextPage hasPreviousPage } nodes {\n`),
      a && (r += `${$e(e.parent)} ...on ${se(e.type)} {\n`),
      (r += be(e, t)),
      a && (r += `${$e(e.parent)}}`),
      (r += "}".repeat(n.length - 1));
    for (const s of e.contexts) r += we(s, t) + "\n";
    r += `${$e(e.parent)}} }`;
  } else if (e.query) {
    const n = e.query.substring(e.query.indexOf(".") + 1).split(".");
    let i = n.join(" { ");
    e.namespace && e.key
      ? (i += `(namespace: "${e.namespace}", key: "${e.key}")`)
      : e.key && (i += `(key: "${e.key}")`);
    const a = e.query.includes("field.reference");
    a && (i += `{ ...on ${se(e.type)} `),
      (r += `${$e(e.parent)}${e.alias}: ${i} {\n`),
      (r += be(e, t)),
      a && (r += `${$e(e.parent)}}\n`),
      (r += "}".repeat(n.length - 1));
    for (const s of e.contexts) r += we(s, t) + "\n";
    r += `${$e(e.parent)}}`;
  }
  return r;
}
function Ae(e) {
  return /^[a-zA-Z]+$|^[a-zA-Z]+(\.[a-zA-Z]+)*$/.test(
    e.startsWith("!") ? e.slice(1) : e
  );
}
function ke(e, t) {
  if (t(e)) return e;
  for (const r of e.contexts) {
    const e = ke(r, t);
    if (e) return e;
  }
  return null;
}
function xe(e, t) {
  (e.error = Se(e, [t])), Ve(e, t);
}
function Ve(e, t, r) {
  console.error(`${e.localName}: ${t}`);
  const n = Se(e, [t]);
  e.innerHTML = n;
}
function Se(e, t) {
  return 0 === t.length
    ? A`<div style="background-color:#fff;color:red">${e.localName}: Unknown error</div>`
    : 1 === t.length
    ? A`<div style="background-color:#fff;color:red">${e.localName}: ${t[0]}</div>`
    : A`<div style="background-color:#fff;color:red"><div>${
        e.localName
      }:</div><ul><li>${t.join("</li><li>")}</li></ul></div>`;
}
const qe = "shopify-update-data";
var Oe = Object.prototype.hasOwnProperty;
function je(e, t, r) {
  for (r of e.keys()) if (Ce(r, t)) return r;
}
function Ce(e, t) {
  var r, n, i;
  if (e === t) return !0;
  if (e && t && (r = e.constructor) === t.constructor) {
    if (r === Date) return e.getTime() === t.getTime();
    if (r === RegExp) return e.toString() === t.toString();
    if (r === Array) {
      if ((n = e.length) === t.length) for (; n-- && Ce(e[n], t[n]); );
      return -1 === n;
    }
    if (r === Set) {
      if (e.size !== t.size) return !1;
      for (n of e) {
        if ((i = n) && "object" == typeof i && !(i = je(t, i))) return !1;
        if (!t.has(i)) return !1;
      }
      return !0;
    }
    if (r === Map) {
      if (e.size !== t.size) return !1;
      for (n of e) {
        if ((i = n[0]) && "object" == typeof i && !(i = je(t, i))) return !1;
        if (!Ce(n[1], t.get(i))) return !1;
      }
      return !0;
    }
    if (r === ArrayBuffer) (e = new Uint8Array(e)), (t = new Uint8Array(t));
    else if (r === DataView) {
      if ((n = e.byteLength) === t.byteLength)
        for (; n-- && e.getInt8(n) === t.getInt8(n); );
      return -1 === n;
    }
    if (ArrayBuffer.isView(e)) {
      if ((n = e.byteLength) === t.byteLength) for (; n-- && e[n] === t[n]; );
      return -1 === n;
    }
    if (!r || "object" == typeof e) {
      for (r in ((n = 0), e)) {
        if (Oe.call(e, r) && ++n && !Oe.call(t, r)) return !1;
        if (!(r in t) || !Ce(e[r], t[r])) return !1;
      }
      return Object.keys(t).length === n;
    }
  }
  return e != e && t != t;
}
class Data extends HTMLElement {
  constructor() {
    super(...arguments),
      b(this, r),
      b(this, e),
      b(this, t),
      b(this, a),
      $(this, e, null),
      $(this, t, null),
      (this.error = null),
      $(this, a, (e) => {
        var n, a, s;
        if (
          (null == (n = null == e ? void 0 : e.detail) ? void 0 : n.index) &&
          (null == e ? void 0 : e.detail.index) !== this.index
        )
          return;
        if (this.error) return void this.render(this.error);
        if (this.dataset.shopifySyntaxError)
          return void Ve(this, this.dataset.shopifySyntaxError);
        if (!this.dataset.processed)
          return void Ve(this, "Component is not in a context template");
        const o = this.index,
          l = (function (e, t) {
            let r = e;
            for (let n = 0; n < t.length; n++) {
              if (!r || !r[t[n]]) return "";
              r = r[t[n]];
            }
            return r;
          })(
            o
              ? (null == (a = this.context) ? void 0 : a.shopifyData)[
                  parseInt(o, 10)
                ]
              : null == (s = this.context)
              ? void 0
              : s.shopifyData,
            g(this, r, i)
          );
        Ce(l, g(this, t)) || ($(this, t, l), this.render(l));
      });
  }
  connectedCallback() {
    null != this.context
      ? (this.context.addEventListener(qe, g(this, a)), g(this, a).call(this))
      : xe(this, `No matching context found for type: ${g(this, r, n)}`);
  }
  get index() {
    var e;
    if (!this.context) return null;
    const t = Te(this.context.alias);
    return null == (e = this.closest(`[${t}]`)) ? void 0 : e.getAttribute(t);
  }
  disconnectedCallback() {
    this.context && this.context.removeEventListener(qe, g(this, a));
  }
  render(e) {
    this.innerHTML = (null == e ? void 0 : e.toString()) ?? "";
  }
  get queryValue() {
    const e = this.getAttribute("query");
    return (
      e || xe(this, "No query attribute provided."),
      (null == e ? void 0 : e.split(".")) || []
    );
  }
  get context() {
    return g(this, e) || $(this, e, x(this, g(this, r, n))), g(this, e);
  }
}
function Te(e) {
  return `${e}--index`;
}
(e = new WeakMap()),
  (t = new WeakMap()),
  (r = new WeakSet()),
  (n = function () {
    return this.queryValue[0];
  }),
  (i = function () {
    const [, ...e] = this.queryValue;
    return e;
  }),
  (a = new WeakMap()),
  k("data", Data);
const Fe = document.createElement("style");
(Fe.innerHTML =
  "\n  [data-shopify-attribute-error]::after {\n    content: attr(data-shopify-attribute-error);\n    background-color: #fff;\n    color: red;\n  }\n"),
  document.head.appendChild(Fe);
class Store extends V {
  constructor() {
    super({ shadow: !1 }),
      b(this, c),
      b(this, s),
      b(this, o),
      b(this, l),
      b(this, f),
      b(this, p),
      $(this, s, null),
      $(this, o, null),
      (this.queryContextTree = { contexts: [] }),
      (this.queryData = null),
      $(this, l, !1),
      (this.request = async ({ query: e, variables: t }) =>
        await g(this, c, d).request(e, { variables: t })),
      $(this, f, new Map()),
      $(this, p, Ee()),
      (this.query = async ({
        topLevelField: e,
        fragment: t,
        definitions: r,
        variables: n,
        extraFragments: i,
      }) => {
        if (
          (g(this, l) ||
            this.addQueryData({
              topLevelField: e,
              fragment: t,
              definitions: r,
              variables: n,
              extraFragments: i,
            }),
          g(this, p).promise)
        ) {
          if (g(this, l))
            return g(this, p).promise.then(() =>
              this.query({
                topLevelField: e,
                fragment: t,
                definitions: r,
                variables: n,
                extraFragments: i,
              })
            );
        } else
          (g(this, p).promise = Promise.resolve().then(async () => {
            $(this, l, !0);
            const e = (function (e, t) {
                var r, n;
                const i = !(
                  !(null == t ? void 0 : t.language) &&
                  !(null == t ? void 0 : t.country)
                );
                let a = Array.from(e.fragments)
                  .map((e) => `${e}`)
                  .join("\n");
                a += `\nquery DynamicQuery${
                  e.variableDeclarations.size
                    ? `(${Array.from(e.variableDeclarations).join(", ")})`
                    : ""
                }${
                  i
                    ? ` @inContext(language: ${
                        null == (r = t.language)
                          ? void 0
                          : r.toLocaleUpperCase()
                      }, country: ${
                        null == (n = t.country) ? void 0 : n.toUpperCase()
                      })`
                    : ""
                } {\n`;
                for (const [s, o] of e.topLevelFields)
                  a += `${s} {\n${Array.from(o)
                    .map((e) => `...${e}`)
                    .join("\n")}\n}\n`;
                return (a += "}"), a;
              })(g(this, p), {
                language: re(this, "language"),
                country: re(this, "country"),
              }),
              { variables: t } = g(this, p);
            let r = w(this, c, h).call(this, e, t);
            return (
              r ||
                ((r = await g(this, c, d).request(e, { variables: t })),
                r.errors || w(this, c, y).call(this, e, t, r),
                (g(this, p).variables = {})),
              this.dispatchEvent(
                new CustomEvent("data-loaded", {
                  detail: { data: r.data, errors: r.errors },
                })
              ),
              r
            );
          })),
            g(this, p).promise.finally(() => {
              $(this, l, !1), $(this, p, Ee());
            });
        return g(this, p).promise;
      });
  }
  async buyNow(e, t) {
    var r, n;
    let i = [],
      a = "_top";
    "string" == typeof t
      ? (a = t)
      : t && ((i = t.discountCodes ?? []), (a = t.target ?? "_top"));
    const s = (function (e) {
      var t;
      const r = x(e, "product");
      if (!r) throw new Error("Product context not found");
      const n = Te(r.alias),
        i = null == (t = e.closest(`[${n}]`)) ? void 0 : t.getAttribute(n),
        a = r.shopifyData;
      return i ? a[i] : a;
    })(e.target);
    if (!s) throw new Error("Product not found");
    const o = S(this),
      l = o.getAttribute("store-domain");
    let c;
    if ("mock.shop" === l) c = "https://demostore.mock.shop";
    else {
      const e = (null == l ? void 0 : l.includes("://")) ? l : `https://${l}`;
      c = new URL(e).origin;
    }
    const u =
        null == (n = s.selectedOrFirstAvailableVariant)
          ? void 0
          : n.id.substring(
              (null == (r = s.selectedOrFirstAvailableVariant)
                ? void 0
                : r.id.lastIndexOf("/")) + 1
            ),
      d = new URL(`${c}/cart/${u}:1`);
    i.length > 0 && d.searchParams.set("discount", i.join(","));
    const f = o.getAttribute("public-access-token");
    f && d.searchParams.set("access_token", f), window.open(d.toString(), a);
  }
  buildQueryContextTree(e) {
    (this.queryContextTree = (function (e, t) {
      return fe(t, null, e), t;
    })(e, this.queryContextTree)),
      (this.queryData = me(this.queryContextTree));
  }
  updateQueryContext(e, t) {
    const r = (function (e, t) {
      for (const r of e.contexts) {
        if (t(r)) return r;
        for (const e of r.contexts) {
          const r = ke(e, t);
          if (r) return r;
        }
      }
      return null;
    })(this.queryContextTree, e);
    r && t(r), (this.queryData = me(this.queryContextTree));
  }
  addQueryData({
    topLevelField: e,
    fragment: t,
    definitions: r,
    variables: n,
    extraFragments: i,
  }) {
    var a;
    g(this, p).fragments.add(t),
      null == i || i.forEach((e) => g(this, p).fragments.add(e)),
      r.forEach(([e, t]) => g(this, p).variableDeclarations.add(`$${e}: ${t}`)),
      (g(this, p).variables = { ...g(this, p).variables, ...n });
    const s = g(this, p).topLevelFields.get(e) || new Set();
    s.add(
      (null == (a = t.match(/^fragment (\w+) on \w+ {/)) ? void 0 : a[1]) ?? ""
    ),
      g(this, p).topLevelFields.set(e, s);
  }
}
function Ee() {
  return {
    variableDeclarations: new Set(),
    fragments: new Set(),
    variables: {},
    topLevelFields: new Map(),
  };
}
(s = new WeakMap()),
  (o = new WeakMap()),
  (l = new WeakMap()),
  (c = new WeakSet()),
  (u = function () {
    var e, t;
    if (!g(this, s)) {
      const r =
        null == (t = null == (e = window.Shopify) ? void 0 : e.components)
          ? void 0
          : t.config;
      $(this, s, {
        clientName: "Shopify Components",
        storeDomain:
          this.getAttribute("store-domain") ||
          (null == r ? void 0 : r.storeDomain) ||
          "",
        apiVersion:
          this.getAttribute("api-version") ||
          (null == r ? void 0 : r.apiVersion) ||
          "2026-01",
        publicAccessToken:
          this.getAttribute("public-access-token") ||
          (null == r ? void 0 : r.publicAccessToken) ||
          "",
        privateAccessToken: "",
      });
    }
    return g(this, s);
  }),
  (d = function () {
    return (
      g(this, o) || $(this, o, (window.sfapiClient = te(g(this, c, u)))),
      g(this, o)
    );
  }),
  (f = new WeakMap()),
  (p = new WeakMap()),
  (h = function (e, t) {
    const r = JSON.stringify({ query: e, variables: t });
    return g(this, f).get(r + e);
  }),
  (y = function (e, t, r) {
    const n = JSON.stringify({ query: e, variables: t });
    g(this, f).set(n + e, r);
  }),
  k("store", Store);
export { Store };
