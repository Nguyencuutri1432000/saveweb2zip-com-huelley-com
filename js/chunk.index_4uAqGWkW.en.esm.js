import { i as t } from "./chunk.document_wK9XgDsR.esm.js";
import {
  _ as e,
  b as n,
  c as o,
  i as r,
  A as i,
  t as a,
  a as s,
} from "./chunk.errors_C1VNjpXc.esm.js";
import { d as l } from "./chunk.debounce_Cw7GgcT5.esm.js";
import { i as c } from "./chunk.window_UuUx4ot2.esm.js";
import { v as u } from "./chunk.v4_CSBSzmbm.esm.js";
var d,
  p,
  h,
  f,
  m,
  _,
  v,
  g,
  w,
  y,
  b,
  x,
  k = {},
  E = [],
  S = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
  j = Array.isArray;
function P(t, e) {
  for (var n in e) t[n] = e[n];
  return t;
}
function O(t) {
  t && t.parentNode && t.parentNode.removeChild(t);
}
function M(t, e, n) {
  var o,
    r,
    i,
    a = {};
  for (i in e)
    "key" == i ? (o = e[i]) : "ref" == i ? (r = e[i]) : (a[i] = e[i]);
  if (
    (arguments.length > 2 &&
      (a.children = arguments.length > 3 ? d.call(arguments, 2) : n),
    "function" == typeof t && null != t.defaultProps)
  )
    for (i in t.defaultProps) void 0 === a[i] && (a[i] = t.defaultProps[i]);
  return C(t, a, o, r, null);
}
function C(t, e, n, o, r) {
  var i = {
    type: t,
    props: e,
    key: n,
    ref: o,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: null == r ? ++h : r,
    __i: -1,
    __u: 0,
  };
  return null == r && null != p.vnode && p.vnode(i), i;
}
function T(t) {
  return t.children;
}
function I(t, e) {
  (this.props = t), (this.context = e);
}
function A(t, e) {
  if (null == e) return t.__ ? A(t.__, t.__i + 1) : null;
  for (var n; e < t.__k.length; e++)
    if (null != (n = t.__k[e]) && null != n.__e) return n.__e;
  return "function" == typeof t.type ? A(t) : null;
}
function N(t) {
  var e, n;
  if (null != (t = t.__) && null != t.__c) {
    for (t.__e = t.__c.base = null, e = 0; e < t.__k.length; e++)
      if (null != (n = t.__k[e]) && null != n.__e) {
        t.__e = t.__c.base = n.__e;
        break;
      }
    return N(t);
  }
}
function D(t) {
  ((!t.__d && (t.__d = !0) && f.push(t) && !U.__r++) ||
    m != p.debounceRendering) &&
    ((m = p.debounceRendering) || _)(U);
}
function U() {
  for (var t, e, n, o, r, i, a, s = 1; f.length; )
    f.length > s && f.sort(v),
      (t = f.shift()),
      (s = f.length),
      t.__d &&
        ((n = void 0),
        (o = void 0),
        (r = (o = (e = t).__v).__e),
        (i = []),
        (a = []),
        e.__P &&
          (((n = P({}, o)).__v = o.__v + 1),
          p.vnode && p.vnode(n),
          $(
            e.__P,
            n,
            o,
            e.__n,
            e.__P.namespaceURI,
            32 & o.__u ? [r] : null,
            i,
            null == r ? A(o) : r,
            !!(32 & o.__u),
            a
          ),
          (n.__v = o.__v),
          (n.__.__k[n.__i] = n),
          q(i, n, a),
          (o.__e = o.__ = null),
          n.__e != r && N(n)));
  U.__r = 0;
}
function z(t, e, n, o, r, i, a, s, l, c, u) {
  var d,
    p,
    h,
    f,
    m,
    _,
    v,
    g = (o && o.__k) || E,
    w = e.length;
  for (
    l = (function (t, e, n, o, r) {
      var i,
        a,
        s,
        l,
        c,
        u = n.length,
        d = u,
        p = 0;
      for (t.__k = new Array(r), i = 0; i < r; i++)
        null != (a = e[i]) && "boolean" != typeof a && "function" != typeof a
          ? ("string" == typeof a ||
            "number" == typeof a ||
            "bigint" == typeof a ||
            a.constructor == String
              ? (a = t.__k[i] = C(null, a, null, null, null))
              : j(a)
              ? (a = t.__k[i] = C(T, { children: a }, null, null, null))
              : void 0 === a.constructor && a.__b > 0
              ? (a = t.__k[i] =
                  C(a.type, a.props, a.key, a.ref ? a.ref : null, a.__v))
              : (t.__k[i] = a),
            (l = i + p),
            (a.__ = t),
            (a.__b = t.__b + 1),
            (s = null),
            -1 != (c = a.__i = F(a, n, l, d)) &&
              (d--, (s = n[c]) && (s.__u |= 2)),
            null == s || null == s.__v
              ? (-1 == c && (r > u ? p-- : r < u && p++),
                "function" != typeof a.type && (a.__u |= 4))
              : c != l &&
                (c == l - 1
                  ? p--
                  : c == l + 1
                  ? p++
                  : (c > l ? p-- : p++, (a.__u |= 4))))
          : (t.__k[i] = null);
      if (d)
        for (i = 0; i < u; i++)
          null != (s = n[i]) &&
            !(2 & s.__u) &&
            (s.__e == o && (o = A(s)), G(s, s));
      return o;
    })(n, e, g, l, w),
      d = 0;
    d < w;
    d++
  )
    null != (h = n.__k[d]) &&
      ((p = -1 == h.__i ? k : g[h.__i] || k),
      (h.__i = d),
      (_ = $(t, h, p, r, i, a, s, l, c, u)),
      (f = h.__e),
      h.ref &&
        p.ref != h.ref &&
        (p.ref && Y(p.ref, null, h), u.push(h.ref, h.__c || f, h)),
      null == m && null != f && (m = f),
      (v = !!(4 & h.__u)) || p.__k === h.__k
        ? (l = R(h, l, t, v))
        : "function" == typeof h.type && void 0 !== _
        ? (l = _)
        : f && (l = f.nextSibling),
      (h.__u &= -7));
  return (n.__e = m), l;
}
function R(t, e, n, o) {
  var r, i;
  if ("function" == typeof t.type) {
    for (r = t.__k, i = 0; r && i < r.length; i++)
      r[i] && ((r[i].__ = t), (e = R(r[i], e, n, o)));
    return e;
  }
  t.__e != e &&
    (o &&
      (e && t.type && !e.parentNode && (e = A(t)),
      n.insertBefore(t.__e, e || null)),
    (e = t.__e));
  do {
    e = e && e.nextSibling;
  } while (null != e && 8 == e.nodeType);
  return e;
}
function B(t, e) {
  return (
    (e = e || []),
    null == t ||
      "boolean" == typeof t ||
      (j(t)
        ? t.some(function (t) {
            B(t, e);
          })
        : e.push(t)),
    e
  );
}
function F(t, e, n, o) {
  var r,
    i,
    a,
    s = t.key,
    l = t.type,
    c = e[n],
    u = null != c && !(2 & c.__u);
  if ((null === c && null == s) || (u && s == c.key && l == c.type)) return n;
  if (o > (u ? 1 : 0))
    for (r = n - 1, i = n + 1; r >= 0 || i < e.length; )
      if (
        null != (c = e[(a = r >= 0 ? r-- : i++)]) &&
        !(2 & c.__u) &&
        s == c.key &&
        l == c.type
      )
        return a;
  return -1;
}
function H(t, e, n) {
  "-" == e[0]
    ? t.setProperty(e, null == n ? "" : n)
    : (t[e] =
        null == n ? "" : "number" != typeof n || S.test(e) ? n : n + "px");
}
function L(t, e, n, o, r) {
  var i, a;
  t: if ("style" == e)
    if ("string" == typeof n) t.style.cssText = n;
    else {
      if (("string" == typeof o && (t.style.cssText = o = ""), o))
        for (e in o) (n && e in n) || H(t.style, e, "");
      if (n) for (e in n) (o && n[e] == o[e]) || H(t.style, e, n[e]);
    }
  else if ("o" == e[0] && "n" == e[1])
    (i = e != (e = e.replace(g, "$1"))),
      (a = e.toLowerCase()),
      (e =
        a in t || "onFocusOut" == e || "onFocusIn" == e
          ? a.slice(2)
          : e.slice(2)),
      t.l || (t.l = {}),
      (t.l[e + i] = n),
      n
        ? o
          ? (n.u = o.u)
          : ((n.u = w), t.addEventListener(e, i ? b : y, i))
        : t.removeEventListener(e, i ? b : y, i);
  else {
    if ("http://www.w3.org/2000/svg" == r)
      e = e.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (
      "width" != e &&
      "height" != e &&
      "href" != e &&
      "list" != e &&
      "form" != e &&
      "tabIndex" != e &&
      "download" != e &&
      "rowSpan" != e &&
      "colSpan" != e &&
      "role" != e &&
      "popover" != e &&
      e in t
    )
      try {
        t[e] = null == n ? "" : n;
        break t;
      } catch (t) {}
    "function" == typeof n ||
      (null == n || (!1 === n && "-" != e[4])
        ? t.removeAttribute(e)
        : t.setAttribute(e, "popover" == e && 1 == n ? "" : n));
  }
}
function V(t) {
  return function (e) {
    if (this.l) {
      var n = this.l[e.type + t];
      if (null == e.t) e.t = w++;
      else if (e.t < n.u) return;
      return n(p.event ? p.event(e) : e);
    }
  };
}
function $(t, e, n, o, r, i, a, s, l, c) {
  var u,
    d,
    h,
    f,
    m,
    _,
    v,
    g,
    w,
    y,
    b,
    x,
    k,
    E,
    S,
    M,
    C,
    A = e.type;
  if (void 0 !== e.constructor) return null;
  128 & n.__u && ((l = !!(32 & n.__u)), (i = [(s = e.__e = n.__e)])),
    (u = p.__b) && u(e);
  t: if ("function" == typeof A)
    try {
      if (
        ((g = e.props),
        (w = "prototype" in A && A.prototype.render),
        (y = (u = A.contextType) && o[u.__c]),
        (b = u ? (y ? y.props.value : u.__) : o),
        n.__c
          ? (v = (d = e.__c = n.__c).__ = d.__E)
          : (w
              ? (e.__c = d = new A(g, b))
              : ((e.__c = d = new I(g, b)),
                (d.constructor = A),
                (d.render = J)),
            y && y.sub(d),
            d.state || (d.state = {}),
            (d.__n = o),
            (h = d.__d = !0),
            (d.__h = []),
            (d._sb = [])),
        w && null == d.__s && (d.__s = d.state),
        w &&
          null != A.getDerivedStateFromProps &&
          (d.__s == d.state && (d.__s = P({}, d.__s)),
          P(d.__s, A.getDerivedStateFromProps(g, d.__s))),
        (f = d.props),
        (m = d.state),
        (d.__v = e),
        h)
      )
        w &&
          null == A.getDerivedStateFromProps &&
          null != d.componentWillMount &&
          d.componentWillMount(),
          w && null != d.componentDidMount && d.__h.push(d.componentDidMount);
      else {
        if (
          (w &&
            null == A.getDerivedStateFromProps &&
            g !== f &&
            null != d.componentWillReceiveProps &&
            d.componentWillReceiveProps(g, b),
          e.__v == n.__v ||
            (!d.__e &&
              null != d.shouldComponentUpdate &&
              !1 === d.shouldComponentUpdate(g, d.__s, b)))
        ) {
          for (
            e.__v != n.__v && ((d.props = g), (d.state = d.__s), (d.__d = !1)),
              e.__e = n.__e,
              e.__k = n.__k,
              e.__k.some(function (t) {
                t && (t.__ = e);
              }),
              x = 0;
            x < d._sb.length;
            x++
          )
            d.__h.push(d._sb[x]);
          (d._sb = []), d.__h.length && a.push(d);
          break t;
        }
        null != d.componentWillUpdate && d.componentWillUpdate(g, d.__s, b),
          w &&
            null != d.componentDidUpdate &&
            d.__h.push(function () {
              d.componentDidUpdate(f, m, _);
            });
      }
      if (
        ((d.context = b),
        (d.props = g),
        (d.__P = t),
        (d.__e = !1),
        (k = p.__r),
        (E = 0),
        w)
      ) {
        for (
          d.state = d.__s,
            d.__d = !1,
            k && k(e),
            u = d.render(d.props, d.state, d.context),
            S = 0;
          S < d._sb.length;
          S++
        )
          d.__h.push(d._sb[S]);
        d._sb = [];
      } else
        do {
          (d.__d = !1),
            k && k(e),
            (u = d.render(d.props, d.state, d.context)),
            (d.state = d.__s);
        } while (d.__d && ++E < 25);
      (d.state = d.__s),
        null != d.getChildContext && (o = P(P({}, o), d.getChildContext())),
        w &&
          !h &&
          null != d.getSnapshotBeforeUpdate &&
          (_ = d.getSnapshotBeforeUpdate(f, m)),
        (M = u),
        null != u && u.type === T && null == u.key && (M = K(u.props.children)),
        (s = z(t, j(M) ? M : [M], e, n, o, r, i, a, s, l, c)),
        (d.base = e.__e),
        (e.__u &= -161),
        d.__h.length && a.push(d),
        v && (d.__E = d.__ = null);
    } catch (t) {
      if (((e.__v = null), l || null != i))
        if (t.then) {
          for (e.__u |= l ? 160 : 128; s && 8 == s.nodeType && s.nextSibling; )
            s = s.nextSibling;
          (i[i.indexOf(s)] = null), (e.__e = s);
        } else {
          for (C = i.length; C--; ) O(i[C]);
          W(e);
        }
      else (e.__e = n.__e), (e.__k = n.__k), t.then || W(e);
      p.__e(t, e, n);
    }
  else
    null == i && e.__v == n.__v
      ? ((e.__k = n.__k), (e.__e = n.__e))
      : (s = e.__e = X(n.__e, e, n, o, r, i, a, l, c));
  return (u = p.diffed) && u(e), 128 & e.__u ? void 0 : s;
}
function W(t) {
  t && t.__c && (t.__c.__e = !0), t && t.__k && t.__k.forEach(W);
}
function q(t, e, n) {
  for (var o = 0; o < n.length; o++) Y(n[o], n[++o], n[++o]);
  p.__c && p.__c(e, t),
    t.some(function (e) {
      try {
        (t = e.__h),
          (e.__h = []),
          t.some(function (t) {
            t.call(e);
          });
      } catch (t) {
        p.__e(t, e.__v);
      }
    });
}
function K(t) {
  return "object" != typeof t || null == t || (t.__b && t.__b > 0)
    ? t
    : j(t)
    ? t.map(K)
    : P({}, t);
}
function X(t, e, n, o, r, i, a, s, l) {
  var c,
    u,
    h,
    f,
    m,
    _,
    v,
    g = n.props || k,
    w = e.props,
    y = e.type;
  if (
    ("svg" == y
      ? (r = "http://www.w3.org/2000/svg")
      : "math" == y
      ? (r = "http://www.w3.org/1998/Math/MathML")
      : r || (r = "http://www.w3.org/1999/xhtml"),
    null != i)
  )
    for (c = 0; c < i.length; c++)
      if (
        (m = i[c]) &&
        "setAttribute" in m == !!y &&
        (y ? m.localName == y : 3 == m.nodeType)
      ) {
        (t = m), (i[c] = null);
        break;
      }
  if (null == t) {
    if (null == y) return document.createTextNode(w);
    (t = document.createElementNS(r, y, w.is && w)),
      s && (p.__m && p.__m(e, i), (s = !1)),
      (i = null);
  }
  if (null == y) g === w || (s && t.data == w) || (t.data = w);
  else {
    if (((i = i && d.call(t.childNodes)), !s && null != i))
      for (g = {}, c = 0; c < t.attributes.length; c++)
        g[(m = t.attributes[c]).name] = m.value;
    for (c in g)
      if (((m = g[c]), "children" == c));
      else if ("dangerouslySetInnerHTML" == c) h = m;
      else if (!(c in w)) {
        if (
          ("value" == c && "defaultValue" in w) ||
          ("checked" == c && "defaultChecked" in w)
        )
          continue;
        L(t, c, null, m, r);
      }
    for (c in w)
      (m = w[c]),
        "children" == c
          ? (f = m)
          : "dangerouslySetInnerHTML" == c
          ? (u = m)
          : "value" == c
          ? (_ = m)
          : "checked" == c
          ? (v = m)
          : (s && "function" != typeof m) || g[c] === m || L(t, c, m, g[c], r);
    if (u)
      s ||
        (h && (u.__html == h.__html || u.__html == t.innerHTML)) ||
        (t.innerHTML = u.__html),
        (e.__k = []);
    else if (
      (h && (t.innerHTML = ""),
      z(
        "template" == e.type ? t.content : t,
        j(f) ? f : [f],
        e,
        n,
        o,
        "foreignObject" == y ? "http://www.w3.org/1999/xhtml" : r,
        i,
        a,
        i ? i[0] : n.__k && A(n, 0),
        s,
        l
      ),
      null != i)
    )
      for (c = i.length; c--; ) O(i[c]);
    s ||
      ((c = "value"),
      "progress" == y && null == _
        ? t.removeAttribute("value")
        : null != _ &&
          (_ !== t[c] ||
            ("progress" == y && !_) ||
            ("option" == y && _ != g[c])) &&
          L(t, c, _, g[c], r),
      (c = "checked"),
      null != v && v != t[c] && L(t, c, v, g[c], r));
  }
  return t;
}
function Y(t, e, n) {
  try {
    if ("function" == typeof t) {
      var o = "function" == typeof t.__u;
      o && t.__u(), (o && null == e) || (t.__u = t(e));
    } else t.current = e;
  } catch (t) {
    p.__e(t, n);
  }
}
function G(t, e, n) {
  var o, r;
  if (
    (p.unmount && p.unmount(t),
    (o = t.ref) && ((o.current && o.current != t.__e) || Y(o, null, e)),
    null != (o = t.__c))
  ) {
    if (o.componentWillUnmount)
      try {
        o.componentWillUnmount();
      } catch (t) {
        p.__e(t, e);
      }
    o.base = o.__P = null;
  }
  if ((o = t.__k))
    for (r = 0; r < o.length; r++)
      o[r] && G(o[r], e, n || "function" != typeof t.type);
  n || O(t.__e), (t.__c = t.__ = t.__e = void 0);
}
function J(t, e, n) {
  return this.constructor(t, n);
}
function Z(t, e, n) {
  var o, r, i, a;
  e == document && (e = document.documentElement),
    p.__ && p.__(t, e),
    (r = (o = "function" == typeof n) ? null : e.__k),
    (i = []),
    (a = []),
    $(
      e,
      (t = ((!o && n) || e).__k = M(T, null, [t])),
      r || k,
      k,
      e.namespaceURI,
      !o && n ? [n] : r ? null : e.firstChild ? d.call(e.childNodes) : null,
      i,
      !o && n ? n : r ? r.__e : e.firstChild,
      o,
      a
    ),
    q(i, t, a);
}
function Q(t, e, n) {
  var o,
    r,
    i,
    a,
    s = P({}, t.props);
  for (i in (t.type && t.type.defaultProps && (a = t.type.defaultProps), e))
    "key" == i
      ? (o = e[i])
      : "ref" == i
      ? (r = e[i])
      : (s[i] = void 0 === e[i] && null != a ? a[i] : e[i]);
  return (
    arguments.length > 2 &&
      (s.children = arguments.length > 3 ? d.call(arguments, 2) : n),
    C(t.type, s, o || t.key, r || t.ref, null)
  );
}
function tt(t) {
  function e(t) {
    var n, o;
    return (
      this.getChildContext ||
        ((n = new Set()),
        ((o = {})[e.__c] = this),
        (this.getChildContext = function () {
          return o;
        }),
        (this.componentWillUnmount = function () {
          n = null;
        }),
        (this.shouldComponentUpdate = function (t) {
          this.props.value != t.value &&
            n.forEach(function (t) {
              (t.__e = !0), D(t);
            });
        }),
        (this.sub = function (t) {
          n.add(t);
          var e = t.componentWillUnmount;
          t.componentWillUnmount = function () {
            n && n.delete(t), e && e.call(t);
          };
        })),
      t.children
    );
  }
  return (
    (e.__c = "__cC" + x++),
    (e.__ = t),
    (e.Provider =
      e.__l =
      (e.Consumer = function (t, e) {
        return t.children(e);
      }).contextType =
        e),
    e
  );
}
(d = E.slice),
  (p = {
    __e: function (t, e, n, o) {
      for (var r, i, a; (e = e.__); )
        if ((r = e.__c) && !r.__)
          try {
            if (
              ((i = r.constructor) &&
                null != i.getDerivedStateFromError &&
                (r.setState(i.getDerivedStateFromError(t)), (a = r.__d)),
              null != r.componentDidCatch &&
                (r.componentDidCatch(t, o || {}), (a = r.__d)),
              a)
            )
              return (r.__E = r);
          } catch (e) {
            t = e;
          }
      throw t;
    },
  }),
  (h = 0),
  (I.prototype.setState = function (t, e) {
    var n;
    (n =
      null != this.__s && this.__s != this.state
        ? this.__s
        : (this.__s = P({}, this.state))),
      "function" == typeof t && (t = t(P({}, n), this.props)),
      t && P(n, t),
      null != t && this.__v && (e && this._sb.push(e), D(this));
  }),
  (I.prototype.forceUpdate = function (t) {
    this.__v && ((this.__e = !0), t && this.__h.push(t), D(this));
  }),
  (I.prototype.render = T),
  (f = []),
  (_ =
    "function" == typeof Promise
      ? Promise.prototype.then.bind(Promise.resolve())
      : setTimeout),
  (v = function (t, e) {
    return t.__v.__b - e.__v.__b;
  }),
  (U.__r = 0),
  (g = /(PointerCapture)$|Capture$/i),
  (w = 0),
  (y = V(!1)),
  (b = V(!0)),
  (x = 0);
var et = 0;
function nt(t, e, n, o, r, i) {
  e || (e = {});
  var a,
    s,
    l = e;
  if ("ref" in l)
    for (s in ((l = {}), e)) "ref" == s ? (a = e[s]) : (l[s] = e[s]);
  var c = {
    type: t,
    props: l,
    key: n,
    ref: a,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: --et,
    __i: -1,
    __u: 0,
    __source: r,
    __self: i,
  };
  if ("function" == typeof t && (a = t.defaultProps))
    for (s in a) void 0 === l[s] && (l[s] = a[s]);
  return p.vnode && p.vnode(c), c;
}
var ot,
  rt,
  it,
  at,
  st = 0,
  lt = [],
  ct = p,
  ut = ct.__b,
  dt = ct.__r,
  pt = ct.diffed,
  ht = ct.__c,
  ft = ct.unmount,
  mt = ct.__;
function _t(t, e) {
  ct.__h && ct.__h(rt, t, st || e), (st = 0);
  var n = rt.__H || (rt.__H = { __: [], __h: [] });
  return t >= n.__.length && n.__.push({}), n.__[t];
}
function vt(t) {
  return (st = 1), gt(It, t);
}
function gt(t, e, n) {
  var o = _t(ot++, 2);
  if (
    ((o.t = t),
    !o.__c &&
      ((o.__ = [
        n ? n(e) : It(void 0, e),
        function (t) {
          var e = o.__N ? o.__N[0] : o.__[0],
            n = o.t(e, t);
          e !== n && ((o.__N = [n, o.__[1]]), o.__c.setState({}));
        },
      ]),
      (o.__c = rt),
      !rt.__f))
  ) {
    var r = function (t, e, n) {
      if (!o.__c.__H) return !0;
      var r = o.__c.__H.__.filter(function (t) {
        return !!t.__c;
      });
      if (
        r.every(function (t) {
          return !t.__N;
        })
      )
        return !i || i.call(this, t, e, n);
      var a = o.__c.props !== t;
      return (
        r.forEach(function (t) {
          if (t.__N) {
            var e = t.__[0];
            (t.__ = t.__N), (t.__N = void 0), e !== t.__[0] && (a = !0);
          }
        }),
        (i && i.call(this, t, e, n)) || a
      );
    };
    rt.__f = !0;
    var i = rt.shouldComponentUpdate,
      a = rt.componentWillUpdate;
    (rt.componentWillUpdate = function (t, e, n) {
      if (this.__e) {
        var o = i;
        (i = void 0), r(t, e, n), (i = o);
      }
      a && a.call(this, t, e, n);
    }),
      (rt.shouldComponentUpdate = r);
  }
  return o.__N || o.__;
}
function wt(t, e) {
  var n = _t(ot++, 3);
  !ct.__s && Tt(n.__H, e) && ((n.__ = t), (n.u = e), rt.__H.__h.push(n));
}
function yt(t, e) {
  var n = _t(ot++, 4);
  !ct.__s && Tt(n.__H, e) && ((n.__ = t), (n.u = e), rt.__h.push(n));
}
function bt(t) {
  return (
    (st = 5),
    kt(function () {
      return { current: t };
    }, [])
  );
}
function xt(t, e, n) {
  (st = 6),
    yt(
      function () {
        if ("function" == typeof t) {
          var n = t(e());
          return function () {
            t(null), n && "function" == typeof n && n();
          };
        }
        if (t)
          return (
            (t.current = e()),
            function () {
              return (t.current = null);
            }
          );
      },
      null == n ? n : n.concat(t)
    );
}
function kt(t, e) {
  var n = _t(ot++, 7);
  return Tt(n.__H, e) && ((n.__ = t()), (n.__H = e), (n.__h = t)), n.__;
}
function Et(t, e) {
  return (
    (st = 8),
    kt(function () {
      return t;
    }, e)
  );
}
function St(t) {
  var e = rt.context[t.__c],
    n = _t(ot++, 9);
  return (
    (n.c = t),
    e ? (null == n.__ && ((n.__ = !0), e.sub(rt)), e.props.value) : t.__
  );
}
function jt() {
  for (var t; (t = lt.shift()); )
    if (t.__P && t.__H)
      try {
        t.__H.__h.forEach(Mt), t.__H.__h.forEach(Ct), (t.__H.__h = []);
      } catch (e) {
        (t.__H.__h = []), ct.__e(e, t.__v);
      }
}
(ct.__b = function (t) {
  (rt = null), ut && ut(t);
}),
  (ct.__ = function (t, e) {
    t && e.__k && e.__k.__m && (t.__m = e.__k.__m), mt && mt(t, e);
  }),
  (ct.__r = function (t) {
    dt && dt(t), (ot = 0);
    var e = (rt = t.__c).__H;
    e &&
      (it === rt
        ? ((e.__h = []),
          (rt.__h = []),
          e.__.forEach(function (t) {
            t.__N && (t.__ = t.__N), (t.u = t.__N = void 0);
          }))
        : (e.__h.forEach(Mt), e.__h.forEach(Ct), (e.__h = []), (ot = 0))),
      (it = rt);
  }),
  (ct.diffed = function (t) {
    pt && pt(t);
    var e = t.__c;
    e &&
      e.__H &&
      (e.__H.__h.length &&
        ((1 !== lt.push(e) && at === ct.requestAnimationFrame) ||
          ((at = ct.requestAnimationFrame) || Ot)(jt)),
      e.__H.__.forEach(function (t) {
        t.u && (t.__H = t.u), (t.u = void 0);
      })),
      (it = rt = null);
  }),
  (ct.__c = function (t, e) {
    e.some(function (t) {
      try {
        t.__h.forEach(Mt),
          (t.__h = t.__h.filter(function (t) {
            return !t.__ || Ct(t);
          }));
      } catch (n) {
        e.some(function (t) {
          t.__h && (t.__h = []);
        }),
          (e = []),
          ct.__e(n, t.__v);
      }
    }),
      ht && ht(t, e);
  }),
  (ct.unmount = function (t) {
    ft && ft(t);
    var e,
      n = t.__c;
    n &&
      n.__H &&
      (n.__H.__.forEach(function (t) {
        try {
          Mt(t);
        } catch (t) {
          e = t;
        }
      }),
      (n.__H = void 0),
      e && ct.__e(e, n.__v));
  });
var Pt = "function" == typeof requestAnimationFrame;
function Ot(t) {
  var e,
    n = function () {
      clearTimeout(o), Pt && cancelAnimationFrame(e), setTimeout(t);
    },
    o = setTimeout(n, 35);
  Pt && (e = requestAnimationFrame(n));
}
function Mt(t) {
  var e = rt,
    n = t.__c;
  "function" == typeof n && ((t.__c = void 0), n()), (rt = e);
}
function Ct(t) {
  var e = rt;
  (t.__c = t.__()), (rt = e);
}
function Tt(t, e) {
  return (
    !t ||
    t.length !== e.length ||
    e.some(function (e, n) {
      return e !== t[n];
    })
  );
}
function It(t, e) {
  return "function" == typeof e ? e(t) : e;
}
function At(t, e) {
  for (var n in e) t[n] = e[n];
  return t;
}
function Nt(t, e) {
  for (var n in t) if ("__source" !== n && !(n in e)) return !0;
  for (var o in e) if ("__source" !== o && t[o] !== e[o]) return !0;
  return !1;
}
function Dt(t, e) {
  (this.props = t), (this.context = e);
}
((Dt.prototype = new I()).isPureReactComponent = !0),
  (Dt.prototype.shouldComponentUpdate = function (t, e) {
    return Nt(this.props, t) || Nt(this.state, e);
  });
var Ut = p.__b;
p.__b = function (t) {
  t.type && t.type.__f && t.ref && ((t.props.ref = t.ref), (t.ref = null)),
    Ut && Ut(t);
};
var zt =
  ("undefined" != typeof Symbol &&
    Symbol.for &&
    Symbol.for("react.forward_ref")) ||
  3911;
function Rt(t) {
  function e(e) {
    var n = At({}, e);
    return delete n.ref, t(n, e.ref || null);
  }
  return (
    (e.$$typeof = zt),
    (e.render = t),
    (e.prototype.isReactComponent = e.__f = !0),
    (e.displayName = "ForwardRef(" + (t.displayName || t.name) + ")"),
    e
  );
}
var Bt = p.__e;
p.__e = function (t, e, n, o) {
  if (t.then)
    for (var r, i = e; (i = i.__); )
      if ((r = i.__c) && r.__c)
        return null == e.__e && ((e.__e = n.__e), (e.__k = n.__k)), r.__c(t, e);
  Bt(t, e, n, o);
};
var Ft = p.unmount;
function Ht(t, e, n) {
  return (
    t &&
      (t.__c &&
        t.__c.__H &&
        (t.__c.__H.__.forEach(function (t) {
          "function" == typeof t.__c && t.__c();
        }),
        (t.__c.__H = null)),
      null != (t = At({}, t)).__c &&
        (t.__c.__P === n && (t.__c.__P = e), (t.__c.__e = !0), (t.__c = null)),
      (t.__k =
        t.__k &&
        t.__k.map(function (t) {
          return Ht(t, e, n);
        }))),
    t
  );
}
function Lt(t, e, n) {
  return (
    t &&
      n &&
      ((t.__v = null),
      (t.__k =
        t.__k &&
        t.__k.map(function (t) {
          return Lt(t, e, n);
        })),
      t.__c &&
        t.__c.__P === e &&
        (t.__e && n.appendChild(t.__e), (t.__c.__e = !0), (t.__c.__P = n))),
    t
  );
}
function Vt() {
  (this.__u = 0), (this.o = null), (this.__b = null);
}
function $t(t) {
  var e = t.__.__c;
  return e && e.__a && e.__a(t);
}
function Wt() {
  (this.i = null), (this.l = null);
}
(p.unmount = function (t) {
  var e = t.__c;
  e && e.__R && e.__R(), e && 32 & t.__u && (t.type = null), Ft && Ft(t);
}),
  ((Vt.prototype = new I()).__c = function (t, e) {
    var n = e.__c,
      o = this;
    null == o.o && (o.o = []), o.o.push(n);
    var r = $t(o.__v),
      i = !1,
      a = function () {
        i || ((i = !0), (n.__R = null), r ? r(s) : s());
      };
    n.__R = a;
    var s = function () {
      if (!--o.__u) {
        if (o.state.__a) {
          var t = o.state.__a;
          o.__v.__k[0] = Lt(t, t.__c.__P, t.__c.__O);
        }
        var e;
        for (o.setState({ __a: (o.__b = null) }); (e = o.o.pop()); )
          e.forceUpdate();
      }
    };
    o.__u++ || 32 & e.__u || o.setState({ __a: (o.__b = o.__v.__k[0]) }),
      t.then(a, a);
  }),
  (Vt.prototype.componentWillUnmount = function () {
    this.o = [];
  }),
  (Vt.prototype.render = function (t, e) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"),
          o = this.__v.__k[0].__c;
        this.__v.__k[0] = Ht(this.__b, n, (o.__O = o.__P));
      }
      this.__b = null;
    }
    var r = e.__a && M(T, null, t.fallback);
    return r && (r.__u &= -33), [M(T, null, e.__a ? null : t.children), r];
  });
var qt = function (t, e, n) {
  if (
    (++n[1] === n[0] && t.l.delete(e),
    t.props.revealOrder && ("t" !== t.props.revealOrder[0] || !t.l.size))
  )
    for (n = t.i; n; ) {
      for (; n.length > 3; ) n.pop()();
      if (n[1] < n[0]) break;
      t.i = n = n[2];
    }
};
function Kt(t) {
  return (
    (this.getChildContext = function () {
      return t.context;
    }),
    t.children
  );
}
function Xt(t) {
  var e = this,
    n = t.h;
  if (
    ((e.componentWillUnmount = function () {
      Z(null, e.v), (e.v = null), (e.h = null);
    }),
    e.h && e.h !== n && e.componentWillUnmount(),
    !e.v)
  ) {
    for (var o = e.__v; null !== o && !o.__m && null !== o.__; ) o = o.__;
    (e.h = n),
      (e.v = {
        nodeType: 1,
        parentNode: n,
        childNodes: [],
        __k: { __m: o.__m },
        contains: function () {
          return !0;
        },
        insertBefore: function (t, n) {
          this.childNodes.push(t), e.h.insertBefore(t, n);
        },
        removeChild: function (t) {
          this.childNodes.splice(this.childNodes.indexOf(t) >>> 1, 1),
            e.h.removeChild(t);
        },
      });
  }
  Z(M(Kt, { context: e.context }, t.__v), e.v);
}
function Yt(t, e) {
  var n = M(Xt, { __v: t, h: e });
  return (n.containerInfo = e), n;
}
((Wt.prototype = new I()).__a = function (t) {
  var e = this,
    n = $t(e.__v),
    o = e.l.get(t);
  return (
    o[0]++,
    function (r) {
      var i = function () {
        e.props.revealOrder ? (o.push(r), qt(e, t, o)) : r();
      };
      n ? n(i) : i();
    }
  );
}),
  (Wt.prototype.render = function (t) {
    (this.i = null), (this.l = new Map());
    var e = B(t.children);
    t.revealOrder && "b" === t.revealOrder[0] && e.reverse();
    for (var n = e.length; n--; ) this.l.set(e[n], (this.i = [1, 0, this.i]));
    return t.children;
  }),
  (Wt.prototype.componentDidUpdate = Wt.prototype.componentDidMount =
    function () {
      var t = this;
      this.l.forEach(function (e, n) {
        qt(t, n, e);
      });
    });
var Gt =
    ("undefined" != typeof Symbol &&
      Symbol.for &&
      Symbol.for("react.element")) ||
    60103,
  Jt =
    /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,
  Zt = /^on(Ani|Tra|Tou|BeforeInp|Compo)/,
  Qt = /[A-Z0-9]/g,
  te = "undefined" != typeof document,
  ee = function (t) {
    return (
      "undefined" != typeof Symbol && "symbol" == typeof Symbol()
        ? /fil|che|rad/
        : /fil|che|ra/
    ).test(t);
  };
(I.prototype.isReactComponent = {}),
  [
    "componentWillMount",
    "componentWillReceiveProps",
    "componentWillUpdate",
  ].forEach(function (t) {
    Object.defineProperty(I.prototype, t, {
      configurable: !0,
      get: function () {
        return this["UNSAFE_" + t];
      },
      set: function (e) {
        Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: e,
        });
      },
    });
  });
var ne = p.event;
function oe() {}
function re() {
  return this.cancelBubble;
}
function ie() {
  return this.defaultPrevented;
}
p.event = function (t) {
  return (
    ne && (t = ne(t)),
    (t.persist = oe),
    (t.isPropagationStopped = re),
    (t.isDefaultPrevented = ie),
    (t.nativeEvent = t)
  );
};
var ae = {
    enumerable: !1,
    configurable: !0,
    get: function () {
      return this.class;
    },
  },
  se = p.vnode;
p.vnode = function (t) {
  "string" == typeof t.type &&
    (function (t) {
      var e = t.props,
        n = t.type,
        o = {},
        r = -1 === n.indexOf("-");
      for (var i in e) {
        var a = e[i];
        if (
          !(
            ("value" === i && "defaultValue" in e && null == a) ||
            (te && "children" === i && "noscript" === n) ||
            "class" === i ||
            "className" === i
          )
        ) {
          var s = i.toLowerCase();
          "defaultValue" === i && "value" in e && null == e.value
            ? (i = "value")
            : "download" === i && !0 === a
            ? (a = "")
            : "translate" === s && "no" === a
            ? (a = !1)
            : "o" === s[0] && "n" === s[1]
            ? "ondoubleclick" === s
              ? (i = "ondblclick")
              : "onchange" !== s ||
                ("input" !== n && "textarea" !== n) ||
                ee(e.type)
              ? "onfocus" === s
                ? (i = "onfocusin")
                : "onblur" === s
                ? (i = "onfocusout")
                : Zt.test(i) && (i = s)
              : (s = i = "oninput")
            : r && Jt.test(i)
            ? (i = i.replace(Qt, "-$&").toLowerCase())
            : null === a && (a = void 0),
            "oninput" === s && o[(i = s)] && (i = "oninputCapture"),
            (o[i] = a);
        }
      }
      "select" == n &&
        o.multiple &&
        Array.isArray(o.value) &&
        (o.value = B(e.children).forEach(function (t) {
          t.props.selected = -1 != o.value.indexOf(t.props.value);
        })),
        "select" == n &&
          null != o.defaultValue &&
          (o.value = B(e.children).forEach(function (t) {
            t.props.selected = o.multiple
              ? -1 != o.defaultValue.indexOf(t.props.value)
              : o.defaultValue == t.props.value;
          })),
        e.class && !e.className
          ? ((o.class = e.class), Object.defineProperty(o, "className", ae))
          : ((e.className && !e.class) || (e.class && e.className)) &&
            (o.class = o.className = e.className),
        (t.props = o);
    })(t),
    (t.$$typeof = Gt),
    se && se(t);
};
var le = p.__r;
p.__r = function (t) {
  le && le(t), t.__c;
};
var ce = p.diffed;
(p.diffed = function (t) {
  ce && ce(t);
  var e = t.props,
    n = t.__e;
  null != n &&
    "textarea" === t.type &&
    "value" in e &&
    e.value !== n.value &&
    (n.value = null == e.value ? "" : e.value);
}),
  (function () {
    if ("undefined" != typeof document && !("adoptedStyleSheets" in document)) {
      var t = "ShadyCSS" in window && !ShadyCSS.nativeShadow,
        e = document.implementation.createHTMLDocument(""),
        n = new WeakMap(),
        o = "object" == typeof DOMException ? Error : DOMException,
        r = Object.defineProperty,
        i = Array.prototype.forEach,
        a = /@import.+?;?$/gm,
        s = CSSStyleSheet.prototype;
      (s.replace = function () {
        return Promise.reject(
          new o("Can't call replace on non-constructed CSSStyleSheets.")
        );
      }),
        (s.replaceSync = function () {
          throw new o(
            "Failed to execute 'replaceSync' on 'CSSStyleSheet': Can't call replaceSync on non-constructed CSSStyleSheets."
          );
        });
      var l = new WeakMap(),
        c = new WeakMap(),
        u = new WeakMap(),
        d = new WeakMap(),
        p = P.prototype;
      (p.replace = function (t) {
        try {
          return this.replaceSync(t), Promise.resolve(this);
        } catch (t) {
          return Promise.reject(t);
        }
      }),
        (p.replaceSync = function (t) {
          if ((j(this), "string" == typeof t)) {
            var e = this;
            (l.get(e).textContent = (function (t) {
              var e = t.replace(a, "");
              return (
                e !== t &&
                  console.warn(
                    "@import rules are not allowed here. See https://github.com/WICG/construct-stylesheets/issues/119#issuecomment-588352418"
                  ),
                e.trim()
              );
            })(t)),
              d.set(e, []),
              c.get(e).forEach(function (t) {
                t.isConnected() && S(e, E(e, t));
              });
          }
        }),
        r(p, "cssRules", {
          configurable: !0,
          enumerable: !0,
          get: function () {
            return j(this), l.get(this).sheet.cssRules;
          },
        }),
        r(p, "media", {
          configurable: !0,
          enumerable: !0,
          get: function () {
            return j(this), l.get(this).sheet.media;
          },
        }),
        ["addRule", "deleteRule", "insertRule", "removeRule"].forEach(function (
          t
        ) {
          p[t] = function () {
            var e = this;
            j(e);
            var n = arguments;
            d.get(e).push({ method: t, args: n }),
              c.get(e).forEach(function (o) {
                if (o.isConnected()) {
                  var r = E(e, o).sheet;
                  r[t].apply(r, n);
                }
              });
            var o = l.get(e).sheet;
            return o[t].apply(o, n);
          };
        }),
        r(P, Symbol.hasInstance, { configurable: !0, value: x });
      var h = { childList: !0, subtree: !0 },
        f = new WeakMap(),
        m = new WeakMap(),
        _ = new WeakMap(),
        v = new WeakMap();
      if (
        ((A.prototype = {
          isConnected: function () {
            var t = m.get(this);
            return t instanceof Document
              ? "loading" !== t.readyState
              : (function (t) {
                  return "isConnected" in t
                    ? t.isConnected
                    : document.contains(t);
                })(t.host);
          },
          connect: function () {
            var t = T(this);
            v.get(this).observe(t, h),
              _.get(this).length > 0 && I(this),
              C(t, function (t) {
                O(t).connect();
              });
          },
          disconnect: function () {
            v.get(this).disconnect();
          },
          update: function (t) {
            var e = this,
              n = m.get(e) === document ? "Document" : "ShadowRoot";
            if (!Array.isArray(t))
              throw new TypeError(
                "Failed to set the 'adoptedStyleSheets' property on " +
                  n +
                  ": Iterator getter is not callable."
              );
            if (!t.every(x))
              throw new TypeError(
                "Failed to set the 'adoptedStyleSheets' property on " +
                  n +
                  ": Failed to convert value to 'CSSStyleSheet'"
              );
            if (t.some(k))
              throw new TypeError(
                "Failed to set the 'adoptedStyleSheets' property on " +
                  n +
                  ": Can't adopt non-constructed stylesheets"
              );
            e.sheets = t;
            var o,
              r,
              i = _.get(e),
              a = (o = t).filter(function (t, e) {
                return o.indexOf(t) === e;
              });
            ((r = a),
            i.filter(function (t) {
              return -1 === r.indexOf(t);
            })).forEach(function (t) {
              var n;
              (n = E(t, e)).parentNode.removeChild(n),
                (function (t, e) {
                  u.get(t).delete(e),
                    c.set(
                      t,
                      c.get(t).filter(function (t) {
                        return t !== e;
                      })
                    );
                })(t, e);
            }),
              _.set(e, a),
              e.isConnected() && a.length > 0 && I(e);
          },
        }),
        (window.CSSStyleSheet = P),
        M(Document),
        "ShadowRoot" in window)
      ) {
        M(ShadowRoot);
        var g = Element.prototype,
          w = g.attachShadow;
        g.attachShadow = function (t) {
          var e = w.call(this, t);
          return "closed" === t.mode && n.set(this, e), e;
        };
      }
      var y = O(document);
      y.isConnected()
        ? y.connect()
        : document.addEventListener("DOMContentLoaded", y.connect.bind(y));
    }
    function b(t) {
      return t.shadowRoot || n.get(t);
    }
    function x(t) {
      return "object" == typeof t && (p.isPrototypeOf(t) || s.isPrototypeOf(t));
    }
    function k(t) {
      return "object" == typeof t && s.isPrototypeOf(t);
    }
    function E(t, e) {
      return u.get(t).get(e);
    }
    function S(t, e) {
      requestAnimationFrame(function () {
        (e.textContent = l.get(t).textContent),
          d.get(t).forEach(function (t) {
            return e.sheet[t.method].apply(e.sheet, t.args);
          });
      });
    }
    function j(t) {
      if (!l.has(t)) throw new TypeError("Illegal invocation");
    }
    function P() {
      var t = this,
        n = document.createElement("style");
      e.body.appendChild(n),
        l.set(t, n),
        c.set(t, []),
        u.set(t, new WeakMap()),
        d.set(t, []);
    }
    function O(t) {
      var e = f.get(t);
      return e || ((e = new A(t)), f.set(t, e)), e;
    }
    function M(t) {
      r(t.prototype, "adoptedStyleSheets", {
        configurable: !0,
        enumerable: !0,
        get: function () {
          return O(this).sheets;
        },
        set: function (t) {
          O(this).update(t);
        },
      });
    }
    function C(t, e) {
      for (
        var n = document.createNodeIterator(
            t,
            NodeFilter.SHOW_ELEMENT,
            function (t) {
              return b(t) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            },
            null,
            !1
          ),
          o = void 0;
        (o = n.nextNode());

      )
        e(b(o));
    }
    function T(t) {
      var e = m.get(t);
      return e instanceof Document ? e.body : e;
    }
    function I(t) {
      var e = document.createDocumentFragment(),
        n = _.get(t),
        o = v.get(t),
        r = T(t);
      o.disconnect(),
        n.forEach(function (n) {
          e.appendChild(
            E(n, t) ||
              (function (t, e) {
                var n = document.createElement("style");
                return u.get(t).set(e, n), c.get(t).push(e), n;
              })(n, t)
          );
        }),
        r.insertBefore(e, null),
        o.observe(r, h),
        n.forEach(function (e) {
          S(e, E(e, t));
        });
    }
    function A(e) {
      var n = this;
      (n.sheets = []),
        m.set(n, e),
        _.set(n, []),
        v.set(
          n,
          new MutationObserver(function (e, o) {
            document
              ? e.forEach(function (e) {
                  t ||
                    i.call(e.addedNodes, function (t) {
                      t instanceof Element &&
                        C(t, function (t) {
                          O(t).connect();
                        });
                    }),
                    i.call(e.removedNodes, function (e) {
                      e instanceof Element &&
                        ((function (t, e) {
                          return (
                            e instanceof HTMLStyleElement &&
                            _.get(t).some(function (e) {
                              return E(e, t);
                            })
                          );
                        })(n, e) && I(n),
                        t ||
                          C(e, function (t) {
                            O(t).disconnect();
                          }));
                    });
                })
              : o.disconnect();
          })
        );
    }
  })();
const ue = tt({
    client: void 0,
    leaveBreadcrumb: () => {
      throw new Error(
        "Invalid attempt to call leaveBreadcrumb outside of context."
      );
    },
    notify: () => {
      throw new Error("Invalid attempt to call notify outside of context.");
    },
  }),
  de = () => {
    const t = St(ue);
    if (!t)
      throw new Error(
        "Invalid attempt to use useBugsnag outside of BugsnagProvider."
      );
    return t;
  };
var pe =
  '*,::backdrop,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:#3b82f680;--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/*,:after,:before{border:0 solid;box-sizing:border-box}:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:GTStandard-M,sans-serif;font-variation-settings:normal;line-height:1.5;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:initial}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:initial;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:initial}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{font-family:GTStandard-M,sans-serif}:host([data-nametag=shop-portal-provider]){all:initial!important}:host(shopify-payment-terms){font-family:inherit}.\\!container{width:100%!important}.container{width:100%}@media (min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media (min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media (min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media (min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.pointer-events-none{pointer-events:none}.\\!visible{visibility:visible!important}.visible{visibility:visible}.invisible{visibility:hidden}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.inset-05{inset:2px}.inset-x-0{left:0;right:0}.inset-y-0{bottom:0;top:0}.bottom-8{bottom:32px}.bottom-\\[15\\%\\]{bottom:15%}.right-0{right:0}.-z-10{z-index:-10}.z-0{z-index:0}.z-10{z-index:10}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-max{z-index:2147483647}.-m-px{margin:-1px}.m-0{margin:0}.m-\\[1em\\]{margin:1em}.m-auto{margin:auto}.mx-auto{margin-left:auto;margin-right:auto}.my-0\\.5{margin-bottom:.125rem;margin-top:.125rem}.my-1{margin-bottom:4px;margin-top:4px}.my-4{margin-bottom:16px;margin-top:16px}.my-7{margin-bottom:28px;margin-top:28px}.my-px{margin-bottom:1px;margin-top:1px}.-ml-1{margin-left:-4px}.mb-2{margin-bottom:8px}.mb-3{margin-bottom:12px}.mb-4{margin-bottom:16px}.mb-5{margin-bottom:20px}.mb-7{margin-bottom:28px}.ml-1{margin-left:4px}.ml-auto{margin-left:auto}.mr-0\\.5{margin-right:.125rem}.mr-20{margin-right:5rem}.mr-3{margin-right:12px}.mt-4{margin-top:16px}.mt-5{margin-top:20px}.mt-8{margin-top:32px}.box-content{box-sizing:initial}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.hidden{display:none}.aspect-branded-button-icon{aspect-ratio:60/25}.aspect-shop-pay-icon{aspect-ratio:99/25}.size-0{height:0;width:0}.size-5{height:20px;width:20px}.size-6{height:24px;width:24px}.size-8{height:32px;width:32px}.size-full{height:100%;width:100%}.h-0{height:0}.h-10{height:40px}.h-3{height:12px}.h-4{height:16px}.h-4-5{height:18px}.h-5{height:20px}.h-8{height:32px}.h-9{height:36px}.h-\\[14px\\]{height:14px}.h-\\[22px\\]{height:22px}.h-auto{height:auto}.h-branded-button-icon{height:var(--font-paragraph--size,16px)}.h-full{height:100%}.h-px{height:1px}.max-h-8{max-height:32px}.max-h-\\[80vh\\]{max-height:80vh}.max-h-full{max-height:100%}.w-1{width:4px}.w-16{width:64px}.w-22{width:88px}.w-37{width:148px}.w-44{width:11rem}.w-55{width:220px}.w-6{width:24px}.w-85{width:340px}.w-9{width:36px}.w-\\[432px\\]{width:432px}.w-\\[59px\\]{width:59px}.w-auto{width:auto}.w-fit{width:fit-content}.w-full{width:100%}.w-pay-button{width:var(--shop-pay-button-width,260px)}.w-px{width:1px}.min-w-0{min-width:0}.min-w-100{min-width:400px}.min-w-85{min-width:340px}.min-w-max{min-width:max-content}.max-w-100{max-width:400px}.max-w-85{max-width:340px}.max-w-\\[40\\%\\]{max-width:40%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.flex-none{flex:none}.flex-shrink-0{flex-shrink:0}.flex-grow{flex-grow:1}.translate-x-0{--tw-translate-x:0px}.translate-x-0,.translate-y-0{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-0{--tw-translate-y:0px}.translate-y-94{--tw-translate-y:376px}.translate-y-94,.translate-y-\\[9\\.375\\%\\]{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-\\[9\\.375\\%\\]{--tw-translate-y:9.375%}.translate-y-full{--tw-translate-y:100%}.rotate-45,.translate-y-full{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-45{--tw-rotate:45deg}.scale-0{--tw-scale-x:0;--tw-scale-y:0}.scale-0,.scale-100{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x:1;--tw-scale-y:1}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}.animate-fade-in{animation:fadeIn 1s}@keyframes fadeOut{0%{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(100%)}}.animate-fade-out{animation:fadeOut .3s ease-out}@keyframes follow{0%{transform:scaleY(1);width:100%}25%{transform:scaleY(1)}50%{transform:scaleY(1.2)}to{transform:scaleY(1);width:36px}}.animate-follow{animation:follow .3s cubic-bezier(.45,0,.15,1)}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes reveal{to{stroke-dashoffset:408}}.animate-reveal{animation:reveal 1.3s ease-in-out 0s infinite reverse}@keyframes slideUp{0%,20%{opacity:0;transform:translateY(100%)}to{opacity:1;transform:translateY(0)}}.animate-slide-up{animation:slideUp .3s ease-in}@keyframes spin{to{transform:rotate(1turn)}}.animate-spin{animation:spin 1.3s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;user-select:none}.resize{resize:both}.list-none{list-style-type:none}.appearance-none{appearance:none}.flex-row{flex-direction:row}.flex-col{flex-direction:column}.flex-nowrap{flex-wrap:nowrap}.content-center{align-content:center}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:4px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-text-icon{gap:.25em}.gap-x-1{column-gap:4px}.gap-x-1-5{column-gap:6px}.gap-x-3{column-gap:12px}.gap-x-4{column-gap:16px}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(12px*var(--tw-space-y-reverse));margin-top:calc(12px*(1 - var(--tw-space-y-reverse)))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(16px*var(--tw-space-y-reverse));margin-top:calc(16px*(1 - var(--tw-space-y-reverse)))}.self-center{align-self:center}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;white-space:nowrap}.text-ellipsis,.truncate{text-overflow:ellipsis}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-line{white-space:pre-line}.rounded-login-button{border-radius:var(--buttons-radius,var(--x-primary-button-border-radius,var(--shop-pay-button-border-radius,12px)))}.rounded-login-card{border-radius:var(--x-border-radius-large,12px)}.rounded-max{border-radius:999px}.rounded-md{border-radius:12px}.rounded-sm{border-radius:8px}.rounded-sm100{border-radius:10px}.rounded-xs{border-radius:4px}.rounded-xxl{border-radius:28px}.border{border-width:1px}.border-0{border-width:0}.border-\\[0\\.5px\\]{border-width:.5px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-solid{border-style:solid}.border-none{border-style:none}.border-checkout-branded{border-color:var(--x-textfield-border-color,#00000014)}.border-checkout-branded-dark{border-color:#ffffff14}.border-grayscale-l2{--tw-border-opacity:1;border-color:rgb(203 203 202/var(--tw-border-opacity))}.border-grayscale-l2l{--tw-border-opacity:1;border-color:rgb(227 227 227/var(--tw-border-opacity))}.border-white\\/20{border-color:#fff3}.bg-core-idp-social-logins{background-color:var(--x-social-color-background,#fff)}.bg-grayscale-l2{--tw-bg-opacity:1;background-color:rgb(203 203 202/var(--tw-bg-opacity))}.bg-grayscale-l3{--tw-bg-opacity:1;background-color:rgb(240 240 240/var(--tw-bg-opacity))}.bg-grayscale-l4{--tw-bg-opacity:1;background-color:rgb(242 244 245/var(--tw-bg-opacity))}.bg-grayscale-primary-light{--tw-bg-opacity:1;background-color:rgb(112 112 112/var(--tw-bg-opacity))}.bg-overlay{background-color:#0006}.bg-poppy-d1{--tw-bg-opacity:1;background-color:rgb(217 42 15/var(--tw-bg-opacity))}.bg-poppy-l2{--tw-bg-opacity:1;background-color:rgb(255 236 233/var(--tw-bg-opacity))}.bg-purple-primary{--tw-bg-opacity:1;background-color:rgb(84 51 235/var(--tw-bg-opacity))}.bg-transparent{background-color:initial}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.bg-opacity-5{--tw-bg-opacity:0.05}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.bg-none{background-image:none}.from-transparent{--tw-gradient-from:#0000 var(--tw-gradient-from-position);--tw-gradient-to:#0000 var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to)}.to-white{--tw-gradient-to:#fff var(--tw-gradient-to-position)}.fill-purple-primary{fill:#5433eb}.stroke-white{stroke:#fff}.p-0{padding:0}.p-3{padding:12px}.p-4{padding:16px}.p-6{padding:24px}.p-8{padding:32px}.p-shop-button{padding:max(var(--button-padding-block,16px),8px) max(var(--button-padding-inline,44px),16px)}.p-shop-login{padding:var(--x-spacing-base,14px)}.px-0{padding-left:0;padding-right:0}.px-11{padding-left:44px;padding-right:44px}.px-2{padding-left:8px;padding-right:8px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.px-5{padding-left:20px;padding-right:20px}.px-6{padding-left:24px;padding-right:24px}.py-1{padding-bottom:4px;padding-top:4px}.py-2-5{padding-bottom:10px;padding-top:10px}.py-2\\.5{padding-bottom:.625rem;padding-top:.625rem}.py-3{padding-bottom:12px;padding-top:12px}.py-4{padding-bottom:16px;padding-top:16px}.pb-0{padding-bottom:0}.pb-2{padding-bottom:8px}.pb-3{padding-bottom:12px}.pb-4{padding-bottom:16px}.pb-6{padding-bottom:24px}.pr-1\\.5{padding-right:.375rem}.pr-3{padding-right:12px}.pt-0{padding-top:0}.pt-3{padding-top:12px}.pt-4{padding-top:16px}.text-center{text-align:center}.align-middle{vertical-align:middle}.font-inherit{font-family:inherit}.font-sans{font-family:GTStandard-M,sans-serif}.font-system{font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.text-body-large{font-size:16px;font-weight:450;letter-spacing:-.5px;line-height:22px}.text-body-small{font-weight:450}.text-body-small,.text-body-title-small{font-size:14px;letter-spacing:-.2px;line-height:18px}.text-body-title-small{font-weight:500}.text-branded-button{font-size:var(--font-paragraph--size,16px);font-weight:500;letter-spacing:-.5px;line-height:var(--font-paragraph--line-height,22px)}.text-button-large{font-size:16px;font-weight:600;letter-spacing:-.5px;line-height:22px}.text-button-medium{font-size:14px;font-weight:600;letter-spacing:-.2px;line-height:18px}.text-caption{font-size:12px;font-weight:450;letter-spacing:-.2px;line-height:16px}.text-subtitle{font-size:18px;font-weight:500;letter-spacing:-1px;line-height:20px}.font-bold{font-weight:700}.font-light{font-weight:300}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-6{line-height:1.5rem}.leading-normal{line-height:1.5}.leading-snug{line-height:1.375}.tracking-wider{letter-spacing:.05em}.text-black{--tw-text-opacity:1;color:rgb(0 0 0/var(--tw-text-opacity))}.text-grayscale-d0{--tw-text-opacity:1;color:rgb(102 102 102/var(--tw-text-opacity))}.text-grayscale-d1{--tw-text-opacity:1;color:rgb(64 64 64/var(--tw-text-opacity))}.text-grayscale-d2\\/70{color:#121212b3}.text-grayscale-l1{--tw-text-opacity:1;color:rgb(168 168 167/var(--tw-text-opacity))}.text-grayscale-l4{--tw-text-opacity:1;color:rgb(242 244 245/var(--tw-text-opacity))}.text-grayscale-primary-light{--tw-text-opacity:1;color:rgb(112 112 112/var(--tw-text-opacity))}.text-poppy-d1{--tw-text-opacity:1;color:rgb(217 42 15/var(--tw-text-opacity))}.text-purple-primary{--tw-text-opacity:1;color:rgb(84 51 235/var(--tw-text-opacity))}.text-white{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.underline{text-decoration-line:underline}.no-underline{text-decoration-line:none}.opacity-0{opacity:0}.opacity-100{opacity:1}.shadow-card{--tw-shadow:0 4px 12px #0000000a;--tw-shadow-colored:0 4px 12px var(--tw-shadow-color)}.shadow-card,.shadow-lg{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow:0px 8px 30px 0px #0006;--tw-shadow-colored:0px 8px 30px 0px var(--tw-shadow-color)}.shadow-sm{--tw-shadow:0px 1px 4px 0px #0000001a;--tw-shadow-colored:0px 1px 4px 0px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.ring-1{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)}.ring-inset{--tw-ring-inset:inset}.ring-black\\/5{--tw-ring-color:#0000000d}.blur{--tw-blur:blur(8px)}.blur,.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-xl{--tw-backdrop-blur:blur(24px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-\\[height\\]{transition-duration:.15s;transition-property:height;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-opacity{transition-duration:.15s;transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-transform{transition-duration:.15s;transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1)}.duration-300{transition-duration:.3s}.duration-400{transition-duration:.4s}.ease-cubic-modal{transition-timing-function:cubic-bezier(.32,.72,0,1)}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}.ease-out{transition-timing-function:cubic-bezier(0,0,.2,1)}.will-change-transform{will-change:transform}.forced-color-adjust-none{forced-color-adjust:none}.stroke-dasharray-reveal{stroke-dasharray:136}.stroke-dashoffset-reveal{stroke-dashoffset:136}.\\[interpolate-size\\:allow-keywords\\]{interpolate-size:allow-keywords}.first_pt-0:first-child{padding-top:0}.last_border-b-0:last-child{border-bottom-width:0}.last_pb-0:last-child{padding-bottom:0}.hover_text-black:hover{--tw-text-opacity:1;color:rgb(0 0 0/var(--tw-text-opacity))}.hover_text-grayscale-d0:hover{--tw-text-opacity:1;color:rgb(102 102 102/var(--tw-text-opacity))}.hover_opacity-70:hover{opacity:.7}.hover_opacity-80:hover{opacity:.8}.hover_outline-none:hover{outline:2px solid #0000;outline-offset:2px}.focus_text-black:focus{--tw-text-opacity:1;color:rgb(0 0 0/var(--tw-text-opacity))}.focus_text-grayscale-d0:focus{--tw-text-opacity:1;color:rgb(102 102 102/var(--tw-text-opacity))}.focus_opacity-70:focus{opacity:.7}.focus_outline-none:focus{outline:2px solid #0000;outline-offset:2px}.focus_outline-0:focus{outline-width:0}.focus_ring:focus{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)}.focus_ring-purple-l1:focus{--tw-ring-opacity:1;--tw-ring-color:rgb(156 131 248/var(--tw-ring-opacity))}.focus-visible_outline-none:focus-visible{outline:2px solid #0000;outline-offset:2px}.focus-visible_ring:focus-visible{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)}.focus-visible_ring-purple-l1:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(156 131 248/var(--tw-ring-opacity))}.active_text-black:active{--tw-text-opacity:1;color:rgb(0 0 0/var(--tw-text-opacity))}.active_text-grayscale-d0:active{--tw-text-opacity:1;color:rgb(102 102 102/var(--tw-text-opacity))}.active_opacity-70:active{opacity:.7}.active_outline-none:active{outline:2px solid #0000;outline-offset:2px}.hover_enabled_bg-purple-d0:enabled:hover{--tw-bg-opacity:1;background-color:rgb(69 36 219/var(--tw-bg-opacity))}.hover_enabled_bg-transparent:enabled:hover{background-color:initial}.focus_enabled_outline-none:enabled:focus{outline:2px solid #0000;outline-offset:2px}.focus_enabled_ring:enabled:focus{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)}.focus_enabled_ring-purple-l1:enabled:focus{--tw-ring-opacity:1;--tw-ring-color:rgb(156 131 248/var(--tw-ring-opacity))}.focus-visible_enabled_outline-none:enabled:focus-visible{outline:2px solid #0000;outline-offset:2px}.focus-visible_enabled_ring:enabled:focus-visible{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)}.focus-visible_enabled_ring-purple-l1:enabled:focus-visible{--tw-ring-opacity:1;--tw-ring-color:rgb(156 131 248/var(--tw-ring-opacity))}.disabled_opacity-50:disabled{opacity:.5}.group:hover .group-hover_bg-purple-d0{--tw-bg-opacity:1;background-color:rgb(69 36 219/var(--tw-bg-opacity))}.group:hover .group-hover_text-grayscale-l2l{--tw-text-opacity:1;color:rgb(227 227 227/var(--tw-text-opacity))}.aria-hidden_opacity-0[aria-hidden=true]{opacity:0}.data-hidden_invisible[data-visible=false]{visibility:hidden}.data-hidden_absolute[data-visible=false]{position:absolute}.data-hidden_inset-0[data-visible=false]{inset:0}.data-hidden_hidden[data-visible=false]{display:none}.data-hidden_opacity-0[data-visible=false]{opacity:0}.group[data-visible=false] .group-data-hidden_translate-x-full{--tw-translate-x:100%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group[data-visible=false] .group-data-hidden_animate-none{animation:none}.group[data-visible=false] .group-data-hidden_opacity-0{opacity:0}@media (prefers-reduced-motion:reduce){.motion-reduce_animate-none{animation:none}.motion-reduce_transition-none{transition-property:none}.motion-reduce_transition-opacity{transition-duration:.15s;transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1)}.motion-reduce_duration-0{transition-duration:0s}}@media (max-width:448px){.sm_absolute{position:absolute}.sm_inset-x-0{left:0;right:0}.sm_bottom-0{bottom:0}.sm_top-auto{top:auto}.sm_hidden{display:none}.sm_max-w-none{max-width:none}.sm_translate-y-0{--tw-translate-y:0px}.sm_translate-y-0,.sm_translate-y-full{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.sm_translate-y-full{--tw-translate-y:100%}.sm_scale-100{--tw-scale-x:1;--tw-scale-y:1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.sm_rounded-none{border-radius:0}.sm_rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}}';
const he = tt({
    analyticsData: { analyticsTraceId: "" },
    getTrekkieAttributes: () =>
      e(void 0, void 0, void 0, function* () {
        return Promise.resolve({});
      }),
    produceMonorailEvent: () => {
      throw new Error(
        "Invalid attempt to call produceMonorailEvent outside of context."
      );
    },
    trackModalStateChange: () => {
      throw new Error(
        "Invalid attempt to call trackModalStateChange outside of context."
      );
    },
    trackPageImpression: () =>
      e(void 0, void 0, void 0, function* () {
        throw new Error(
          "Invalid attempt to call trackPageImpression outside of context."
        );
      }),
    trackUserAction: () => {
      throw new Error(
        "Invalid attempt to call trackUserAction outside of context."
      );
    },
    trackPostMessageTransmission: () => {
      throw new Error(
        "Invalid attempt to call trackPostMessageTransmission outside of context."
      );
    },
  }),
  fe = () => St(he),
  me = tt({
    log: () => {
      throw new Error("Invalid attempt to call log outside of context.");
    },
    recordCounter: () => {
      throw new Error(
        "Invalid attempt to call recordCounter outside of context."
      );
    },
    recordGauge: () => {
      throw new Error(
        "Invalid attempt to call recordGauge outside of context."
      );
    },
    recordHistogram: () => {
      throw new Error(
        "Invalid attempt to call recordHistogram outside of context."
      );
    },
    client: void 0,
  }),
  _e = () => St(me),
  ve = tt({ devMode: !1, element: null, instanceId: "" }),
  ge = () => St(ve),
  we = tt({
    dispatch: () => {
      throw new Error(
        "Invalid attempt to call dispatch outside of AuthorizeStateProvider"
      );
    },
    loaded: !1,
    modalDismissible: !1,
    modalForceHidden: !1,
    modalVisible: !1,
    uiRendered: !1,
  }),
  ye = {
    loaded: !1,
    uiRendered: !1,
    modalDismissible: !1,
    modalForceHidden: !1,
    modalVisible: !1,
  },
  be = ({ children: t }) => {
    const { leaveBreadcrumb: e, notify: n } = de(),
      { trackModalStateChange: o } = fe(),
      r = Et(
        ({ action: t, previousState: r, state: i }) => {
          const a = r.modalVisible !== i.modalVisible,
            s = i.modalVisible ? "shown" : "hidden";
          if (
            ("loaded" === t.type &&
              (o({ currentState: "loaded", reason: "event_loaded" }),
              e("iframe loaded", {}, "state")),
            a)
          )
            switch (t.type) {
              case "loaded":
                o({ currentState: s, reason: "event_loaded_with_auto_open" });
                break;
              case "windoidOpened":
                o({
                  currentState: s,
                  dismissMethod: "windoid_continue",
                  reason: "event_windoid_opened",
                });
                break;
              case "showModal":
                o({ currentState: s, reason: t.reason });
                break;
              case "hideModal":
                o({
                  currentState: s,
                  dismissMethod: t.dismissMethod,
                  reason: t.reason,
                });
                break;
              case "reset":
                o({ currentState: s, reason: "event_restarted" });
                break;
              default:
                n(
                  new Error(
                    `Could not determine state change reason for action: ${t}`
                  )
                );
            }
        },
        [e, n, o]
      ),
      i = Et(
        (t, e) => {
          const n = ((t, e) => {
            switch (e.type) {
              case "hideModal":
                return Object.assign(Object.assign({}, t), {
                  modalVisible: !1,
                });
              case "loaded": {
                const n =
                  e.payload.autoOpen &&
                  e.payload.sessionDetected &&
                  !t.modalVisible;
                return Object.assign(
                  Object.assign(Object.assign({}, t), { loaded: !0 }),
                  n &&
                    !t.modalForceHidden && {
                      modalDismissible: !1,
                      modalVisible: !0,
                    }
                );
              }
              case "modalDismissible":
                return Object.assign(Object.assign({}, t), {
                  modalDismissible: !0,
                });
              case "reset":
                return Object.assign(Object.assign({}, ye), {
                  modalForceHidden: t.modalForceHidden,
                });
              case "uiRendered":
                return Object.assign(Object.assign({}, t), { uiRendered: !0 });
              case "showModal":
                return t.modalForceHidden && "user_button_clicked" !== e.reason
                  ? t
                  : Object.assign(Object.assign({}, t), {
                      modalDismissible: !1,
                      modalForceHidden: !1,
                      modalVisible: !0,
                    });
              case "windoidClosed":
                return Object.assign(Object.assign({}, t), {
                  modalForceHidden: !1,
                });
              case "windoidOpened":
                return Object.assign(Object.assign({}, t), {
                  modalForceHidden: !0,
                  modalVisible: !1,
                });
              default:
                return t;
            }
          })(t, e);
          return r({ action: e, previousState: t, state: n }), n;
        },
        [r]
      ),
      [a, s] = gt(i, {
        loaded: !1,
        modalDismissible: !1,
        modalForceHidden: !1,
        modalVisible: !1,
        uiRendered: !1,
      }),
      l = kt(() => {
        const {
          loaded: t,
          modalDismissible: e,
          modalForceHidden: n,
          modalVisible: o,
          uiRendered: r,
        } = a;
        return {
          dispatch: s,
          loaded: t,
          modalDismissible: e,
          modalForceHidden: n,
          modalVisible: o,
          uiRendered: r,
        };
      }, [s, a]);
    return nt(we.Provider, { value: l, children: t });
  };
function xe(t) {
  return ke(t).map((t) =>
    t instanceof Error
      ? t
      : new Ee(
          `[${typeof t}] ${(function (t) {
            if ("string" != typeof t)
              try {
                return JSON.stringify(t) ?? typeof t;
              } catch {}
            return `${t}`;
          })(t).slice(0, 10240)}`
        )
  );
}
function ke(t, e = 0) {
  return e >= 20
    ? [t, "Truncated cause stack"]
    : t instanceof Error && t.cause
    ? [t, ...ke(t.cause, e + 1)]
    : [t];
}
var Ee = class extends Error {
    name = "BugsnagInvalidError";
  },
  Se = /^\s*at .*(\S+:\d+|\(native\))/m,
  je = /^(eval@)?(\[native code])?$/;
function Pe(t) {
  return t.stack
    ? t.stack.match(Se)
      ? (function (t) {
          return t.stack
            .split("\n")
            .filter((t) => !!t.match(Se))
            .map((t) => {
              let e = t.replace(/^\s+/, "").replace(/^.*?\s+/, ""),
                n = e.match(/ (\(.+\)$)/);
              e = n ? e.replace(n[0], "") : e;
              let o = Oe(n ? n[1] : e);
              return {
                method: (n && e) || void 0,
                file:
                  ["eval", "<anonymous>"].indexOf(o[0]) > -1 ? void 0 : o[0],
                lineNumber: o[1],
                columnNumber: o[2],
              };
            });
        })(t)
      : (function (t) {
          return t.stack
            .split("\n")
            .filter((t) => !t.match(je))
            .map((t) => {
              if (-1 === t.indexOf("@") && -1 === t.indexOf(":"))
                return { method: t };
              let e = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                n = t.match(e),
                o = n && n[1] ? n[1] : void 0,
                r = Oe(t.replace(e, ""));
              return {
                method: o,
                file: r[0],
                lineNumber: r[1],
                columnNumber: r[2],
              };
            });
        })(t)
    : [];
}
function Oe(t) {
  if (-1 === t.indexOf(":")) return [t];
  let e = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(t.replace(/[()]/g, ""));
  return [e[1], e[2] ? Number(e[2]) : void 0, e[3] ? Number(e[3]) : void 0];
}
var Me = class {
  breadcrumbs = [];
  apiKey;
  plugins;
  appId;
  appType;
  appVersion;
  releaseStage;
  locale;
  userAgent;
  metadata;
  persistedMetadata;
  onError;
  onPostErrorListeners = [];
  endpoints;
  session;
  constructor(t) {
    (this.apiKey = t.apiKey),
      (this.appType = t.appType),
      (this.appId = t.appId),
      (this.appVersion = t.appVersion),
      (this.releaseStage = t.releaseStage),
      (this.locale = t.locale),
      (this.userAgent = t.userAgent),
      (this.metadata = t.metadata),
      (this.onError = t.onError),
      (this.persistedMetadata = {}),
      (this.endpoints = t.endpoints ?? {
        notify: "https://error-analytics-production.shopifysvc.com",
        sessions:
          "https://error-analytics-sessions-production.shopifysvc.com/observeonly",
      }),
      (this.plugins = t.plugins ?? []),
      this.plugins.forEach((t) => t.load(this)),
      this.leaveBreadcrumb("Bugsnag started", void 0, "state"),
      (t.withSessionTracking ?? 1) &&
        ((this.session = {
          id: this.getRandomUUID(),
          startedAt: new Date().toISOString(),
          events: { handled: 0, unhandled: 0 },
        }),
        this.startSession());
  }
  addMetadata(t) {
    for (let e of Object.keys(t)) this.persistedMetadata[e] = t[e];
  }
  getSessionId() {
    return this.session?.id;
  }
  leaveBreadcrumb(t, e, n = "manual") {
    this.breadcrumbs.push({
      name: t,
      metaData: e,
      type: n,
      timestamp: new Date().toISOString(),
    });
  }
  notify(
    t,
    {
      errorClass: e,
      severity: n,
      severityType: o,
      handled: r = !0,
      metadata: i,
      context: a,
      groupingHash: s,
    } = {}
  ) {
    let l = xe(t),
      c = { ...this.metadata, ...this.persistedMetadata, ...i },
      u = this.buildBugsnagEvent(l, {
        errorClass: e,
        severityType: o,
        handled: r,
        severity: n,
        metadata: c,
        context: a,
        groupingHash: s,
      });
    if ((this.onError?.(u, t) ?? 1) && "development" !== this.releaseStage) {
      this.updateAndAppendSessionInformation(u);
      let t = this.sendToBugsnag(u);
      return this.onPostErrorListeners.forEach((t) => t(u)), t;
    }
    return Promise.resolve();
  }
  addOnPostError(t) {
    this.onPostErrorListeners.push(t);
  }
  updateAndAppendSessionInformation(t) {
    this.session &&
      (t.unhandled
        ? this.session.events.unhandled++
        : this.session.events.handled++,
      (t.session = this.session));
  }
  buildBugsnagEvent(
    t,
    {
      errorClass: e,
      severity: n = "error",
      severityType: o = "handledException",
      handled: r,
      metadata: i = {},
      context: a,
      groupingHash: s,
    }
  ) {
    let l = new Date().toISOString(),
      {
        breadcrumbs: c,
        appId: u,
        appType: d,
        appVersion: p,
        releaseStage: h,
        locale: f,
        userAgent: m,
      } = this,
      _ = t.map((t, n) => ({
        errorClass: 0 === n ? e ?? t.name : t.name,
        stacktrace: Ce(u, t),
        message: t.message,
        type: "browserjs",
      }));
    return {
      payloadVersion: "5",
      exceptions: _,
      severity: n,
      severityReason: { type: o },
      unhandled: !r,
      app: { id: u, type: d, version: p, releaseStage: h },
      device: { time: l, locale: f, userAgent: m },
      breadcrumbs: c,
      context: a,
      metaData: i,
      groupingHash: s,
    };
  }
  async startSession() {
    if ("development" === this.releaseStage)
      return void console.log(
        "Skipping error logging session tracking in development mode"
      );
    let { apiKey: t } = this,
      e = {
        notifier: {
          name: "Bugsnag JavaScript",
          version: "7.22.2",
          url: "https://github.com/bugsnag/bugsnag-js",
        },
        app: {
          version: this.appVersion,
          releaseStage: this.releaseStage,
          type: this.appType,
        },
        device: {
          id: this.appId,
          locale: this.locale,
          userAgent: this.userAgent,
        },
        sessions: [this.session],
      };
    try {
      await fetch(this.endpoints.sessions, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Bugsnag-Api-Key": t,
          "Bugsnag-Payload-Version": "5",
          "Bugsnag-Sent-At":
            this.session?.startedAt ?? new Date().toISOString(),
        },
        body: JSON.stringify(e),
      });
    } catch (t) {
      console.warn("[bugsnag-light] failed to start session"), console.warn(t);
    }
  }
  async sendToBugsnag(t) {
    let { apiKey: e } = this,
      n = {
        apiKey: e,
        notifier: {
          name: "Bugsnag JavaScript",
          version: "7.22.2",
          url: "https://github.com/bugsnag/bugsnag-js",
        },
        events: [t],
      };
    try {
      await fetch(this.endpoints.notify, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Bugsnag-Api-Key": e,
          "Bugsnag-Payload-Version": "5",
          "Bugsnag-Sent-At": t.device.time,
        },
        body: JSON.stringify(n),
      });
    } catch (t) {
      console.warn("[bugsnag-light] failed to send an event"), console.warn(t);
    }
  }
  getRandomUUID() {
    try {
      return crypto.randomUUID();
    } catch {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
        let e = (16 * Math.random()) | 0;
        return ("x" === t ? e : (3 & e) | 8).toString(16);
      });
    }
  }
};
function Ce(t, e) {
  let n = Pe(e).map((e) => {
    let n = e.file?.includes(t);
    return {
      method: e.method ?? "",
      file: e.file ?? "",
      lineNumber: e.lineNumber ?? 0,
      columnNumber: e.columnNumber,
      inProject: n,
    };
  });
  if (e instanceof Ee) {
    let t = n.findIndex((t) => t.method.endsWith("notify"));
    t > -1 && (n = n.slice(t + 1));
  }
  return n;
}
var Te = "e35d7136cee78d344ccffdbd5ca710fa";
function Ie(t, e) {
  if (!{}.hasOwnProperty.call(t, e))
    throw new TypeError("attempted to use private field on non-instance");
  return t;
}
var Ae = 0;
function Ne(t) {
  return "__private_" + Ae++ + "_" + t;
}
function De(t) {
  return Object.entries(t).map(([t, e]) => ({
    key: t,
    value: { stringValue: String(e) },
  }));
}
function Ue(t) {
  if (Array.isArray(t)) return { arrayValue: { values: t.map((t) => Ue(t)) } };
  switch (typeof t) {
    case "boolean":
      return { boolValue: Boolean(t) };
    case "number":
      return { doubleValue: Number(t) };
    default:
      return { stringValue: String(t) };
  }
}
const ze = (function (t, e, n) {
  const o = [0];
  for (let r = 0; r < n; r++) {
    const n = Math.floor(t * e ** r);
    o.push(n);
  }
  return o;
})(5, 2, 12);
var Re = Ne("exporter"),
  Be = Ne("attributes"),
  Fe = Ne("metrics"),
  He = Ne("logs");
class Le {
  constructor({ exporter: t, attributes: e }) {
    Object.defineProperty(this, Re, { writable: !0, value: void 0 }),
      Object.defineProperty(this, Be, { writable: !0, value: void 0 }),
      Object.defineProperty(this, Fe, { writable: !0, value: [] }),
      Object.defineProperty(this, He, { writable: !0, value: [] }),
      (Ie(this, Re)[Re] = t),
      (Ie(this, Be)[Be] = null != e ? e : {});
  }
  addAttributes(t) {
    Ie(this, Be)[Be] = { ...Ie(this, Be)[Be], ...t };
  }
  histogram({
    name: t,
    value: e,
    unit: n,
    bounds: o,
    attributes: r,
    scale: i,
    requiresKeepalive: a,
  }) {
    const s = 1e6 * Date.now();
    o
      ? Ie(this, Fe)[Fe].push({
          name: t,
          type: "histogram",
          value: e,
          unit: n,
          timeUnixNano: s,
          attributes: r,
          bounds: o,
          requiresKeepalive: a,
        })
      : Ie(this, Fe)[Fe].push({
          name: t,
          type: "exponential_histogram",
          value: e,
          unit: n,
          timeUnixNano: s,
          attributes: r,
          scale: i,
          requiresKeepalive: a,
        });
  }
  counter({ name: t, value: e, unit: n, attributes: o, requiresKeepalive: r }) {
    const i = 1e6 * Date.now();
    Ie(this, Fe)[Fe].push({
      name: t,
      type: "counter",
      value: e,
      unit: n,
      timeUnixNano: i,
      attributes: o,
      requiresKeepalive: r,
    });
  }
  gauge({ name: t, value: e, unit: n, attributes: o, requiresKeepalive: r }) {
    const i = 1e6 * Date.now();
    Ie(this, Fe)[Fe].push({
      name: t,
      type: "gauge",
      value: e,
      unit: n,
      timeUnixNano: i,
      attributes: o,
      requiresKeepalive: r,
    });
  }
  log({ body: t, attributes: e, requiresKeepalive: n }) {
    const o = 1e6 * Date.now();
    Ie(this, He)[He].push({
      timeUnixNano: o,
      body: t,
      attributes: e,
      requiresKeepalive: n,
    });
  }
  async exportMetrics() {
    Ie(this, Fe)[Fe].forEach((t) => {
      t.attributes = { ...Ie(this, Be)[Be], ...t.attributes };
    });
    const t = Ie(this, Fe)[Fe];
    (Ie(this, Fe)[Fe] = []),
      await this.exportByKeepalive(t, (t, e) =>
        Ie(this, Re)[Re].exportMetrics(this.aggregateMetrics(t), e)
      );
  }
  async exportLogs() {
    const t = Ie(this, He)[He];
    (Ie(this, He)[He] = []),
      await this.exportByKeepalive(t, (t, e) =>
        Ie(this, Re)[Re].exportLogs(this.formatLogs(t), e)
      );
  }
  aggregateMetrics(t) {
    const e = {};
    return (
      t.forEach((t) => {
        switch (t.type) {
          case "histogram":
            !(function (t, e) {
              var n;
              const {
                  name: o,
                  value: r,
                  unit: i,
                  timeUnixNano: a,
                  attributes: s,
                } = e,
                l = null !== (n = e.bounds) && void 0 !== n ? n : ze,
                c = new Array(l.length + 1).fill(0);
              t[o] ||= {
                name: o,
                unit: i || "1",
                histogram: { aggregationTemporality: 1, dataPoints: [] },
              };
              for (let t = 0; t < c.length; t++) {
                const e = l[t];
                if (void 0 === e) c[t] = 1;
                else if (r <= e) {
                  c[t] = 1;
                  break;
                }
              }
              t[o].histogram.dataPoints.push({
                startTimeUnixNano: a,
                timeUnixNano: a,
                count: 1,
                sum: r,
                min: r,
                max: r,
                bucketCounts: c,
                explicitBounds: l,
                attributes: De(null != s ? s : {}),
              });
            })(e, t);
            break;
          case "exponential_histogram":
            !(function (t, e) {
              const {
                name: n,
                value: o,
                unit: r,
                timeUnixNano: i,
                attributes: a,
                scale: s,
              } = e;
              t[n] ||= {
                name: n,
                unit: r || "1",
                exponentialHistogram: {
                  aggregationTemporality: 1,
                  dataPoints: [],
                },
              };
              const l = o <= 0 ? 0 : o,
                c = s || 3,
                u = 2 ** c / Math.log(2),
                d = Math.ceil(Math.log(o) * u) - 1,
                p = o <= 0 ? 1 : 0,
                h = { offset: 0, bucketCounts: [] },
                f = { offset: o > 0 ? d : 0, bucketCounts: o > 0 ? [1] : [] };
              t[n].exponentialHistogram.dataPoints.push({
                attributes: De(null != a ? a : {}),
                startTimeUnixNano: i,
                timeUnixNano: i,
                count: 1,
                sum: l,
                scale: c,
                zeroCount: p,
                positive: f,
                negative: h,
                min: l,
                max: l,
                zeroThreshold: 0,
              });
            })(e, t);
            break;
          case "counter":
            !(function (t, e) {
              const {
                name: n,
                value: o,
                unit: r,
                timeUnixNano: i,
                attributes: a,
              } = e;
              (t[n] ||= {
                name: n,
                unit: r || "1",
                sum: {
                  aggregationTemporality: 1,
                  isMonotonic: !0,
                  dataPoints: [],
                },
              }),
                t[n].sum.dataPoints.push({
                  startTimeUnixNano: i,
                  timeUnixNano: i,
                  asDouble: o,
                  attributes: De(null != a ? a : {}),
                });
            })(e, t);
            break;
          case "gauge":
            !(function (t, e) {
              const {
                name: n,
                value: o,
                unit: r,
                timeUnixNano: i,
                attributes: a,
              } = e;
              (t[n] ||= { name: n, unit: r || "1", gauge: { dataPoints: [] } }),
                t[n].gauge.dataPoints.push({
                  startTimeUnixNano: i,
                  timeUnixNano: i,
                  asDouble: o,
                  attributes: De(null != a ? a : {}),
                });
            })(e, t);
        }
      }),
      Object.values(e)
    );
  }
  async exportByKeepalive(t, e) {
    if (0 === t.length) return;
    const n = [],
      o = [];
    t.forEach((t) => {
      var e;
      null === (e = t.requiresKeepalive) || void 0 === e || e
        ? n.push(t)
        : o.push(t);
    });
    const r = [
      n.length > 0 ? e(n, { keepalive: !0 }) : void 0,
      o.length > 0 ? e(o, { keepalive: !1 }) : void 0,
    ].filter((t) => void 0 !== t);
    await Promise.all(r);
  }
  formatLogs(t) {
    return t.map((t) => {
      const e = {
        timeUnixNano: t.timeUnixNano,
        observedTimeUnixNano: t.timeUnixNano,
        attributes:
          ((n = { ...Ie(this, Be)[Be], ...t.attributes }),
          Object.entries(n).map(([t, e]) => ({ key: t, value: Ue(e) }))),
      };
      var n;
      return t.body && (e.body = { stringValue: t.body }), e;
    });
  }
}
var Ve,
  $e,
  We = Ne("url"),
  qe = Ne("serviceName"),
  Ke = Ne("logger"),
  Xe = Ne("fetchFn"),
  Ye = Ne("maxPayloadSizeBytes");
class Ge {
  constructor(t, e, n) {
    var o;
    Object.defineProperty(this, We, { writable: !0, value: void 0 }),
      Object.defineProperty(this, qe, { writable: !0, value: void 0 }),
      Object.defineProperty(this, Ke, { writable: !0, value: void 0 }),
      Object.defineProperty(this, Xe, { writable: !0, value: void 0 }),
      Object.defineProperty(this, Ye, { writable: !0, value: void 0 }),
      (Ie(this, We)[We] = t.replace(/\/v1\/(logs|metrics|traces)\/?$/, "")),
      (Ie(this, qe)[qe] = e),
      (Ie(this, Ke)[Ke] = null == n ? void 0 : n.logger),
      (Ie(this, Xe)[Xe] = null == n ? void 0 : n.fetchFn),
      (Ie(this, Ye)[Ye] =
        null !== (o = null == n ? void 0 : n.maxPayloadSizeBytes) &&
        void 0 !== o
          ? o
          : 51200);
  }
  async exportMetrics(t, e) {
    var n;
    const o =
      null === (n = null == e ? void 0 : e.keepalive) || void 0 === n || n;
    await this.exportBatches(
      "/v1/metrics",
      [...t],
      (t) => ({
        resourceMetrics: [
          {
            resource: {
              attributes: [
                {
                  key: "service.name",
                  value: { stringValue: Ie(this, qe)[qe] },
                },
              ],
            },
            scopeMetrics: [
              {
                scope: {
                  name: "open-telemetry-mini-client",
                  version: "1.1.0",
                  attributes: [],
                },
                metrics: t,
              },
            ],
          },
        ],
      }),
      o
    );
  }
  async exportLogs(t, e) {
    var n;
    const o =
      null === (n = null == e ? void 0 : e.keepalive) || void 0 === n || n;
    await this.exportBatches(
      "/v1/logs",
      [...t],
      (t) => ({
        resourceLogs: [
          {
            resource: {
              attributes: [
                {
                  key: "service.name",
                  value: { stringValue: Ie(this, qe)[qe] },
                },
              ],
            },
            scopeLogs: [
              {
                scope: {
                  name: "open-telemetry-mini-client",
                  version: "1.1.0",
                  attributes: [],
                },
                logRecords: t,
              },
            ],
          },
        ],
      }),
      o
    );
  }
  async exportTo(t, e, n) {
    var o;
    const r = JSON.stringify(t),
      i = new TextEncoder().encode(r).length;
    if (i > Ie(this, Ye)[Ye])
      throw new Ze(`Payload size ${i} exceeds ${Ie(this, Ye)[Ye]} bytes`);
    const a = await this.exporterFetch()(`${Ie(this, We)[We]}${e}`, {
      method: "POST",
      keepalive: n,
      headers: { "Content-Type": "application/json" },
      body: r,
    });
    if (
      (null === (o = Ie(this, Ke)[Ke]) ||
        void 0 === o ||
        o.log({ status: a.status }),
      !a.ok)
    ) {
      if (400 === a.status) {
        const t = await a.text();
        throw new Je(`Invalid OpenTelemetry Data: ${t}`);
      }
      if (429 === a.status || 503 === a.status) {
        const e = await a.text(),
          n = a.headers.get("Retry-After"),
          o = n ? { seconds: Number(n) } : void 0;
        throw new Je("Server did not accept data", {
          errorData: e,
          retryAfter: o,
          body: t,
        });
      }
      if (401 === a.status || 403 === a.status) {
        const e = await a.text();
        throw new Qe(
          `Authentication failed: ${a.status} ${
            401 === a.status ? "Unauthorized" : "Forbidden"
          }`,
          { errorData: e, body: t }
        );
      }
      throw new Je(`Server responded with ${a.status}`);
    }
  }
  exporterFetch() {
    return Ie(this, Xe)[Xe] || fetch;
  }
  async exportBatches(t, e, n, o) {
    let r = e.length;
    for (; e.length > 0; )
      try {
        const i = e.slice(0, r);
        await this.exportTo(n(i), t, o), e.splice(0, r);
      } catch (t) {
        if (!(t instanceof Ze && r > 1)) throw t;
        r = Math.ceil(r / 2);
      }
  }
}
class Je extends Error {
  constructor(t, e) {
    super(t),
      (this.metadata = void 0),
      (this.name = "OpenTelemetryClientError"),
      (this.metadata = e);
  }
}
class Ze extends Error {
  constructor(...t) {
    super(...t), (this.name = "PayloadTooLargeError");
  }
}
class Qe extends Error {
  constructor(t, e) {
    super(t),
      (this.name = "AuthenticationFailedError"),
      (this.metadata = void 0),
      (this.name = "AuthenticationFailedError"),
      (this.metadata = e);
  }
}
class tn extends Le {
  counter(t) {
    super.counter(t), this.exportMetrics();
  }
  gauge(t) {
    super.gauge(t), this.exportMetrics();
  }
  histogram(t) {
    super.histogram(t), this.exportMetrics();
  }
  log(t) {
    super.log(t), this.exportLogs();
  }
}
class en {
  constructor({ exporter: t, getKeepalive: e }) {
    Ve.set(this, void 0),
      $e.set(this, void 0),
      n(this, Ve, t, "f"),
      n(this, $e, e, "f");
  }
  exportMetrics(t, n) {
    return e(this, void 0, void 0, function* () {
      var e;
      try {
        yield o(this, Ve, "f").exportMetrics(
          t,
          Object.assign(Object.assign({}, n), {
            keepalive: o(this, $e, "f").call(this),
          })
        );
      } catch (o) {
        if (o instanceof Je) {
          const r =
            null === (e = o.metadata) || void 0 === e ? void 0 : e.retryAfter;
          if (r)
            return void (yield new Promise((e) => {
              setTimeout(
                () => this.exportMetrics(t, n).finally(e),
                1e3 * r.seconds
              );
            }));
        }
        throw o;
      }
    });
  }
  exportLogs(t, n) {
    return e(this, void 0, void 0, function* () {
      var e;
      try {
        yield o(this, Ve, "f").exportLogs(
          t,
          Object.assign(Object.assign({}, n), {
            keepalive: o(this, $e, "f").call(this),
          })
        );
      } catch (o) {
        if (o instanceof Je) {
          const r =
            null === (e = o.metadata) || void 0 === e ? void 0 : e.retryAfter;
          if (r)
            return void (yield new Promise((e) => {
              setTimeout(
                () => this.exportLogs(t, n).finally(e),
                1e3 * r.seconds
              );
            }));
        }
        throw o;
      }
    });
  }
}
(Ve = new WeakMap()), ($e = new WeakMap());
const nn = {
  blockedRequest: "Blocked Request",
  emptyeEventCreatedAtMs: "event_created_at_ms metadata field cannot be empty",
  errorParsingCreatedAtMs: "Error parsing: X-Monorail-Edge-Event-Created-At-Ms",
  failedToReadRequestBody: "Failed to read request body",
  incorrectContentType:
    "Incorrect Content-Type. Expected: application/json or text/plain",
  methodNotAllowed: "Method Not Allowed",
  noPermissionToGetURL: "Your client does not have permission to get URL",
  noResponseFromEdge: "No response from edge",
  schemaValidationError: "Schema validation error",
};
function on() {
  {
    const e = new Ge(
      "https://otlp-http-production.shopifysvc.com/v1/metrics",
      "shop-js"
    );
    return new en({
      exporter: e,
      getKeepalive: () => "readyState" in t && "complete" === t.readyState,
    });
  }
}
const rn = [
    "Load failed",
    "Failed to fetch",
    "when attempting to fetch resource",
  ],
  an = [
    "Failed to fetch dynamically imported module",
    "Importing a module script failed",
  ],
  sn = new Set([
    "ShopPayPaymentRequest",
    "ShopPayPaymentRequestButton",
    "ShopPayPaymentRequestLogin",
  ]),
  ln = [
    "NotFoundError",
    "NotSupportedError",
    "ReferenceError",
    "SyntaxError",
    "TypeError",
  ],
  cn = (t) => {
    const { errorClass: e, message: n } = t;
    return Boolean(
      "NetworkError" === e ||
        rn.some((t) => (null == n ? void 0 : n.includes(t))) ||
        ((o = n),
        Boolean(
          (null == o
            ? void 0
            : o.includes(
                "A network failure may have prevented the request from completing"
              )) || (null == o ? void 0 : o.includes("Backpressure applied"))
        ))
    );
    var o;
  },
  un = ({ event: e, metadata: n, onNetworkError: o }) => {
    var i, a, s, l, u, d, p;
    const h = e.exceptions[0];
    if (!h) return !1;
    const f = null === (i = n.custom) || void 0 === i ? void 0 : i.feature;
    if (
      ((t, e) => {
        const { errorClass: n, message: o } = t,
          r =
            "SecurityError" === n &&
            (null == o
              ? void 0
              : o.includes(
                  "Failed to read the 'cookie' property from 'Document'"
                )) &&
            (null == o ? void 0 : o.includes("sandboxed")),
          i =
            "SecurityError" === n &&
            (null == o ? void 0 : o.includes("Blocked a frame with origin")) &&
            (null == o
              ? void 0
              : o.includes("from accessing a cross-origin frame")),
          a = "string" == typeof e && sn.has(e),
          s = t.stacktrace.some((t) => t.inProject);
        return Boolean(!s || r || (i && a));
      })(h, "string" == typeof f ? f : void 0)
    )
      return !1;
    if (((t) => ln.includes(t.errorClass))(h)) return !1;
    if (
      ((t) => {
        const { message: e } = t;
        return Boolean(an.some((t) => (null == e ? void 0 : e.includes(t))));
      })(h)
    )
      return o("DynamicImportError"), !1;
    if (cn(h)) return o(), !1;
    const m =
        null ===
          (s =
            null === (a = c.Shopify) || void 0 === a
              ? void 0
              : a.featureAssets) || void 0 === s
          ? void 0
          : s["shop-js"],
      _ = Boolean(m && Object.keys(m).length > 0),
      v = Array.from(t.querySelectorAll('script[src*="/shop-js/"]')).map(
        (t) => t.src
      );
    (e.device = {
      locale: r.userLanguage || r.language,
      userAgent: r.userAgent,
      orientation:
        null ===
          (u =
            null === (l = c.screen) || void 0 === l ? void 0 : l.orientation) ||
        void 0 === u
          ? void 0
          : u.type,
      time: new Date().toISOString(),
    }),
      (e.metaData = Object.assign(
        Object.assign(Object.assign({}, e.metaData), n),
        {
          custom: Object.assign(
            Object.assign(
              Object.assign(
                {},
                null === (d = e.metaData) || void 0 === d ? void 0 : d.custom
              ),
              n.custom
            ),
            {
              beta: !0,
              bundleLocale: "",
              compactUX: !0,
              domain:
                null === (p = null == c ? void 0 : c.location) || void 0 === p
                  ? void 0
                  : p.hostname,
              shopJsUrls: v,
              shopJsFeatureAssetsExist: _,
            }
          ),
        }
      )),
      (e.request = { url: c.location.href });
  };
class dn {
  constructor(t) {
    this.opentelClient = new tn({ exporter: on() });
    const e = (function ({ metadata: t, onNetworkError: e }) {
      return {
        apiKey: Te,
        appId: "shop-js",
        appVersion: "1.1.0-beta",
        onError: (n) => un({ event: n, metadata: t, onNetworkError: e }),
        releaseStage: "production",
        withSessionTracking: !1,
      };
    })({
      metadata: { custom: { feature: t } },
      onNetworkError: this.handleNetworkError.bind(this),
    });
    (this.client = new Me(e)),
      (this.feature = t || ""),
      (this.leaveBreadcrumb = this.leaveBreadcrumb.bind(this)),
      (this.notify = this.notify.bind(this));
  }
  leaveBreadcrumb(t, e, n) {
    this.client
      ? this.client.leaveBreadcrumb(t, e, n)
      : console.log("Bugsnag.leaveBreadcrumb() called before client creation.");
  }
  notify(t, n) {
    return e(this, void 0, void 0, function* () {
      var e;
      this.client
        ? this.client.notify(t, n)
        : null === (e = console.warn) ||
          void 0 === e ||
          e.call(console, "Bugsnag.notify() called before client creation.");
    });
  }
  handleNetworkError(t = "NetworkError") {
    this.opentelClient.counter({
      attributes: { feature: this.feature, error: t },
      name: "shop_js_network_error",
      value: 1,
    });
  }
}
const pn = ({ children: t }) => {
  const { featureName: e } = ge(),
    n = kt(() => {
      const { client: t, leaveBreadcrumb: n, notify: o } = new dn(e);
      return { client: t, leaveBreadcrumb: n, notify: o };
    }, [e]);
  return nt(ue.Provider, { value: n, children: t });
};
function hn({ children: t }) {
  const [e] = (function (t) {
      var e = _t(ot++, 10),
        n = vt();
      return (
        (e.__ = t),
        rt.componentDidCatch ||
          (rt.componentDidCatch = function (t, o) {
            e.__ && e.__(t, o), n[1](t);
          }),
        [
          n[0],
          function () {
            n[1](void 0);
          },
        ]
      );
    })(),
    { notify: n } = de();
  return (
    wt(() => {
      e &&
        n(e instanceof Error ? e : new i(e, "UnhandledError"), {
          context: "Error in Preact tree",
        });
    }, [e, n]),
    nt(T, { children: t })
  );
}
const fn = (t) => {
    try {
      return new c.URL(t);
    } catch (t) {
      return null;
    }
  },
  mn = [
    "Failed to fetch dynamically imported module: ",
    "error loading dynamically imported module: ",
  ];
function _n(t) {
  return e(
    this,
    arguments,
    void 0,
    function* (t, { maxRetries: n = 3, retryDelay: o = 1e3, signal: r } = {}) {
      const i = (a, s) =>
        e(this, void 0, void 0, function* () {
          var e;
          if (!(null == r ? void 0 : r.aborted))
            try {
              return s ? yield ((e = s), import(e)) : yield t();
            } catch (t) {
              if (!(t instanceof Error) || (null == r ? void 0 : r.aborted))
                return;
              if (a >= n - 1) throw t;
              const e = ((t) => {
                let e = null;
                for (const n of mn)
                  t.message.includes(n) &&
                    (e = fn(t.message.replace(n, "").trim()));
                return e;
              })(t);
              if (e) {
                if (
                  (e.searchParams.set("t", `${Date.now()}`),
                  yield new Promise((t) => setTimeout(t, o)),
                  null == r ? void 0 : r.aborted)
                )
                  return;
                return i(a + 1, e.href);
              }
              if (
                ((t) =>
                  t.message.includes("Importing a module script failed") ||
                  t.message.includes(
                    "error loading dynamically imported module"
                  ))(t)
              ) {
                if (
                  (yield new Promise((t) => setTimeout(t, o)),
                  null == r ? void 0 : r.aborted)
                )
                  return;
                return i(a + 1);
              }
              throw t;
            }
        });
      return i(0);
    }
  );
}
const vn = [
    "en",
    "bg-BG",
    "cs",
    "da",
    "de",
    "el",
    "es",
    "fi",
    "fr",
    "hi",
    "hr-HR",
    "hu",
    "id",
    "it",
    "ja",
    "ko",
    "lt-LT",
    "ms",
    "nb",
    "nl",
    "pl",
    "pt-BR",
    "pt-PT",
    "ro-RO",
    "ru",
    "sk-SK",
    "sl-SI",
    "sv",
    "th",
    "tr",
    "vi",
    "zh-CN",
    "zh-TW",
  ],
  gn = tt({ loading: void 0, locale: "en", translations: void 0 });
function wn(t) {
  return vn.includes(t);
}
const yn = [],
  bn = [],
  xn = new Map();
const kn = l(function (t) {
  let e = {};
  const n = xn.get(t);
  bn.forEach((t) => {
    e = Object.assign(Object.assign({}, e), t);
  }),
    xn.set(t, Object.assign(Object.assign({}, n), e)),
    yn.forEach((t) => t()),
    yn.splice(0, yn.length),
    bn.splice(0, bn.length);
}, 250);
function En({ children: n, getFeatureDictionary: o, overrideLocale: a }) {
  const { notify: s } = de(),
    { recordCounter: l } = _e(),
    { featureName: u } = ge(),
    [d, p] = vt(),
    [h, f] = vt(void 0),
    m = Et(() => {
      var e;
      const n = Object.freeze(
        [
          a,
          t.documentElement.lang,
          null === (e = c.Shopify) || void 0 === e ? void 0 : e.locale,
          ...r.languages,
        ].filter((t) => t)
      );
      let o;
      for (const t of n) {
        if (wn(t)) {
          o = t;
          break;
        }
        try {
          const e = new Intl.Locale(t);
          if (e.language && wn(e.language)) {
            o = e.language;
            break;
          }
          l("shop_js_unsupported_locale", { attributes: { locale: t } }),
            console.error(`Unsupported locale: "${t}"`);
        } catch (e) {
          l("shop_js_invalid_locale", { attributes: { locale: t } }),
            console.error(`Invalid locale: "${t}"`);
        }
      }
      return o || "en";
    }, [a, l]),
    _ = Et(
      () =>
        e(this, void 0, void 0, function* () {
          if (wn(h))
            try {
              if (!xn.has(h)) {
                p(!0);
                try {
                  const t = yield _n(
                    () =>
                      e(this, void 0, void 0, function* () {
                        return yield { button: { close: "Close" } };
                      }),
                    { maxRetries: 5, retryDelay: 1e3 }
                  );
                  xn.set(h, t);
                } catch (t) {
                  if ("en" !== h)
                    throw new i(
                      "Failed to fetch non-English translations",
                      "HandledTranslationFetchError"
                    );
                  s(
                    new i(
                      `Failed to load shared translations for "en" locale: ${t}`,
                      "TranslationFetchError"
                    )
                  );
                }
              }
              if (u && o) {
                p(!0);
                try {
                  const t =
                    (yield _n(
                      () =>
                        e(this, void 0, void 0, function* () {
                          return o(h);
                        }),
                      { maxRetries: 5, retryDelay: 1e3 }
                    )) || {};
                  bn.push(t);
                } catch (t) {
                  if ("en" !== h)
                    throw new i(
                      "Failed to fetch non-English translations",
                      "HandledTranslationFetchError"
                    );
                  s(
                    new i(
                      `Failed to load ${u} translations for "en" locale: ${t}`,
                      "TranslationFetchError"
                    )
                  );
                }
              }
              yn.push(() => p(!1)), kn(h);
            } catch (t) {
              t instanceof i &&
                "HandledTranslationFetchError" === t.name &&
                (l("shop_js_handle_silent_error", {
                  attributes: { error: t.name, locale: h },
                }),
                f("en"));
            }
        }),
      [u, o, h, s, l]
    );
  wt(() => {
    const t = m();
    f(t);
  }, [m]),
    wt(() => {
      try {
        _();
      } catch (t) {
        t instanceof Error && s(t);
      }
    }, [_, h, s]);
  const v = kt(() => ({ loading: d, locale: h, translations: xn }), [d, h]);
  return nt(gn.Provider, { value: v, children: !1 === d && n });
}
function Sn(t, e = 200, n = !1) {
  const o = bt(),
    r = bt(t);
  return (
    (r.current = t),
    Et(
      (...t) => {
        var i;
        const a = n && !o.current;
        "number" == typeof o.current && clearTimeout(o.current),
          (o.current = setTimeout(
            (...t) => {
              var e;
              (o.current = void 0),
                n ||
                  null === (e = r.current) ||
                  void 0 === e ||
                  e.call(r, ...t);
            },
            e,
            ...t
          )),
          a && (null === (i = r.current) || void 0 === i || i.call(r, ...t));
      },
      [e, n]
    )
  );
}
function jn(t, e, n) {
  return (
    (e = (function (t) {
      var e = (function (t, e) {
        if ("object" != typeof t || !t) return t;
        var n = t[Symbol.toPrimitive];
        if (void 0 !== n) {
          var o = n.call(t, e);
          if ("object" != typeof o) return o;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return ("string" === e ? String : Number)(t);
      })(t, "string");
      return "symbol" == typeof e ? e : e + "";
    })(e)) in t
      ? Object.defineProperty(t, e, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (t[e] = n),
    t
  );
}
function Pn(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e &&
      (o = o.filter(function (e) {
        return Object.getOwnPropertyDescriptor(t, e).enumerable;
      })),
      n.push.apply(n, o);
  }
  return n;
}
function On(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = null != arguments[e] ? arguments[e] : {};
    e % 2
      ? Pn(Object(n), !0).forEach(function (e) {
          jn(t, e, n[e]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
      : Pn(Object(n)).forEach(function (e) {
          Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
        });
  }
  return t;
}
const Mn = "http://localhost:8082",
  Cn = "https://monorail-edge.shopifysvc.com",
  Tn = "/v1/produce";
function In(t) {
  return void 0 !== t.schemaId;
}
class An {
  constructor(t) {
    this.producer = t;
  }
  do(t, e) {
    return In(t) ? this.producer.produce(t) : this.producer.produceBatch(t);
  }
}
function Nn() {
  if (
    "undefined" != typeof crypto &&
    crypto &&
    "function" == typeof crypto.randomUUID
  )
    return crypto.randomUUID();
  const t = new Array(36);
  for (let e = 0; e < 36; e++) t[e] = Math.floor(16 * Math.random());
  return (
    (t[14] = 4),
    (t[19] = t[19] &= -5),
    (t[19] = t[19] |= 8),
    (t[8] = t[13] = t[18] = t[23] = "-"),
    t.map((t) => t.toString(16)).join("")
  );
}
function Dn(t, e = !0) {
  return t && Object.keys(t).length && e
    ? Object.keys(t)
        .map((e) => ({ [Un(e)]: t[e] }))
        .reduce((t, e) => On(On({}, t), e))
    : t;
}
function Un(t) {
  return t
    .split(/(?=[A-Z])/)
    .join("_")
    .toLowerCase();
}
function zn(t) {
  return t.events.map((t) => {
    let e = !0,
      n = !0;
    return (
      t &&
        t.options &&
        Object.prototype.hasOwnProperty.call(t.options, "convertEventCase") &&
        (e = Boolean(t.options.convertEventCase)),
      t &&
        t.options &&
        Object.prototype.hasOwnProperty.call(
          t.options,
          "convertMetaDataCase"
        ) &&
        (n = Boolean(t.options.convertMetaDataCase)),
      On(
        { schema_id: t.schemaId, payload: Dn(t.payload, e) },
        t.metadata && { metadata: Dn(t.metadata, n) }
      )
    );
  });
}
class Rn extends Error {
  constructor(t) {
    super(
      `Error producing to the Monorail Edge. Response received: ${JSON.stringify(
        t
      )}`
    ),
      jn(this, "name", "MonorailUnableToProduceError"),
      (this.response = t),
      Object.setPrototypeOf(this, Rn.prototype);
  }
}
class Bn extends Error {
  constructor(t) {
    super(
      `Response not from Monorail Edge. Response received: ${JSON.stringify(t)}`
    ),
      jn(this, "name", "MonorailInterceptedProduceError"),
      (this.response = t),
      Object.setPrototypeOf(this, Bn.prototype);
  }
}
class Fn extends Error {
  constructor(t) {
    super(
      `Error producing to the Monorail Edge. Response received: ${JSON.stringify(
        t
      )}`
    ),
      jn(this, "name", "MonorailBatchProduceError"),
      Object.setPrototypeOf(this, Fn.prototype),
      (this.response = t);
  }
}
class Hn extends Error {
  constructor(t, e) {
    super(
      `Error completing request. A network failure may have prevented the request from completing. Error: ${t}. Schemas: ${Array.from(
        new Set(e)
      ).join(", ")}`
    ),
      jn(this, "name", "MonorailRequestError"),
      Object.setPrototypeOf(this, Hn.prototype);
  }
}
class Ln extends Error {
  constructor(t, e) {
    super(
      `Error reading response from Monorail Edge. Status: ${
        e || "unknown"
      }. Error: ${(null == t ? void 0 : t.message) || "Unknown error"}`
    ),
      jn(this, "name", "MonorailResponseReadError"),
      (this.error = t),
      (this.status = e),
      Object.setPrototypeOf(this, Ln.prototype);
  }
}
class Vn {
  static withEndpoint(t) {
    return new Vn(`https://${new URL(t).hostname}`);
  }
  constructor(t = Mn, e = {}) {
    var n, o;
    if (
      ((this.edgeDomain = t),
      (this.optionsOrKeepalive = e),
      "boolean" == typeof e)
    )
      return (
        (this.keepalive = e), void (this.detectInterceptedErrorEnabled = !1)
      );
    (this.keepalive = null !== (n = e.keepalive) && void 0 !== n && n),
      (this.detectInterceptedErrorEnabled =
        null !== (o = e.detectInterceptedErrorEnabled) && void 0 !== o && o);
  }
  async produceBatch(t) {
    const e = { events: zn(t), metadata: Dn(t.metadata) };
    let n, o;
    try {
      n = await fetch(this.produceBatchEndpoint(), {
        method: "post",
        headers: $n(t.metadata),
        body: JSON.stringify(e),
        keepalive: this.keepalive,
      });
    } catch (e) {
      throw new Hn(
        e,
        t.events.map((t) => t.schemaId)
      );
    }
    if (207 === n.status) {
      const t = await n.json();
      throw new Fn(t);
    }
    try {
      o = await n.text();
    } catch (t) {
      throw new Ln(t, n.status);
    }
    if (!n.ok) {
      if (
        !Boolean(n.headers.get("x-request-id")) &&
        this.detectInterceptedErrorEnabled
      )
        throw new Bn({ status: n.status, message: o });
      throw new Rn({ status: n.status, message: o });
    }
    return { status: n.status };
  }
  async produce(t) {
    let e,
      n,
      o = !0;
    t &&
      t.options &&
      Object.prototype.hasOwnProperty.call(t.options, "convertEventCase") &&
      (o = Boolean(t.options.convertEventCase));
    try {
      e = await (async function ({ endpoint: t, event: e, keepalive: n }) {
        var o, r, i, a, s;
        const l = e.metadata
          ? {
              clientMessageId:
                null === (o = e.metadata) || void 0 === o
                  ? void 0
                  : o.clientMessageId,
              eventCreatedAtMs:
                null === (r = e.metadata) || void 0 === r
                  ? void 0
                  : r.eventCreatedAtMs,
              consent:
                null === (i = e.metadata) || void 0 === i ? void 0 : i.consent,
              consent_provider:
                null === (a = e.metadata) || void 0 === a
                  ? void 0
                  : a.consent_provider,
              consent_version:
                null === (s = e.metadata) || void 0 === s
                  ? void 0
                  : s.consent_version,
            }
          : void 0;
        return fetch(null != t ? t : Cn + Tn, {
          method: "post",
          headers: $n(e.metadata),
          body: JSON.stringify({
            schema_id: e.schemaId,
            payload: e.payload,
            metadata: l && Dn(l, !0),
          }),
          keepalive: n,
        });
      })({
        endpoint: this.produceEndpoint(),
        keepalive: this.keepalive,
        event: On(On({}, t), {}, { payload: Dn(t.payload, o) }),
      });
    } catch (e) {
      throw new Hn(e, [t.schemaId]);
    }
    if (!e) throw new Rn({ message: "No response from edge" });
    try {
      n = await e.text();
    } catch (t) {
      throw new Ln(t, e.status);
    }
    if (!e.ok) {
      if (
        !Boolean(e.headers.get("x-request-id")) &&
        this.detectInterceptedErrorEnabled
      )
        throw new Bn({ status: e.status, message: n });
      throw new Rn({ status: e.status, message: n });
    }
    return { status: e.status };
  }
  produceBatchEndpoint() {
    return this.edgeDomain + "/unstable/produce_batch";
  }
  produceEndpoint() {
    return this.edgeDomain + Tn;
  }
}
function $n(t) {
  const e = {
    "Content-Type": "application/json; charset=utf-8",
    "X-Monorail-Edge-Event-Created-At-Ms": (
      (t && t.eventCreatedAtMs) ||
      Date.now()
    ).toString(),
    "X-Monorail-Edge-Event-Sent-At-Ms": Date.now().toString(),
    "X-Monorail-Edge-Client-Message-Id": (
      (t && t.clientMessageId) ||
      Nn()
    ).toString(),
  };
  return (
    t && t.userAgent && (e["User-Agent"] = t.userAgent),
    t && t.remoteIp && (e["X-Forwarded-For"] = t.remoteIp),
    t &&
      t.deviceInstallId &&
      (e["X-Monorail-Edge-Device-Install-Id"] = t.deviceInstallId),
    t && t.client && (e["X-Monorail-Edge-Client"] = t.client),
    t && t.clientOs && (e["X-Monorail-Edge-Client-OS"] = t.clientOs),
    e
  );
}
class Wn {
  static printWelcomeMessage(t) {
    console.log(
      `%c👋 from Monorail%c\n\nWe've noticed that you're${
        t ? "" : " not"
      } running in debug mode. As such, we will ${
        t ? "produce" : "not produce"
      } Monorail events to the console. \n\nIf you want Monorail events to ${
        t ? "stop" : "start"
      } appearing here, %cset debugMode=${(!t).toString()}%c, for the Monorail Log Producer in your code.`,
      "font-size: large;",
      "font-size: normal;",
      "font-weight: bold;",
      "font-weight: normal;"
    );
  }
  constructor(t) {
    (this.sendToConsole = t), t && Wn.printWelcomeMessage(t);
  }
  async produce(t) {
    return (
      this.sendToConsole && console.log("Monorail event produced", t),
      new Promise((e) => {
        e(t);
      })
    );
  }
  produceBatch(t) {
    return (
      this.sendToConsole && console.log("Monorail Batch event produced", t),
      new Promise((e) => {
        e(t);
      })
    );
  }
}
class qn {
  constructor(t) {
    this.version = t.version;
  }
}
class Kn {
  constructor(t, e = () => !1) {
    if ((jn(this, "eventsAwaitingConsent", []), null == t || !t.provider))
      throw new Xn(
        "ConsentTrackingMiddleware requires an instance of ConsentTrackingProvider"
      );
    (this.isStrictlyNecessary = e), (this.provider = t.provider);
  }
  async do(t, e) {
    if (In(t)) {
      const n = await this.provider.annotateEvent(t);
      return this.isConsentGivenForEmission(n)
        ? (await this.processBufferedEvents(e), e(n))
        : this.isStrictlyNecessary(n)
        ? e(n)
        : (this.eventsAwaitingConsent.push(t),
          Promise.resolve({
            status: 0,
            message:
              "Consent not granted and event not marked strictly necessary, event not sent",
          }));
    }
    {
      if (
        this.isConsentGivenForEmission(
          await this.provider.annotateEvent(t.events[0])
        )
      ) {
        await this.processBufferedEvents(e);
        const n = await Promise.all(
          t.events.map((t) => this.provider.annotateEvent(t))
        );
        return e(On(On({}, t), {}, { events: n }));
      }
      const n = t.events.filter(
        (t) =>
          !!this.isStrictlyNecessary(t) ||
          (this.eventsAwaitingConsent.push(t), !1)
      );
      if (n.length > 0) {
        const o = await Promise.all(
          n.map((t) => this.provider.annotateEvent(t))
        );
        return e(On(On({}, t), {}, { events: o }));
      }
      return Promise.resolve({
        status: 0,
        message:
          "Consent not granted for any event, and no event marked strictly necessary, event batch not sent",
      });
    }
  }
  isConsentGivenForEmission(t) {
    var e;
    const n = null === (e = t.metadata) || void 0 === e ? void 0 : e.consent,
      o = this.provider.getRequiredConsentForEmission();
    return Boolean(Array.isArray(n) && n.some((t) => o.includes(t)));
  }
  async processBufferedEvents(t) {
    if (0 === this.eventsAwaitingConsent.length) return;
    const e = this.eventsAwaitingConsent;
    this.eventsAwaitingConsent = [];
    const n = await Promise.all(e.map((t) => this.provider.annotateEvent(t)));
    await t({ events: n });
  }
}
class Xn extends Error {
  constructor(t) {
    super(t), Object.setPrototypeOf(this, Xn.prototype);
  }
}
function Yn(t, e) {
  var n, o, r;
  if (t === e) return !0;
  if (typeof t != typeof e) return !1;
  if (
    "function" == typeof t &&
    void 0 !==
      (null === (n = t.toString) || void 0 === n ? void 0 : n.call(t)) &&
    (null === (o = t.toString) || void 0 === o ? void 0 : o.call(t)) ===
      (null === (r = e.toString) || void 0 === r ? void 0 : r.call(e))
  )
    return !0;
  if (t && e && "object" == typeof t && "object" == typeof e) {
    if (t.constructor !== e.constructor) return !1;
    let n, o;
    const r = Object.keys(t);
    if (Array.isArray(t)) {
      if (((n = t.length), n !== e.length)) return !1;
      for (o = n; 0 != o--; ) if (!Yn(t[o], e[o])) return !1;
      return !0;
    }
    if (t.valueOf !== Object.prototype.valueOf)
      return t.valueOf() === e.valueOf();
    if (t.toString !== Object.prototype.toString)
      return t.toString() === e.toString();
    if (((n = r.length), n !== Object.keys(e).length)) return !1;
    for (o = n; 0 != o--; )
      if (!Object.prototype.hasOwnProperty.call(e, r[o])) return !1;
    for (o = n; 0 != o--; ) {
      const n = r[o];
      if (!Yn(t[n], e[n])) return !1;
    }
    return !0;
  }
  return t != t && e != e;
}
const Gn = "",
  Jn = "1",
  Zn = "0",
  Qn = "p",
  to = "a",
  eo = "m",
  no = "t",
  oo = "m",
  ro = "a",
  io = "p",
  ao = "s";
function so(t) {
  try {
    return decodeURIComponent(t);
  } catch (t) {
    return "";
  }
}
function lo(t, e = !1) {
  const n = (function () {
    try {
      return document.cookie;
    } catch {
      return !1;
    }
  })()
    ? document.cookie.split("; ")
    : [];
  for (let e = 0; e < n.length; e++) {
    const [o, r] = n[e].split("=");
    if (t === so(o)) {
      return so(r);
    }
  }
  if (
    e &&
    "_tracking_consent" === t &&
    !window.localStorage.getItem("tracking_consent_fetched")
  ) {
    if ("undefined" != typeof __CtaTestEnv__ && "true" === __CtaTestEnv__)
      return;
    return (
      console.debug("_tracking_consent missing"),
      (function (t = "/") {
        const e = new XMLHttpRequest();
        e.open("HEAD", t, !1), (e.withCredentials = !0), e.send();
      })(),
      window.localStorage.setItem("tracking_consent_fetched", "true"),
      lo(t, !1)
    );
  }
}
function co() {
  const t =
    new URLSearchParams(window.location.search).get("_cs") ||
    lo("_tracking_consent");
  if (void 0 !== t)
    return (function (t) {
      const e = t.slice(0, 1);
      if ("{" == e)
        return (function (t) {
          var e;
          let n;
          try {
            n = JSON.parse(t);
          } catch {
            return;
          }
          if ("2.1" !== n.v) return;
          if (null === (e = n.con) || void 0 === e || !e.CMP) return;
          return n;
        })(t);
      if ("3" == e)
        return (function (t) {
          const e = t.slice(1).split("_"),
            [n, o, r, i, a] = e;
          let s, l;
          try {
            s = e[5] ? JSON.parse(e.slice(5).join("_")) : void 0;
          } catch {}
          if (a) {
            const t = a.replace(/\*/g, "/").replace(/-/g, "+"),
              e = Array.from(atob(t))
                .map((t) => t.charCodeAt(0).toString(16).padStart(2, "0"))
                .join("");
            l = [8, 13, 18, 23].reduce(
              (t, e) => t.slice(0, e) + "-" + t.slice(e),
              e
            );
          }
          function c(t) {
            const e = n.split(".")[0];
            return e.includes(t.toLowerCase())
              ? Zn
              : e.includes(t.toUpperCase())
              ? Jn
              : Gn;
          }
          function u(t) {
            return n.includes(t.replace("t", "s").toUpperCase());
          }
          return {
            v: "3",
            con: {
              CMP: { [ro]: c(ro), [io]: c(io), [oo]: c(oo), [ao]: c(ao) },
            },
            region: o || "",
            cus: s,
            purposes: { [to]: u(to), [Qn]: u(Qn), [eo]: u(eo), [no]: u(no) },
            sale_of_data_region: "t" == i,
            display_banner: "t" == r,
            consent_id: l,
          };
        })(t);
      return;
    })(t);
}
function uo(t) {
  const e = co();
  if (!e || !e.purposes) return !0;
  const n = e.purposes[t];
  return "boolean" != typeof n || n;
}
function po() {
  return uo(to);
}
function ho() {
  return uo(Qn);
}
function fo() {
  return uo(eo);
}
function mo() {
  return uo(no);
}
function _o() {
  const t = [];
  return (
    po() && t.push("analytics"),
    fo() && t.push("marketing"),
    mo() && t.push("sale_of_data"),
    ho() && t.push("preferences"),
    t
  );
}
class vo extends qn {
  async annotateEvent(t) {
    return Promise.resolve(
      (function (t, e) {
        if ("v1" === e) {
          const n = _o();
          return {
            ...t,
            metadata: {
              ...(null == t ? void 0 : t.metadata),
              consent: n,
              consent_provider: "consent-tracking-api",
              consent_version: e,
            },
          };
        }
        throw new go(e || "unknown");
      })(t, this.version)
    );
  }
  getRequiredConsentForEmission() {
    if ("v1" === this.version) return ["analytics", "marketing"];
    throw new go(this.version || "unknown");
  }
}
class go extends Error {
  constructor(t) {
    super(`Version ${t} is not supported by the consent-tracking-api provider`),
      (this.name = "MonorailConsentTrackingApiProviderVersionError"),
      Object.setPrototypeOf(this, go.prototype);
  }
}
function wo() {
  var e;
  const n =
    null === (e = t.querySelector("script#shop-js-analytics")) || void 0 === e
      ? void 0
      : e.innerHTML;
  return n ? JSON.parse(n) : {};
}
function yo() {
  return e(this, void 0, void 0, function* () {
    let t;
    return Promise.race([
      new Promise((e) => (t = setTimeout(() => e({}), 1e4))),
      new Promise((t) => {
        var e, n, o;
        const r =
          (null ===
            (n =
              null === (e = c.ShopifyAnalytics) || void 0 === e
                ? void 0
                : e.lib) || void 0 === n
            ? void 0
            : n.ready) ||
          (null === (o = c.analytics) || void 0 === o ? void 0 : o.ready);
        null == r ||
          r(() => {
            var e, n, o, r;
            const i =
                (null ===
                  (n =
                    null === (e = c.ShopifyAnalytics) || void 0 === e
                      ? void 0
                      : e.lib) || void 0 === n
                  ? void 0
                  : n.trekkie) ||
                (null === (o = c.analytics) || void 0 === o
                  ? void 0
                  : o.trekkie),
              a =
                null !== (r = null == i ? void 0 : i.defaultAttributes) &&
                void 0 !== r
                  ? r
                  : {};
            t(a);
          });
      }),
    ]).finally(() => clearTimeout(t));
  });
}
function bo(...t) {
  return e(this, void 0, void 0, function* () {
    var e;
    if (!c.ShopifyAnalytics && !c.analytics) return {};
    let n;
    Boolean(null === (e = c.trekkie) || void 0 === e ? void 0 : e.ready)
      ? (n = yo())
      : ((c.trekkie = c.trekkie || []),
        (n = new Promise((t) => {
          c.trekkie.push([
            "ready",
            () => {
              t(yo());
            },
          ]);
        })));
    const o = yield n;
    return t.reduce((t, e) => {
      const n = o[e];
      return void 0 !== n && (t[e] = n), t;
    }, {});
  });
}
var xo;
const ko = "unspecified",
  Eo = (function () {
    const t = new vo({ version: "v1" });
    return [new Kn({ provider: t })];
  })(),
  So = [
    "completed",
    "emailsubmitted",
    "namesubmitted",
    "sheetmodalclosed",
    "sheetmodalopened",
  ],
  jo = class t {
    static createLogProducer(e) {
      return new t(new Wn(e.debugMode), e.middleware || []);
    }
    static createHttpProducerWithEndpoint(e, n = []) {
      return new t(Vn.withEndpoint(e), n);
    }
    static createHttpProducer(e) {
      return new t(
        e.production ? new Vn(Cn, e.options) : new Vn(Mn, e.options),
        e.middleware || []
      );
    }
    static buildMiddlewareChain(t, e = 0) {
      return e === t.length
        ? this.identityFn
        : (n) => t[e].do(n, this.buildMiddlewareChain(t, e + 1));
    }
    constructor(e, n) {
      (this.producer = e),
        (this.middleware = n),
        (this.executeChain = t.buildMiddlewareChain(
          this.middleware.concat(new An(e))
        ));
    }
    produce(t) {
      return (
        (t.metadata = On(
          { eventCreatedAtMs: Date.now(), clientMessageId: Nn() },
          t.metadata
        )),
        this.executeChain(t)
      );
    }
    produceBatch(t) {
      return this.executeChain(t);
    }
  }.createHttpProducer({ production: !0, middleware: Eo });
class Po {
  constructor({
    analyticsData: t,
    devMode: e = !1,
    notify: o,
    recordCounter: r,
  }) {
    var i;
    xo.set(this, void 0),
      (this.featureInitializationEventAlreadyEmitted = !1),
      (this.trackedPageImpressions = new Set()),
      n(
        this,
        xo,
        Object.assign(Object.assign({}, t), {
          flowVersion: null !== (i = t.flowVersion) && void 0 !== i ? i : ko,
        }),
        "f"
      ),
      (this.devMode = e),
      (this.notify = o),
      (this.recordCounter = r),
      (this.clearTrackedPageImpressions =
        this.clearTrackedPageImpressions.bind(this)),
      (this.produceMonorailEvent = this.produceMonorailEvent.bind(this)),
      (this.trackFeatureInitialization =
        this.trackFeatureInitialization.bind(this)),
      (this.trackModalStateChange = this.trackModalStateChange.bind(this)),
      (this.trackPageImpression = this.trackPageImpression.bind(this)),
      (this.trackUserAction = this.trackUserAction.bind(this)),
      (this.trackPostMessageTransmission =
        this.trackPostMessageTransmission.bind(this));
  }
  get analyticsData() {
    return o(this, xo, "f");
  }
  set analyticsData(t) {
    const e = Object.assign(Object.assign({}, o(this, xo, "f")), t);
    Yn(e, o(this, xo, "f")) || n(this, xo, e, "f");
  }
  clearTrackedPageImpressions() {
    this.trackedPageImpressions.clear();
  }
  produceMonorailEvent({ event: t, onError: e, trekkieAttributes: n }) {
    this.devMode ||
      (!n || Object.keys(n).length
        ? ((t.payload = Object.assign(t.payload, n)),
          jo.produce(t).catch((t) => {
            var n;
            if (
              (null == e || e(t),
              (function (t) {
                var e, n, o, r, i, a, s;
                const l = t instanceof Ln && 200 === t.status;
                return !(
                  t instanceof Hn ||
                  t instanceof Rn ||
                  (null === (e = null == t ? void 0 : t.message) || void 0 === e
                    ? void 0
                    : e.includes("Invalid agent:")) ||
                  (null === (n = null == t ? void 0 : t.message) || void 0 === n
                    ? void 0
                    : n.includes(".text is not a function")) ||
                  (null === (o = null == t ? void 0 : t.message) || void 0 === o
                    ? void 0
                    : o.includes(
                        "event_sent_at_ms metadata field cannot be empty"
                      )) ||
                  (null === (r = null == t ? void 0 : t.message) || void 0 === r
                    ? void 0
                    : r.includes(
                        "event_created_at_ms metadata field cannot be empty."
                      )) ||
                  (null === (i = null == t ? void 0 : t.message) || void 0 === i
                    ? void 0
                    : i.match(
                        /Cannot read properties of (null|undefined) \(reading 'status'\)/
                      )) ||
                  (null === (a = null == t ? void 0 : t.message) || void 0 === a
                    ? void 0
                    : a.match(
                        /(null|undefined) is not an object \(evaluating '[a-zA-Z]+\.status'\)/
                      )) ||
                  (null === (s = null == t ? void 0 : t.message) || void 0 === s
                    ? void 0
                    : s.match(/[a-zA-Z]+ is (null|undefined)/)) ||
                  l
                );
              })(t))
            ) {
              const e =
                t instanceof Error
                  ? t
                  : new i(String(t), "MonorailProducerError");
              if (
                (null === (n = this.notify) || void 0 === n || n.call(this, e),
                this.recordCounter)
              ) {
                const t = (function (t) {
                  const e = Object.values(nn).find(([e, n]) =>
                    t.message.includes(n)
                  );
                  return (null == e ? void 0 : e[0]) || "otherErrors";
                })(e);
                this.recordCounter("shop_js_monorail_producer_error", {
                  attributes: { error: t },
                });
              }
            }
          }))
        : null == e || e({ message: "trekkie attributes are empty" }));
  }
  trackFeatureInitialization() {
    return e(this, void 0, void 0, function* () {
      var t, e, n, o;
      const {
        analyticsTraceId: r,
        apiKey: a,
        checkoutToken: s,
        flow: l,
        flowVersion: u = ko,
        shopId: d,
        source: p = "unspecified",
        uxMode: h,
      } = this.analyticsData;
      if (!l) return;
      this.featureInitializationEventAlreadyEmitted &&
        (null === (t = this.notify) ||
          void 0 === t ||
          t.call(
            this,
            new i(
              `Feature Initialize Event already emitted once for the feature ${l}`,
              "MonorailLogicError",
              r
            )
          ));
      const f = wo(),
        m =
          null !== (e = null == f ? void 0 : f.pageType) && void 0 !== e
            ? e
            : "",
        _ = yield bo(
          "customerId",
          "isPersistentCookie",
          "path",
          "uniqToken",
          "visitToken"
        ),
        v = Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign({}, a && { apiKey: a }),
                s && { checkoutToken: s }
              ),
              d && { shopId: d }
            ),
            _
          ),
          {
            analyticsTraceId: r,
            flow: l,
            flowVersion: u,
            sdkVersion: "1.1.0-beta",
            shopPermanentDomain:
              null !==
                (o =
                  null === (n = c.Shopify) || void 0 === n ? void 0 : n.shop) &&
              void 0 !== o
                ? o
                : "",
            source: p,
            storefrontPageType: m,
            uxMode: h,
          }
        );
      (this.featureInitializationEventAlreadyEmitted = !0),
        this.produceMonorailEvent({
          event: {
            schemaId: "shopify_pay_login_with_shop_sdk_feature_initialize/1.1",
            payload: v,
          },
        });
    });
  }
  trackModalStateChange({ currentState: t, dismissMethod: e, reason: n }) {
    var o;
    const {
      analyticsTraceId: r,
      checkoutToken: i,
      flow: a,
      flowVersion: s = "unspecified",
    } = this.analyticsData;
    a &&
      (this.produceMonorailEvent({
        event: {
          schemaId: "shop_identity_modal_state_change/1.4",
          payload: {
            analyticsTraceId: r,
            checkoutToken: i,
            currentState: t,
            dismissMethod: e,
            flow: a,
            flowVersion: s,
            previousState: this.previousModalState,
            reason: n,
            zoom: `${
              null === (o = c.visualViewport) || void 0 === o ? void 0 : o.scale
            }`,
          },
        },
      }),
      (this.previousModalState = t));
  }
  trackPageImpression(t) {
    return e(
      this,
      arguments,
      void 0,
      function* ({
        allowDuplicates: t = !1,
        analyticsTraceId: e = this.analyticsData.analyticsTraceId,
        flow: n = this.analyticsData.flow,
        page: o,
        shopAccountUuid: r,
      }) {
        var i, a, s;
        if (!t && this.trackedPageImpressions.has(o)) return;
        const {
          apiKey: l,
          checkoutToken: u,
          flowVersion: d = ko,
        } = this.analyticsData;
        if (!n) return;
        this.trackedPageImpressions.add(o);
        const p = wo(),
          h =
            null !== (i = null == p ? void 0 : p.pageType) && void 0 !== i
              ? i
              : "",
          f = yield bo(
            "customerId",
            "isPersistentCookie",
            "path",
            "uniqToken",
            "visitToken"
          ),
          m = Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign({}, l && { apiKey: l }),
                  u && { checkoutToken: u }
                ),
                r && { shopAccountUuid: r }
              ),
              f
            ),
            {
              analyticsTraceId: e,
              flow: n,
              flowVersion: d,
              pageName: o,
              sdkVersion: "1.1.0-beta",
              shopPermanentDomain:
                null !==
                  (s =
                    null === (a = c.Shopify) || void 0 === a
                      ? void 0
                      : a.shop) && void 0 !== s
                  ? s
                  : "",
              storefrontPageType: h,
            }
          );
        this.produceMonorailEvent({
          event: {
            payload: m,
            schemaId: "shopify_pay_login_with_shop_sdk_page_impressions/3.3",
          },
          onError: () => {
            this.trackedPageImpressions.delete(o);
          },
          trekkieAttributes: f,
        });
      }
    );
  }
  trackUserAction({ userAction: t }) {
    var e, n;
    const {
      analyticsTraceId: o,
      apiKey: r,
      checkoutToken: i,
      checkoutVersion: a,
      flow: s,
      flowVersion: l = ko,
      shopId: u,
    } = this.analyticsData;
    if (!s) return;
    const d = Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign({}, r && { apiKey: r }),
            i && { checkoutToken: i }
          ),
          a && { checkoutVersion: a }
        ),
        u && { shopId: u }
      ),
      {
        analyticsTraceId: o,
        flow: s,
        flowVersion: l,
        sdkVersion: "1.1.0-beta",
        shopPermanentDomain:
          null !==
            (n = null === (e = c.Shopify) || void 0 === e ? void 0 : e.shop) &&
          void 0 !== n
            ? n
            : "",
        userAction: t,
      }
    );
    this.produceMonorailEvent({
      event: {
        schemaId: "shopify_pay_login_with_shop_sdk_user_actions/2.2",
        payload: d,
      },
    });
  }
  trackPostMessageTransmission({ direction: t, event: e }) {
    var n;
    const o = e.type;
    if (!So.includes(o)) return;
    const r = Date.now(),
      i = e.messageId,
      {
        analyticsTraceId: a,
        checkoutToken: s,
        shopPermanentDomain: l,
      } = this.analyticsData,
      c = (function (t) {
        return "email" in t;
      })(e)
        ? e.email
        : void 0,
      u = { eventType: o, direction: t, actor: "shop-js" };
    null === (n = this.recordCounter) ||
      void 0 === n ||
      n.call(this, "shop_js_post_message_transmission", { attributes: u }),
      this.produceMonorailEvent({
        event: {
          schemaId: "shop_identity_post_message_transmission/1.0",
          payload: {
            messageId: i,
            messageDirection: t,
            actor: "shop-js",
            payloadType: o,
            clientTimestampMs: r,
            analyticsTraceId: a,
            checkoutToken: s,
            shopifyDomain: l,
            email: c,
          },
        },
      });
  }
}
xo = new WeakMap();
const Oo = ({
  analyticsContext: t = "loginWithShop",
  apiKey: e,
  checkoutVersion: n,
  checkoutToken: o,
  children: r,
  flow: i,
  flowVersion: a,
  shopId: s = 0,
  shopPermanentDomain: l,
  source: c,
  uxMode: u,
}) => {
  const { notify: d } = de(),
    { recordCounter: p } = _e(),
    { devMode: h, instanceId: f } = ge(),
    m = bt({
      analyticsContext: t,
      analyticsTraceId: f,
      apiKey: e,
      checkoutVersion: n,
      checkoutToken: o,
      flow: i,
      flowVersion: a,
      shopId: s,
      shopPermanentDomain: l,
      source: c,
      uxMode: u,
    }),
    _ = kt(
      () =>
        new Po({
          analyticsData: m.current,
          devMode: h,
          notify: d,
          recordCounter: p,
        }),
      [h, d, p]
    );
  (_.analyticsData = Object.assign(Object.assign({}, m.current), {
    analyticsTraceId: f,
    analyticsContext: t,
    apiKey: e,
    checkoutVersion: n,
    checkoutToken: o,
    flow: i,
    flowVersion: a,
    shopId: s,
    shopPermanentDomain: l,
    source: c,
    uxMode: u,
  })),
    wt(
      () => () => {
        _.clearTrackedPageImpressions();
      },
      [_]
    );
  const v = Sn(() => {
    _.trackFeatureInitialization();
  }, 100);
  wt(() => {
    v();
  }, [v]);
  const g = kt(
    () => ({
      analyticsData: _.analyticsData,
      getTrekkieAttributes: bo,
      produceMonorailEvent: _.produceMonorailEvent,
      trackModalStateChange: _.trackModalStateChange,
      trackPageImpression: _.trackPageImpression,
      trackUserAction: _.trackUserAction,
      trackPostMessageTransmission: _.trackPostMessageTransmission,
    }),
    [
      _.analyticsData,
      _.produceMonorailEvent,
      _.trackModalStateChange,
      _.trackPageImpression,
      _.trackUserAction,
      _.trackPostMessageTransmission,
    ]
  );
  return nt(he.Provider, { value: g, children: r });
};
function Mo({ children: t }) {
  const { featureName: e } = ge(),
    n = kt(() => new tn({ exporter: on() }), []),
    o = Et(
      ({ body: t, attributes: o }) => {
        n.log({
          body: t,
          attributes: Object.assign({ beta: !0, feature: e }, o),
        });
      },
      [n, e]
    ),
    r = Et(
      (t, o = {}) => {
        const { attributes: r, unit: i, value: a = 1 } = o;
        n.counter({
          attributes: Object.assign({ beta: !0, feature: e }, r),
          name: t,
          value: a,
          unit: i,
        });
      },
      [n, e]
    ),
    i = Et(
      (t, o = {}) => {
        const { attributes: r, unit: i, value: a = 1 } = o;
        n.gauge({
          attributes: Object.assign({ beta: !0, feature: e }, r),
          name: t,
          value: a,
          unit: i,
        });
      },
      [n, e]
    ),
    a = Et(
      (t, o = {}) => {
        const { attributes: r, unit: i, value: a = 1, bounds: s } = o;
        n.histogram({
          attributes: Object.assign({ beta: !0, feature: e }, r),
          bounds: s,
          name: t,
          value: a,
          unit: i,
        });
      },
      [n, e]
    ),
    s = kt(
      () => ({
        client: n,
        log: o,
        recordCounter: r,
        recordGauge: i,
        recordHistogram: a,
      }),
      [n, o, r, i, a]
    );
  return nt(me.Provider, { value: s, children: t });
}
const Co = "gravity-font-faces",
  To = ({
    authorizeStateEnabled: e = !0,
    children: n,
    devMode: o = !1,
    element: r,
    featureName: i,
    getFeatureDictionary: a,
    metricsEnabled: s = !0,
    monorailProps: l,
    overrideLocale: c,
  }) => {
    wt(() => {
      if (t.querySelector(`style[data-description="${Co}"]`)) return;
      const e = t.createElement("style");
      (e.dataset.description = Co),
        e.appendChild(
          t.createTextNode(
            "\n@font-face {\n  font-family: 'GTStandard-M';\n  src: url('https://cdn.shopify.com/shop-assets/static_uploads/shoplift/GTStandard-MRegular.woff2')\n    format('woff2');\n  font-style: normal;\n  font-weight: 450;\n  font-display: swap;\n}\n\n@font-face {\n  font-family: 'GTStandard-M';\n  src: url('https://cdn.shopify.com/shop-assets/static_uploads/shoplift/GTStandard-MMedium.woff2')\n    format('woff2');\n  font-style: normal;\n  font-weight: 500;\n  font-display: swap;\n}\n\n@font-face {\n  font-family: 'GTStandard-M';\n  src: url('https://cdn.shopify.com/shop-assets/static_uploads/shoplift/GTStandard-MSemibold.woff2')\n    format('woff2');\n  font-style: normal;\n  font-weight: 600;\n  font-display: swap;\n}"
          )
        ),
        t.head.appendChild(e);
    }, []);
    const d = kt(() => u(), []);
    wt(() => {
      r && r.setAttribute("data-instance-id", d);
    }, [r, d]);
    const p = kt(
      () => ({ devMode: o, element: r, featureName: i, instanceId: d }),
      [o, r, i, d]
    );
    return nt(ve.Provider, {
      value: p,
      children: nt(Io, {
        enabled: s,
        monorailProps: l,
        children: nt(En, {
          getFeatureDictionary: a,
          overrideLocale: c,
          children: nt(Ao, { enabled: e, children: n }),
        }),
      }),
    });
  };
function Io({ children: t, enabled: e = !0, monorailProps: n }) {
  return e
    ? nt(pn, {
        children: nt(hn, {
          children: nt(Mo, {
            children: nt(Oo, Object.assign({}, n, { children: t })),
          }),
        }),
      })
    : nt(T, { children: t });
}
function Ao({ children: t, enabled: e = !0 }) {
  return e ? nt(be, { children: t }) : t;
}
const No = c.HTMLElement,
  Do = (t) => {
    const e = c.HTMLElement;
    c.HTMLElement = No;
    const n = t();
    return (c.HTMLElement = e), n;
  },
  Uo = (e) => Do(() => t.createElement(e)),
  zo = {
    boolean: {
      stringify: (t) =>
        "" === t ? "true" : t ? /^[ty1-9]/i.test(t).toString() : "false",
      parse: (t, e, n) =>
        "" === t || (t ? /^[ty1-9]/i.test(t) : n.hasAttribute(e) && null === t),
    },
    function: {
      stringify: (t) =>
        "function" == typeof t
          ? t.name.replace("bound ", "")
          : "string" == typeof t
          ? t.replace("bound ", "")
          : t,
      parse: (t, e, n) => {
        if (!t) return null;
        const o =
          "undefined" != typeof window
            ? window[t]
            : "undefined" != typeof global
            ? global[t]
            : void 0;
        return "function" == typeof o ? o.bind(n) : void 0;
      },
    },
    number: {
      stringify: (t) => `${t}`,
      parse: (t) => {
        if (t) return parseFloat(t);
      },
    },
    string: {
      stringify: (t) => t,
      parse: (t) => {
        if (t) return t;
      },
    },
  };
function Ro(t, { methods: e, name: n, props: o, shadow: r }) {
  var l;
  if ("undefined" == typeof window) return;
  const { notify: c } = new dn(n);
  function u() {
    const e = ((t) => Do(() => Reflect.construct(HTMLElement, [], t)))(u);
    if (
      ((e._eventListenerReadyPromise = new Promise((t) => {
        e._eventListenerReadyPromiseResolve = t;
      })),
      (e._vdomComponent = t),
      (e._root = r ? e.attachShadow({ mode: r }) : e),
      r)
    ) {
      const t = new CSSStyleSheet();
      t.replaceSync(pe), (e._root.adoptedStyleSheets = [t]);
    }
    return e;
  }
  const d = new Map();
  Object.entries(o || {}).forEach(([t, e]) => {
    const n = a(t);
    d.set(n, { attribute: n, preactProp: t, type: e });
  });
  const p = Array.from(d.values()).map(({ attribute: t }) => t);
  function h(t) {
    this.getChildContext = () => t.context;
    const { context: e, children: n } = t;
    return Q(n, s(t, ["context", "children"]));
  }
  function f(t) {
    return M("slot", Object.assign({}, t));
  }
  function m(t, e) {
    if (3 === t.nodeType) return t.data;
    if (1 !== t.nodeType) return null;
    const n = {},
      o = [],
      { childNodes: r } = t;
    d.forEach(({ attribute: e, preactProp: o, type: r }) => {
      const i = zo[r],
        a = t.getAttribute(e);
      let s = a;
      ("boolean" === r || a) && (s = i.parse(a, e, t)),
        null !== s && ((n[e] = s), (n[o] = s));
    });
    for (const t of r) {
      const e = m(t, null);
      o.push(e);
    }
    const i = e ? M(f, null, o) : o;
    return M(e, n, i);
  }
  (u.prototype = Object.create(HTMLElement.prototype)),
    (u.prototype.constructor = u),
    (u.observedAttributes = p),
    (u.prototype.attributeChangedCallback = function (t, e, n) {
      if (!this._vdom) return;
      const o = d.get(t);
      if (!o) return;
      const { preactProp: r, type: i } = o,
        a = zo[i],
        s = {};
      if (n || "boolean" !== i) {
        if (i && n) {
          const e = a.parse(n, t, this);
          (s[t] = e), (s[r] = e);
        }
      } else {
        const e = a.parse(n, t, this);
        (s[t] = e), (s[r] = e);
      }
      (this._vdom = Q(this._vdom, s)), Z(this._vdom, this._root);
    }),
    (u.prototype.connectedCallback = function () {
      const t = new CustomEvent("_preact", {
        detail: {},
        bubbles: !0,
        cancelable: !0,
      });
      this.dispatchEvent(t);
      const e = t.detail.context;
      (this._vdom = M(
        h,
        Object.assign(Object.assign({}, this._props), {
          context: e,
          element: this,
        }),
        m(this, this._vdomComponent)
      )),
        Z(this._vdom, this._root);
    }),
    null == e ||
      e.forEach((t) => {
        u.prototype[t] = function (e) {
          this._eventListenerReadyPromise
            .then(() => {
              this.dispatchEvent(new CustomEvent(t, { detail: e }));
            })
            .catch(() => {
              c(
                new i(
                  `Custom element ${n}: Error listening for methods`,
                  "CustomElementMethodListenerError"
                )
              );
            });
        };
      }),
    (u.prototype.disconnectedCallback = function () {
      Z((this._vdom = null), this._root);
    }),
    d.forEach(({ attribute: t, type: e }) => {
      const n = zo[e];
      Object.defineProperty(u.prototype, t, {
        get() {
          return this._vdom && this._vdom.props ? this._vdom.props[t] : null;
        },
        set(o) {
          let r = o;
          this._vdom
            ? this.attributeChangedCallback(t, null, o)
            : (("boolean" === e || o) && (r = n.parse(o, t, this)),
              this._props || (this._props = {}),
              (this._props[t] = r),
              this.connectedCallback()),
            this.setAttribute(t, n.stringify(r));
        },
      });
    });
  return customElements.get(n)
    ? void 0
    : (null === (l = Reflect.defineProperty) ||
        void 0 === l ||
        l.call(Reflect, u, "componentVersion", { value: "preact" }),
      ((t, e) => {
        Do(() => {
          customElements.define(t, e);
        });
      })(n, u));
}
export {
  Yt as $,
  bt as A,
  dn as B,
  Rt as D,
  xt as F,
  gn as I,
  Po as M,
  tt as Q,
  To as R,
  tn as S,
  kt as T,
  yt as _,
  ge as a,
  de as b,
  fe as c,
  nt as d,
  vt as e,
  pe as f,
  Sn as g,
  Uo as h,
  gt as i,
  we as j,
  T as k,
  Yn as l,
  on as m,
  bo as n,
  Et as q,
  Ro as r,
  _e as u,
  St as x,
  wt as y,
};
//# sourceMappingURL=chunk.index_4uAqGWkW.en.esm.js.map
