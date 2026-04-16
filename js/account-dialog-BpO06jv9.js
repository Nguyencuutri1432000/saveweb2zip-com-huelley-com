var t,
  i,
  e,
  o,
  n,
  a,
  s,
  r,
  c,
  l,
  u,
  d,
  h,
  p,
  m,
  g,
  _,
  f,
  v,
  b,
  w,
  y,
  k,
  x,
  E,
  $,
  z,
  L,
  M,
  S,
  C,
  A,
  W,
  T,
  H,
  q,
  R,
  P,
  I,
  U,
  B,
  j,
  D,
  V,
  O,
  F,
  N,
  G,
  X,
  Z,
  J,
  Q,
  Y,
  K,
  tt = (t) => {
    throw TypeError(t);
  },
  it = (t, i, e) => i.has(t) || tt("Cannot " + e),
  et = (t, i, e) => (
    it(t, i, "read from private field"), e ? e.call(t) : i.get(t)
  ),
  ot = (t, i, e) =>
    i.has(t)
      ? tt("Cannot add the same private member more than once")
      : i instanceof WeakSet
      ? i.add(t)
      : i.set(t, e),
  nt = (t, i, e, o) => (
    it(t, i, "write to private field"), o ? o.call(t, e) : i.set(t, e), e
  ),
  at = (t, i, e) => (it(t, i, "access private method"), e);
import {
  h as st,
  c as rt,
  b as ct,
  e as lt,
  f as ut,
  r as dt,
  i as ht,
  d as pt,
  S as mt,
  j as gt,
  k as _t,
  l as ft,
} from "../account.js";
class AccountNavigation {
  constructor() {
    ot(this, t, null), ot(this, i, []);
  }
  get currentSubmenuParent() {
    return et(this, t);
  }
  get isInSubmenu() {
    return null !== et(this, t);
  }
  get navigationStack() {
    return et(this, i);
  }
  navigateToSubmenu(e) {
    nt(this, t, e), et(this, i).push(e);
  }
  navigateBack() {
    et(this, i).pop(), nt(this, t, et(this, i)[et(this, i).length - 1] ?? null);
  }
  reset() {
    nt(this, t, null), nt(this, i, []);
  }
}
function vt(t) {
  var i;
  return Boolean(null == (i = t.items) ? void 0 : i.length);
}
(t = new WeakMap()), (i = new WeakMap());
function bt(t) {
  return st`<button class="account__close button subdued" aria-label="${t(
    "aria_labels.close_menu"
  )}" id="close-button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M15.97 17.03a.75.75 0 1 0 1.06-1.06L13.06 12l3.97-3.97a.75.75 0 0 0-1.06-1.06L12 10.94 8.03 6.97a.75.75 0 0 0-1.06 1.06L10.94 12l-3.97 3.97a.75.75 0 1 0 1.06 1.06L12 13.06l3.97 3.97Z"/></svg></button>`;
}
function wt(t, i) {
  return st`<div class="account__header three-column"><button type="button" id="back-button" class="account__back-button button subdued" aria-label="${i(
    "aria_labels.back_to_main_menu",
    { title: t }
  )}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M14.71 15.88L10.83 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L8.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.39.39 1.02.39 1.41 0 .38-.39.39-1.03 0-1.42z"/></svg></button><h2 class="account__heading" id="dialog-heading" data-transition="enter-right">${t}</h2>${bt(
    i
  )}</div>`;
}
function yt(t, i) {
  const e = (function (t, i) {
      return t
        ? t.firstName
          ? i("signed_in_state.greeting_with_name", { first_name: t.firstName })
          : i("signed_in_state.greeting_without_name")
        : i("signed_out_state.sheet_title");
    })(t, i),
    o = !!(null == t ? void 0 : t.email);
  return st`<header class="account__header"><div class="account__header-content ${
    o ? "account__header-content--has-email" : ""
  }"><h2 class="account__heading" id="dialog-heading" data-transition="enter-left">${e}</h2>${
    o
      ? `<p class="account__email" data-transition="enter-left">${t.email}</p>`
      : ""
  }</div>${bt(i)}</header>`;
}
function kt(t, i, e) {
  return st`<button type="button" class="${i} account__item--has-children" data-menu-id="${
    t.id
  }" aria-label="${e("aria_labels.open_submenu", {
    title: t.title,
  })}"><span class="account__item-text">${
    t.title
  }</span> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="account__item-arrow" aria-hidden="true"><path fill="currentColor" d="M9.29 15.88L13.17 12 9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42z"/></svg></button>`;
}
function xt(t, i) {
  if (vt(t)) return kt(t, "button outline", i);
  const e = new Map([
      ["/orders", "tracking"],
      ["/profile", "profile-circle"],
      ["/addresses", "profile-circle"],
    ]),
    o = [...e.keys()].find((i) => t.url.includes(i)),
    n = o ? e.get(o) : null;
  return st`<a href="${t.url}" target="_top" class="button outline">${
    n
      ? ((a = n),
        "tracking" === a
          ? st`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="icon tracking" viewBox="0 0 16 16"><path fill="currentColor" d="M4.667 2.32v-.75a.75.75 0 0 0-.624.333zm-2 10.666h-.75c0 .414.336.75.75.75zm8.666-10.667.624-.416a.75.75 0 0 0-.624-.334zm2 10.667v.75a.75.75 0 0 0 .75-.75zM2.667 5.319l-.624-.416a.75.75 0 0 0-.126.416zm10.666 0h.75a.75.75 0 0 0-.126-.416zm-8 4.25a.75.75 0 0 0 0 1.5v-1.5M8 11.07a.75.75 0 0 0 0-1.5v1.5m-5.333 1.917v.75h10.666v-1.5H2.667zm2-10.667-.624-.416-2 3 .624.416.624.416 2-3zm6.666 0-.624.416 2 3 .624-.416.624-.416-2-3zm2 3h-.75v7.667h1.5V5.319zm-8.666-3v.75H8v-1.5H4.667zM8 2.32v.75h3.333v-1.5H8zm-5.333 3v.75H8v-1.5H2.667zM8 5.32v.75h5.333v-1.5H8zm0 0h.75v-3h-1.5v3zm-5.333 0h-.75v7.667h1.5V5.319zm2.666 5v.75H8v-1.5H5.333z"/></svg>`
          : "profile-circle" === a
          ? st`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" aria-hidden="true" class="icon profile-circle"><path stroke="currentColor" stroke-linejoin="round" stroke-width="1.333" d="M4.077 12.54c.887-1.144 2.257-1.873 3.923-1.873s3.036.73 3.923 1.873m-7.846 0A5.98 5.98 0 0 0 8 14c1.5 0 2.87-.55 3.923-1.46m-7.846 0a6 6 0 1 1 7.845 0M10 6.667a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/></svg>`
          : null)
      : ""
  } ${t.title}</a>`;
  var a;
}
function Et(t, i, e, o = !1) {
  if (t && 0 === t.length) return "";
  const n =
      t && t.length > 0
        ? t
        : (function (t) {
            return [
              {
                id: "orders",
                url: "/account/orders",
                title: t("signed_in_state.orders_button"),
              },
              {
                id: "profile",
                url: "/account/addresses",
                title: t("signed_in_state.profile_button"),
              },
            ];
          })(e),
    a = n.some((t) => vt(t));
  return !o && !a && n.length <= 2
    ? st`<nav class="stack-inline" aria-label="${i}">${n
        .map((t) => xt(t, e))
        .join("")}</nav>`
    : st`<nav class="account__shortcuts" aria-label="${i}">${n
        .map((t) =>
          (function (t, i) {
            return vt(t)
              ? st`<div class="account__item-wrapper">${kt(
                  t,
                  "account__item",
                  i
                )}</div>`
              : st`<div class="account__item-wrapper"><a href="${t.url}" target="_top" class="account__item" data-menu-id="${t.id}"><span class="account__item-text">${t.title}</span></a></div>`;
          })(t, e)
        )
        .join("")}</nav>`;
}
function $t(t, i, e, o) {
  const n = e[e.length - 1] ?? null;
  if (n) {
    const t = n.items || [];
    return st`${wt(
      n.title,
      o
    )}<div class="account__content" data-transition="enter-right">${Et(
      t,
      `${n.title} submenu`,
      o,
      !0
    )}</div>`;
  }
  const a = i
    ? (function (t) {
        return st`<div class="account__shortcuts account__shortcuts--loading" aria-busy="true" aria-label="${t(
          "aria_labels.loading_menu"
        )}"><div class="account__item-wrapper"><div class="account__item account__item--skeleton"><div class="account__skeleton-line" style="width:60%"></div></div><div class="account__item-divider" role="separator" aria-hidden="true"></div></div><div class="account__item-wrapper"><div class="account__item account__item--skeleton"><div class="account__skeleton-line" style="width:45%"></div></div><div class="account__item-divider" role="separator" aria-hidden="true"></div></div></div>`;
      })(o)
    : Et(t, "Quick links", o);
  return st`${yt(
    null,
    o
  )}<div class="account__content" data-transition="enter-left"><div class="account__login-form-container"></div>${a}</div>`;
}
function zt(t, i) {
  if (!t || !t.open) return;
  t.style.height = i ? `${i}px` : "";
  const e = i;
  (t.style.height = ""), t.offsetHeight;
  const o = t.scrollHeight;
  e !== o &&
    t.animate(
      [
        { height: `${e}px`, "--overflow": "hidden" },
        { height: `${o}px`, "--overflow": "hidden" },
      ],
      { duration: 240, easing: "cubic-bezier(0.34, 1.2, 0.64, 1)" }
    );
}
function Lt() {
  return window.innerWidth <= 750;
}
const Mt = {
  "signed_out_state.sheet_title": "Sign in or create account",
  "signed_out_state.section_divider": "More ways to sign in",
  "signed_out_state.alternate_divider": "OR",
  "signed_out_state.use_email_button": "Use email instead",
  "signed_out_state.email_field_label": "Email",
  "signed_out_state.shop_login_button": "Sign in with Shop",
  "signed_out_state.continue_with_google": "Continue with Google",
  "signed_out_state.continue_with_facebook": "Continue with Facebook",
  "signed_out_state.orders_button": "Orders",
  "signed_out_state.profile_button": "Profile",
  "signed_in_state.greeting_with_name": "Hi, {{first_name}}",
  "signed_in_state.greeting_without_name": "Account",
  "signed_in_state.orders_button": "Orders",
  "signed_in_state.profile_button": "Profile",
  "location_picker.sheet_title": "Locations",
  "location_picker.search_field_placeholder": "Search",
  "aria_labels.close_menu": "Close menu",
  "aria_labels.back_to_main_menu": "Back to main menu from {{title}}",
  "aria_labels.open_submenu": "{{title}}, opens submenu",
  "aria_labels.loading_menu": "Loading menu",
  "aria_labels.account": "Account",
  "aria_labels.sign_in_with_email": "Sign in with email",
  "aria_labels.sign_in": "Sign in",
};
class Translator {
  constructor(t = []) {
    ot(this, e),
      (this.t = (t, i) => {
        const o = `account_menu.${t}`;
        let n = et(this, e).get(o) ?? Mt[t] ?? t;
        return i && (n = n.replace(/\{\{(\w+)\}\}/g, (t, e) => i[e] ?? "")), n;
      }),
      nt(this, e, new Map());
    for (const { key: i, value: o } of t) et(this, e).set(i, o);
  }
}
e = new WeakMap();
let St;
function Ct() {
  return (
    St ??
    (St = rt(
      ct(
        "@layer base{.stack-inline{display:flex;gap:var(--spacing-sm)}.stack-inline>*{flex-grow:1}.icon{width:16px;height:16px}.button{-webkit-appearance:none;-moz-appearance:none;appearance:none;border:none;background-color:transparent;text-decoration:none;padding:var(--spacing-md) 16px;min-height:44px;display:flex;justify-content:center;align-items:center;gap:6px;cursor:pointer;font-family:var(--shopify-account-font-body);font-weight:var(--shopify-account-font-body-weight);text-transform:var(--shopify-account-font-body-transform);font-size:var(--font-size-xs);color:var(--shopify-account-color-text);line-height:1.6;filter:var(--shadow-control);border-radius:var(--shopify-account-radius-button);transition:background-color var(--timing-default) var(--easing-default);transition-property:background-color,box-shadow}.button:disabled{opacity:var(--opacity-disabled);cursor:not-allowed}.button:focus-visible{outline:none;box-shadow:var(--shadow-focus-ring)}.button.primary{background-color:var(--shopify-account-color-accent);color:var(--shopify-account-color-accent-text)}.button.primary:hover{background-color:var(--shopify-account-color-accent-hover)}.button.primary:focus-visible{box-shadow:var(--shadow-focus-ring-accent)}.button.subdued{background-color:var(--shopify-account-color-background-subdued);color:var(--shopify-account-color-text);filter:none}.button.subdued:hover{background-color:rgb(from var(--shopify-account-color-background-subdued) r g b / var(--opacity-hover-subdued))}.button.outline{border:1px solid var(--shopify-account-color-border)}.button.outline:hover{background-color:var(--shopify-account-color-background-subdued)}}"
      )
    ))
  );
}
let At;
function Wt(t) {
  return "function" == typeof t.checkVisibility
    ? t.checkVisibility({ opacityProperty: !0, visibilityProperty: !0 })
    : ((t) => {
        const i = window.getComputedStyle(t);
        return (
          "none" !== i.display && "hidden" !== i.visibility && "0" !== i.opacity
        );
      })(t);
}
class VisibilityMonitor {
  constructor(t, i) {
    ot(this, o),
      ot(this, n),
      ot(this, a),
      nt(this, n, t),
      nt(this, a, i),
      nt(
        this,
        o,
        new ResizeObserver(() => {
          Wt(et(this, n)) || et(this, a).call(this);
        })
      );
  }
  start() {
    et(this, o).observe(document.documentElement);
  }
  stop() {
    et(this, o).unobserve(document.documentElement);
  }
  destroy() {
    et(this, o).disconnect();
  }
}
(o = new WeakMap()), (n = new WeakMap()), (a = new WeakMap());
let Tt;
function Ht(t, i = {}) {
  const e = t.signInUrl || "/customer_authentication/login",
    o = { return_to: window.location.pathname, ...i };
  return (
    t.language &&
      (o.locale = ((t) => {
        const [i, e] = t.split("_");
        return e ? `${i.toLowerCase()}-${e.toUpperCase()}` : t.toLowerCase();
      })(t.language)),
    t.country && (o.region_country = t.country.toUpperCase()),
    `${e}?${new URLSearchParams(o).toString()}`
  );
}
const qt = {
  google: {
    paths:
      '<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>',
  },
  facebook: {
    paths:
      '<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>',
  },
};
function Rt(t, i, e, o) {
  const n = i(
      "google" === t
        ? "signed_out_state.continue_with_google"
        : "signed_out_state.continue_with_facebook"
    ),
    a = qt[t],
    s = e
      ? "account__social-login-button account__social-login-button--full button subdued"
      : "account__social-login-button button outline",
    r = o({ acr_values: `provider:${t}` });
  return st`<a href="${r}" class="${s}" aria-label="${n}" data-provider="${t}" target="_top"><svg class="account__social-login-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${
    a.paths
  }</svg> <span class="account__spinner" aria-hidden="true"></span> ${
    e ? `<span>${n}</span>` : ""
  }</a>`;
}
function Pt({ socialProviders: t, t: i, state: e, signInUrlConfig: o }) {
  const n = (t) => Ht(o, t),
    a =
      null != o.signInUrl &&
      !o.signInUrl.startsWith("/customer_authentication/login"),
    s = lt(t),
    r = !a && s && !e.failed,
    {
      isRecognized: c,
      isLoaded: l,
      isDismissed: u,
      showAllLogins: d,
      isUserMatched: h,
      matchedEmailType: p,
      currentEmail: m,
    } = e,
    g = h && "different" === p,
    _ = !g && r && c && !u && l && !d,
    f = !g && !_,
    v = t && (null == t ? void 0 : t.length) > 0;
  return st`<div class="account__login-form">${
    r ? "<slot name='shop-login'></slot>" : ""
  } ${
    !r && s
      ? (function (t, i) {
          const e = i({ acr_values: "provider:shop" }),
            o = t("signed_out_state.shop_login_button"),
            [n, a] = o.split("Shop"),
            s = st`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="16" fill="none" viewBox="0 0 38 16" aria-label="Shop"><path fill="#fff" d="M4.526 7.037c-1.527-.34-2.208-.472-2.208-1.075q0-.85 1.382-.85c.81 0 1.401.363 1.837 1.073.033.055.1.074.156.045l1.719-.89a.126.126 0 0 0 .05-.173c-.714-1.266-2.032-1.96-3.766-1.96C1.416 3.208 0 4.359 0 6.188c0 1.944 1.724 2.435 3.254 2.774 1.529.34 2.211.472 2.211 1.075s-.497.887-1.49.887c-.917 0-1.597-.43-2.008-1.264a.12.12 0 0 0-.162-.055l-1.715.87a.127.127 0 0 0-.053.169c.68 1.401 2.076 2.19 3.94 2.19 2.374 0 3.809-1.132 3.809-3.019 0-1.886-1.733-2.434-3.26-2.773zM13.734 3.208c-.974 0-1.835.354-2.454.984a.06.06 0 0 1-.103-.044V.124A.12.12 0 0 0 11.056 0h-2.15a.12.12 0 0 0-.121.124v12.487c0 .07.053.124.12.124h2.15a.12.12 0 0 0 .122-.124V7.134c0-1.058.792-1.87 1.858-1.87s1.84.795 1.84 1.87v5.477c0 .07.053.124.121.124h2.15a.12.12 0 0 0 .121-.124V7.134c0-2.302-1.471-3.926-3.533-3.926M21.629 2.85c-1.168 0-2.261.366-3.046.895a.127.127 0 0 0-.04.166l.948 1.659a.12.12 0 0 0 .167.044 3.7 3.7 0 0 1 1.975-.556c1.877 0 3.256 1.357 3.256 3.15 0 1.528-1.104 2.66-2.504 2.66-1.14 0-1.932-.68-1.932-1.642 0-.55.228-1 .822-1.319a.124.124 0 0 0 .048-.173l-.895-1.55a.12.12 0 0 0-.145-.054c-1.199.456-2.04 1.552-2.04 3.023 0 2.225 1.73 3.886 4.14 3.886 2.816 0 4.84-2 4.84-4.868 0-3.075-2.355-5.322-5.594-5.322M33.513 3.188c-1.087 0-2.06.414-2.769 1.139-.039.04-.102.01-.102-.045V3.41a.12.12 0 0 0-.122-.125h-2.094a.12.12 0 0 0-.121.125v12.468c0 .07.053.124.121.124h2.15a.12.12 0 0 0 .121-.124v-4.089c0-.055.064-.082.103-.046a3.87 3.87 0 0 0 2.713 1.068c2.522 0 4.489-2.092 4.489-4.811s-1.97-4.812-4.489-4.812m-.407 7.512c-1.435 0-2.522-1.17-2.522-2.717s1.085-2.717 2.522-2.717 2.52 1.151 2.52 2.717-1.069 2.717-2.522 2.717z"/></svg>`;
          return st`<a href="${e}" class="account__social-login-button button shop-login" aria-label="${o}" target="_top">${n}${s}${a}</a>`;
        })(i, n)
      : ""
  } ${
    _
      ? (function (t) {
          return st`<button class="account__show-logins-button button subdued">${t(
            "signed_out_state.section_divider"
          )}</button>`;
        })(i)
      : ""
  } ${
    g
      ? (function (t, i, e) {
          const o = e({ login_hint: t, login_hint_mode: "submit" });
          return st`<a href="${o}" class="account__use-email-button button subdued" target="_top">${i(
            "signed_out_state.use_email_button"
          )}</a>`;
        })(m, i, n)
      : ""
  } ${
    f
      ? (function (t, i, e) {
          const o = ut(t, "Google"),
            n = ut(t, "Facebook");
          return o || n
            ? (o ? 1 : 0) + (n ? 1 : 0) == 1
              ? Rt(o ? "google" : "facebook", i, !0, e)
              : st`<div class="stack-inline">${
                  o ? Rt("google", i, !1, e) : ""
                } ${n ? Rt("facebook", i, !1, e) : ""}</div>`
            : "";
        })(t, i, n)
      : ""
  } ${
    f && v
      ? (function (t) {
          const i = t("signed_out_state.alternate_divider");
          return st`<div class="account__divider" role="separator" aria-label="${i}"><span class="account__divider-line" aria-hidden="true"></span> <span class="account__divider-text">${i}</span> <span class="account__divider-line" aria-hidden="true"></span></div>`;
        })(i)
      : ""
  } ${(function (t, i) {
    const e = t("signed_out_state.email_field_label"),
      o = (null == i ? void 0 : i.hidden)
        ? "account__email-form account__email-form--hidden"
        : "account__email-form";
    return st`<form class="${o}" action="/account/login" method="get" aria-label="${t(
      "aria_labels.sign_in_with_email"
    )}"><div class="account__email-input-wrapper"><input type="email" id="account-email" name="email" class="account__email-input" placeholder="${e}" required autocomplete="email"> <label for="account-email" class="account__email-label">${e}</label> <button type="submit" class="account__email-submit button primary" aria-label="${t(
      "aria_labels.sign_in"
    )}" disabled="disabled"><svg class="account__email-submit-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.5 9h11m0 0-3.826 4.75M14.5 9l-3.826-4.75"/></svg> <span class="account__spinner" aria-hidden="true"></span></button></div></form>`;
  })(i, { hidden: !f })}</div>`;
}
const It = {
  "--x-card-background-color": "--shopify-account-color-background",
  "--x-card-border-color": "--shopify-account-color-border",
  "--x-card-text-color": "--shopify-account-color-text",
  "--x-card-text-color-subdued": "--shopify-account-color-text-subdued",
  "--x-main-background-color": "--shopify-account-color-background",
  "--x-textfield-border-color": "--shopify-account-color-border",
  "--x-border-radius-large": "--shopify-account-radius-base",
  "--x-primary-button-border-radius": "--shopify-account-radius-button",
  "--font-paragraph--size": "15px",
  "--font-paragraph--line-height": "1.333",
};
function Ut(t, i = {}) {
  const e = document.createElement("shop-login"),
    o =
      ((n = i.b2bEnabled ?? !1),
      {
        slot: "shop-login",
        class: "shop-login",
        "email-input-selector": "#account-email",
        "flow-version": "account_menu",
        "presentation-mode": ht() || n ? "button" : "card",
        "redirect-uri": window.location.origin,
        scope:
          "openid email:verified pay:session_token profile shop:account_uuid",
        "storefront-domain":
          (null == (a = document.querySelector("shopify-store[store-domain]"))
            ? void 0
            : a.getAttribute("store-domain")) ?? window.location.origin,
      });
  var n, a;
  for (const [r, c] of Object.entries(o)) e.setAttribute(r, c);
  const s = getComputedStyle(t);
  for (const [r, c] of Object.entries(It))
    e.style.setProperty(r, c.startsWith("--") ? s.getPropertyValue(c) : c);
  return e;
}
function Bt(t) {
  var i;
  return null == (i = t.shadowRoot)
    ? void 0
    : i.querySelector('slot[name="shop-login"]');
}
function jt(t, i) {
  var e;
  return i
    ? null
    : (null == (e = Bt(t))
        ? void 0
        : e.assignedElements().find((t) => "SHOP-LOGIN" === t.tagName)) ?? null;
}
function Dt(t, i) {
  if (!lt(t)) return;
  const e = `${
    (null == (o = window.Shopify) ? void 0 : o.shopJsCdnBaseUrl) ||
    "https://cdn.shopify.com/shopifycloud/shop-js"
  }/modules/v2/loader.shop-login.esm.js`;
  var o;
  dt(() => {
    import(e).catch(() => {
      null == i || i();
    });
  });
}
const Vt = /\S+@\S+\.\S{2,}/;
const Ot = 2e3,
  Ft = "account__social-login-button--disabled",
  Nt = "account__social-login-button--loading";
function Gt(t) {
  t.addEventListener("click", (t) => {
    const i = t.target.closest(".account__social-login-button");
    i &&
      (function (t) {
        const i = (function (t) {
          const i = t.closest(".account__social-login-row");
          return i
            ? Array.from(i.querySelectorAll(".account__social-login-button"))
            : [t];
        })(t);
        (e = i), e.forEach((t) => t.classList.add(Ft));
        var e;
        const o = (function (t) {
            return setTimeout(() => {
              t.classList.add(Nt);
            }, Ot);
          })(t),
          n = (function (t, i, e) {
            return setTimeout(() => {
              Xt(t, i, [e]);
            }, 4e3);
          })(t, i, o);
        !(function (t, i, e) {
          const o = () => {
            "hidden" === document.visibilityState &&
              (Xt(t, i, e),
              document.removeEventListener("visibilitychange", o));
          };
          document.addEventListener("visibilitychange", o),
            window.addEventListener("pagehide", () => Xt(t, i, e), {
              once: !0,
            });
        })(t, i, [o, n]);
      })(i);
  });
}
function Xt(t, i, e) {
  e.forEach((t) => clearTimeout(t)),
    i.forEach((t) => t.classList.remove(Ft)),
    t.classList.remove(Nt);
}
const Zt = {
  isRecognized: !1,
  isLoaded: !1,
  isDismissed: !1,
  showAllLogins: !1,
  isUserMatched: !1,
  matchedEmailType: "",
  currentEmail: "",
  failed: !1,
};
(s = new WeakMap()),
  (r = new WeakMap()),
  (c = new WeakMap()),
  (l = new WeakMap()),
  (u = new WeakMap()),
  (d = new WeakMap()),
  (h = new WeakSet()),
  (p = function () {
    return {
      signInUrl: this.signInUrl,
      language: this.language,
      country: this.country,
    };
  }),
  (m = function () {
    if (!lt(this.socialProviders)) return;
    Dt(this.socialProviders, () => {
      et(this, s).isLoaded ||
        ((et(this, s).failed = !0), at(this, h, z).call(this));
    }),
      nt(this, c, performance.now());
    const t = jt(this, et(this, s).failed);
    t ? at(this, h, f).call(this, t) : at(this, h, g).call(this);
  }),
  (g = function () {
    if (!Bt(this)) return;
    const t = Ut(this, { b2bEnabled: this.b2bEnabled });
    this.appendChild(t), at(this, h, f).call(this, t);
  }),
  (_ = function () {
    return jt(this, et(this, s).failed);
  }),
  (f = function (t) {
    t.addEventListener("loaded", (t) => {
      const i = t.detail;
      (et(this, s).isLoaded = !0),
        (null == i ? void 0 : i.userFound) && (et(this, s).isRecognized = !0),
        at(this, h, z).call(this),
        this.dispatchEvent(
          new CustomEvent("login-form:shop-login-loaded", {
            detail: {
              duration: performance.now() - et(this, c),
              alreadyLoaded: !1,
            },
            bubbles: !0,
          })
        );
    }),
      t.addEventListener("lookup_start", () => {
        nt(this, u, !0);
        const t = ++((i = this),
        (e = l),
        {
          set _(t) {
            nt(i, e, t, o);
          },
          get _() {
            return et(i, e, n);
          },
        })._;
        var i, e, o, n;
        at(this, h, x).call(this, !0),
          setTimeout(() => {
            et(this, l) === t && at(this, h, x).call(this, !1);
          }, 2e3),
          this.dispatchEvent(
            new CustomEvent("login-form:lookup-start", { bubbles: !0 })
          );
      }),
      t.addEventListener("lookup_end", () => {
        nt(this, u, !1),
          at(this, h, x).call(this, !1),
          et(this, s).isRecognized || at(this, h, E).call(this, !1),
          this.focus(),
          this.dispatchEvent(
            new CustomEvent("login-form:lookup-end", { bubbles: !0 })
          );
      }),
      t.addEventListener("shop_user_matched", (t) => {
        const i = t.detail;
        (et(this, s).isUserMatched = !0),
          (et(this, s).matchedEmailType =
            "button" === (null == i ? void 0 : i.presentation)
              ? "same"
              : "different"),
          "different" === et(this, s).matchedEmailType &&
            at(this, h, z).call(this),
          this.dispatchEvent(
            new CustomEvent("login-form:shop-user-matched", {
              detail: { matchedEmailType: et(this, s).matchedEmailType },
              bubbles: !0,
            })
          );
      }),
      t.addEventListener("click", () => {
        this.dispatchEvent(
          new CustomEvent("login-form:provider-click", {
            detail: { provider: "shop" },
            bubbles: !0,
          })
        );
      }),
      t.addEventListener("completed", () => {
        window !== window.top && window.top
          ? window.top.location.reload()
          : window.location.reload();
      });
  }),
  (v = new WeakMap()),
  (b = new WeakMap()),
  (w = function (t) {
    if (ht()) return;
    const i = Ht(et(this, h, p), { login_hint: t, login_hint_mode: "submit" });
    this.dispatchEvent(
      new CustomEvent("login-form:redirect", {
        detail: { url: i },
        bubbles: !0,
      })
    ),
      window.open(i, "_top");
  }),
  (y = function (t) {
    return (
      et(this, s).isUserMatched &&
      "different" === et(this, s).matchedEmailType &&
      et(this, s).currentEmail === t
    );
  }),
  (k = new WeakMap()),
  (x = function (t) {
    var i;
    const e =
      null == (i = this.shadowRoot)
        ? void 0
        : i.querySelector(".account__email-submit");
    e && e.classList.toggle("account__email-submit--loading", t);
  }),
  (E = function (t) {
    var i;
    const e =
      null == (i = this.shadowRoot)
        ? void 0
        : i.querySelector(".account__email-submit");
    e && (e.disabled = t);
  }),
  ($ = function () {
    if (!et(this, r)) {
      const t = new Translator(this.translations);
      nt(this, r, t.t.bind(t));
    }
    return et(this, r);
  }),
  (z = function () {
    this.render(
      Pt({
        t: at(this, h, $).call(this),
        state: et(this, s),
        socialProviders: this.socialProviders,
        signInUrlConfig: et(this, h, p),
      })
    ),
      document.dispatchEvent(
        new CustomEvent("shopify-render", { composed: !0, bubbles: !0 })
      );
  }),
  (L = new WeakMap()),
  pt(
    "login-form",
    class LoginForm extends mt {
      constructor() {
        super({ shadow: !0 }),
          ot(this, h),
          ot(this, s),
          ot(this, r),
          ot(this, c),
          ot(this, l),
          ot(this, u),
          ot(this, d),
          ot(this, v),
          ot(this, b),
          ot(this, k),
          ot(this, L),
          nt(this, s, { ...Zt }),
          nt(this, r, null),
          nt(this, c, 0),
          nt(this, l, 0),
          nt(this, u, !1),
          nt(this, d, !1),
          (this.socialProviders = null),
          (this.translations = []),
          (this.b2bEnabled = !1),
          nt(this, v, (t) => {
            var i;
            if (!(t.target instanceof HTMLFormElement)) return;
            t.preventDefault();
            const e =
                (null == (i = t.target.querySelector("#account-email"))
                  ? void 0
                  : i.value) ?? "",
              o = at(this, h, _).call(this);
            if (o) {
              if (et(this, u)) {
                const t = () => {
                  at(this, h, y).call(this, e) || at(this, h, w).call(this, e);
                };
                return (
                  o.addEventListener("lookup_end", t, { once: !0 }),
                  void setTimeout(t, 1e3)
                );
              }
              at(this, h, y).call(this, e) || at(this, h, w).call(this, e);
            } else at(this, h, w).call(this, e);
          }),
          nt(this, b, (t) => {
            if (!(t.target instanceof HTMLInputElement)) return;
            const i = at(this, h, _).call(this),
              e = t.target.value,
              o = e !== et(this, s).currentEmail;
            var n;
            (et(this, s).currentEmail = e),
              at(this, h, E).call(this, ((n = e), !Vt.test(n))),
              i && o && i.start({ email: e });
          }),
          nt(this, k, (t) => {
            const i = t.target.closest(".account__social-login-button");
            if (!i) return;
            const e = i.dataset.provider ?? "unknown";
            this.dispatchEvent(
              new CustomEvent("login-form:provider-click", {
                detail: { provider: e },
                bubbles: !0,
              })
            );
          }),
          nt(this, L, () => {
            (et(this, s).showAllLogins = !0),
              (et(this, s).isDismissed = !0),
              (function (t, i) {
                const e = jt(t, i);
                e &&
                  ("function" != typeof e.dismiss
                    ? customElements.whenDefined("shop-login").then(() => {
                        const e = jt(t, i);
                        e && "function" == typeof e.dismiss && e.dismiss();
                      })
                    : e.dismiss());
              })(this, et(this, s).failed),
              at(this, h, z).call(this),
              this.focus();
          }),
          (this.events = {
            "click .account__show-logins-button": et(this, L),
            "submit .account__email-form": et(this, v),
            "input #account-email": et(this, b),
            "click .account__social-login-button": et(this, k),
          });
      }
      connectedCallback() {
        (this.disconnected = !1),
          this.adoptSheets(
            gt(),
            _t(),
            Ct(),
            Tt ??
              (Tt = rt(
                ct(
                  '.account__login-form{display:flex;flex-direction:column;gap:var(--spacing-md)}.account__divider{display:flex;align-items:center;gap:var(--spacing-md)}.account__divider-line{flex:1;height:1px;background-color:var(--shopify-account-color-border)}.account__divider-text{font-size:.75rem;color:var(--shopify-account-color-text-subdued);font-weight:500;text-transform:uppercase}.account__email-form{display:flex;flex-direction:column;gap:var(--spacing-sm)}.account__email-input-wrapper{--input-height: 52px;--submit-button-size: 32px;--submit-button-gutter: calc( (var(--input-height) - var(--submit-button-size)) / 2 );position:relative;display:flex;align-items:center}.account__email-input{width:100%;height:var(--input-height);padding-block:var(--spacing-lg) var(--spacing-xs);padding-inline:var(--padding-base) 56px;border:1px solid var(--shopify-account-color-border);border-radius:var(--shopify-account-radius-input);font-size:var(--font-size-sm);font-family:inherit;color:var(--shopify-account-color-control-text);background-color:var(--shopify-account-color-control-background);filter:var(--shadow-control);transition:border-color var(--timing-default) var(--easing-default)}.account__email-input:focus+.account__email-label,.account__email-input:not(:placeholder-shown)+.account__email-label,.account__email-input:-webkit-autofill+.account__email-label{--translate: -8px;--scale: .75}.account__email-input:focus-visible{outline:none;border-color:var(--shopify-account-color-text)}.account__email-input::placeholder{color:transparent}.account__email-label{position:absolute;inset-inline-start:var(--padding-base);inset-block-start:50%;transform-origin:left top;transform:translateY(calc(-50% + var(--translate, 0px))) scale(var(--scale, 1));font-size:var(--font-size-sm);color:rgb(from var(--shopify-account-color-control-text) r g b / .6);transition:transform var(--timing-short) var(--easing-default)}:dir(rtl) .account__email-label{transform-origin:right top}.account__email-submit{--arrow-animation: none;position:absolute;inset-block-start:var(--submit-button-gutter);inset-inline-end:var(--submit-button-gutter);width:var(--submit-button-size);height:var(--submit-button-size);border-radius:var(--shopify-account-radius-button-small);padding:0;min-height:auto}.account__email-submit:before{--offset: calc( (var(--minimum-touch-target) - var(--submit-button-size)) / 2 );content:"";position:absolute;z-index:0;width:var(--minimum-touch-target);height:var(--minimum-touch-target);inset-inline-start:calc(var(--offset) * -1);inset-block-start:calc(var(--offset) * -1)}.account__email-submit:hover:not(:disabled) .account__email-submit-icon{translate:1px 0}:dir(rtl) .account__email-submit:hover:not(:disabled) .account__email-submit-icon{translate:-1px 0}.account__email-submit:disabled{background-color:transparent;color:var(--shopify-account-color-control-text)}.account__email-submit:not(:disabled):not(:hover){--arrow-animation: arrow-nudge}.account__email-submit-icon{--arrow-nudge-multiplier: 1;width:18px;height:18px;transition:translate var(--timing-default) var(--easing-default);animation:var(--arrow-animation, none) 5s ease-in-out infinite}:dir(rtl) .account__email-submit-icon{--arrow-nudge-multiplier: -1;transform:scaleX(-1)}@keyframes arrow-nudge{0%{translate:0 0}80%{translate:0 0}85%{translate:calc(2px * var(--arrow-nudge-multiplier)) 0}90%{translate:0 0}95%{translate:calc(2px * var(--arrow-nudge-multiplier)) 0}}.account__email-form--hidden,.account__email-submit--loading .account__email-submit-icon{display:none}.account__email-submit--loading .account__spinner{display:block}.account__social-login-button{flex:1;border:1px solid var(--shopify-account-color-border)}.account__social-login-button:hover{background-color:var(--shopify-account-color-background-subdued)}.account__social-login-button.shop-login{background-color:var(--shop-brand-color);color:#fff}.account__social-login-button.shop-login:hover{background-color:rgb(from var(--shop-brand-color) r g b / var(--opacity-hover-subdued))}.account__social-login-button--full{width:100%;font-weight:500}.account__social-login-icon{width:20px;height:20px}.account__social-login-button--disabled{pointer-events:none;opacity:.6}.account__social-login-button--loading .account__social-login-icon,.account__social-login-button--loading span:not(.account__spinner){display:none}.account__social-login-button--loading .account__spinner{display:block}.account__spinner{display:none;width:18px;height:18px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){.account__email-submit-icon{animation:none}.account__email-input,.account__email-label,.account__email-submit-icon{transition-duration:.01ms!important}.account__spinner{animation-duration:1.5s}}'
                )
              ))
          ),
          super.connectedCallback(),
          at(this, h, z).call(this),
          et(this, d) ||
            (nt(this, d, !0),
            at(this, h, m).call(this),
            this.shadowRoot && Gt(this.shadowRoot));
      }
      disconnectedCallback() {
        super.disconnectedCallback();
      }
      reset() {
        nt(this, s, {
          ...Zt,
          isLoaded: et(this, s).isLoaded,
          isRecognized: et(this, s).isRecognized,
          failed: et(this, s).failed,
        }),
          nt(this, r, null),
          at(this, h, z).call(this);
      }
      focus() {
        var t, i;
        null ==
          (i =
            null == (t = this.shadowRoot)
              ? void 0
              : t.getElementById("account-email")) || i.focus();
      }
      get currentEmail() {
        return et(this, s).currentEmail;
      }
    }
  );
class AccountDialogController {
  constructor(t) {
    var i;
    ot(this, B),
      ot(this, M),
      ot(this, S),
      ot(this, C, new AccountNavigation()),
      ot(this, A),
      ot(this, W),
      ot(this, T, new Map()),
      ot(this, H),
      ot(this, q),
      ot(this, R),
      ot(this, P),
      ot(this, I),
      ot(this, U),
      ot(this, Y, (t) => {
        var i;
        const e = null == (i = et(this, S)) ? void 0 : i.scrollHeight;
        et(this, C).navigateToSubmenu(t),
          et(this, M).trackAction("submenu_navigated", {
            logAttributes: { menuItemTitle: t.title, menuItemId: t.id },
          }),
          at(this, B, F).call(this),
          Lt() || zt(et(this, S), e),
          at(this, B, G).call(this),
          at(this, B, Q).call(this),
          at(this, B, N).call(this),
          at(this, B, D).call(this, "back-button");
      }),
      ot(this, K, () => {
        var t;
        const i = null == (t = et(this, S)) ? void 0 : t.scrollHeight;
        et(this, C).navigateBack(),
          et(this, M).trackAction("menu_back_navigated"),
          at(this, B, F).call(this),
          Lt() || zt(et(this, S), i),
          at(this, B, G).call(this),
          at(this, B, Q).call(this),
          at(this, B, N).call(this),
          at(this, B, D).call(this);
      }),
      nt(this, M, t),
      nt(this, S, t.shadowRoot.querySelector("dialog") ?? void 0),
      nt(this, A, new Translator(t.getTranslations())),
      t.adoptSheets(
        gt(),
        Ct(),
        At ??
          (At = rt(
            ct(
              '.account__content{flex:1;overflow-y:var(--overflow, auto);overflow-x:hidden;display:flex;flex-direction:column;gap:var(--spacing-lg);min-height:0;padding:0 var(--spacing-lg) var(--spacing-lg);margin-top:calc(var(--spacing-lg) * -2);padding-top:calc(var(--spacing-lg) * 2)}.account__close{width:var(--size-close-background);height:var(--size-close-background);border-radius:var(--shopify-account-radius-button-small);padding:0;flex-shrink:0;min-height:auto}.account__close svg{width:var(--size-icon-md);height:var(--size-icon-md);pointer-events:none}.account__header{display:grid;grid-template-columns:1fr auto;gap:var(--spacing-md);align-items:start;flex-shrink:0;padding:var(--spacing-lg);background:linear-gradient(to bottom,var(--shopify-account-color-background) 0%,var(--shopify-account-color-background) 75%,transparent 100%);position:sticky;top:0;z-index:1}.account__header.three-column{grid-template-columns:auto 1fr auto;gap:var(--spacing-sm);align-items:center;justify-items:center}.account__header-content{display:flex;flex-direction:column;gap:var(--spacing-header-gap);min-width:0;padding:0 var(--spacing-xs)}.account__header-content.account__header-content--has-email{gap:var(--spacing-xs)}.account__heading{--transition-amount: 10%;display:flex;align-items:center;min-height:var(--size-close-background);font-family:var(--shopify-account-font-heading);font-size:var(--font-size-md);font-weight:var(--shopify-account-font-heading-weight);text-transform:var(--shopify-account-font-heading-transform);margin:0;color:var(--shopify-account-color-text)}.account__email{font-size:var(--font-size-sm);font-family:var(--shopify-account-font-body);text-transform:var(--shopify-account-font-body-transform);color:var(--shopify-account-color-text-subdued);margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.account__shortcuts{background-color:var(--shopify-account-color-card-background);border:1px solid var(--shopify-account-color-border);border-radius:var(--shopify-account-radius-base);display:flex;flex-direction:column;filter:var(--shadow-control)}.account__item-wrapper{--edge-padding: 16px;position:relative;display:flex;flex-direction:column;overflow:hidden}.account__item-wrapper:first-child{border-top-left-radius:var(--shopify-account-radius-base);border-top-right-radius:var(--shopify-account-radius-base);--divider-display: none}.account__item-wrapper:last-child{border-bottom-left-radius:var(--shopify-account-radius-base);border-bottom-right-radius:var(--shopify-account-radius-base)}.account__item-wrapper:hover:before,.account__item-wrapper:has(.account__item:focus-visible):before{inset-inline-start:0;width:100%}.account__item-wrapper:hover+.account__item-wrapper:before,.account__item-wrapper:has(.account__item:focus-visible)+.account__item-wrapper:before{inset-inline-start:0;width:100%}.account__item-wrapper:before{content:"";position:absolute;inset-inline-start:var(--edge-padding);inset-block-end:0;top:0;width:calc(100% - var(--edge-padding) * 2);height:1px;background-color:var(--shopify-account-color-border);display:var(--divider-display, block)}.account__item{position:relative;display:flex;align-items:center;gap:var(--spacing-md);padding:var(--spacing-md) var(--edge-padding);text-decoration:none;color:var(--shopify-account-color-card-text);transition:background-color .2s;font-size:var(--font-size-sm);font-family:var(--shopify-account-font-body);text-transform:var(--shopify-account-font-body-transform);line-height:1.33;border:none;background:none;width:100%;cursor:pointer;text-align:start}.account__item:hover{background-color:var(--shopify-account-color-background-subdued)}.account__item:focus-visible{--indent: 2px;outline:none;background-color:var(--shopify-account-color-background-subdued)}.account__item svg{width:var(--size-icon-sm);height:var(--size-icon-sm);color:var(--shopify-account-color-card-text);flex-shrink:0}.account__item--has-children{justify-content:space-between}.account__item-arrow{width:var(--size-icon-sm);height:var(--size-icon-sm);color:rgb(from var(--shopify-account-color-card-text) r g b / .6);flex-shrink:0;margin-inline-start:auto}:dir(rtl) .account__item-arrow{transform:scaleX(-1)}.account__item-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;transform:translate(var(--indent, 0));transition:transform .24s ease-in-out}:dir(rtl) .account__item-text{transform:translate(calc(var(--indent, 0) * -1))}.account__back-button{padding:0;min-height:auto;border-radius:var(--shopify-account-radius-button-small);width:var(--size-close-background);height:var(--size-close-background);flex-shrink:0}.account__back-button svg{width:var(--size-icon-md);height:var(--size-icon-md);flex-shrink:0;pointer-events:none}:dir(rtl) .account__back-button svg{transform:scaleX(-1)}@layer transitions{.dialog[data-transition=none]{--transition-duration: 0s}.enter-right{--transition-amount: 40%;animation:account-content-enter-right var(--transition-duration, .24s) cubic-bezier(.34,1.2,.64,1)}.enter-left{--transition-amount: 40%;animation:account-content-enter-left var(--transition-duration, .24s) cubic-bezier(.34,1.2,.64,1)}:dir(rtl) .enter-right{--transition-amount: 40%;animation:account-content-enter-left var(--transition-duration, .24s) cubic-bezier(.34,1.2,.64,1)}:dir(rtl) .enter-left{--transition-amount: 40%;animation:account-content-enter-right var(--transition-duration, .24s) cubic-bezier(.34,1.2,.64,1)}}@keyframes account-content-enter-right{0%{opacity:0;transform:translate(var(--transition-amount))}to{opacity:1;transform:translate(0)}}@keyframes account-content-enter-left{0%{opacity:0;transform:translate(calc(var(--transition-amount) * -1))}to{opacity:1;transform:translate(0)}}@keyframes skeleton-pulse{0%,to{opacity:1}50%{opacity:.4}}.account__item--skeleton{cursor:default;pointer-events:none;padding:var(--spacing-md)}.account__skeleton-line{height:16px;background-color:var(--color-bg-subdued);border-radius:var(--shopify-account-radius-base);animation:skeleton-pulse 1.5s var(--easing-default) infinite}@media (prefers-reduced-motion: reduce){.enter-right,.enter-left,.account__skeleton-line{animation:none}.account__item,.account__item-text,.button{transition-duration:.01ms!important}}'
            )
          ))
      ),
      (i = et(this, S)) && i.setAttribute("data-transition", "none"),
      at(this, B, O).call(this),
      (function (t) {
        t &&
          setTimeout(() => {
            t.removeAttribute("data-transition");
          }, 200);
      })(et(this, S));
  }
  get isOpen() {
    var t;
    return !!(null == (t = et(this, S)) ? void 0 : t.open);
  }
  show() {
    var t, i, e;
    null == (t = et(this, S)) || t.showModal(),
      (function () {
        const t = document.documentElement,
          i = t.scrollHeight > t.clientHeight;
        (t.style.overflow = "hidden"),
          (t.style.touchAction = "none"),
          i && (t.style.scrollbarGutter = "stable");
      })(),
      Lt() &&
        (e = et(this, S)) &&
        e.open &&
        (e.style.setProperty("--dialog-min-height", ""),
        e.offsetHeight,
        e.style.setProperty("--dialog-min-height", e.scrollHeight + "px")),
      null == (i = et(this, W)) || i.focus(),
      at(this, B, j).call(this);
  }
  close() {
    var t, i;
    (null == (t = et(this, S)) ? void 0 : t.open) &&
      (null == (i = et(this, U)) || i.stop(),
      et(this, S).classList.add("closing"),
      setTimeout(() => {
        var t, i, e;
        null == (t = et(this, S)) || t.classList.remove("closing"),
          null == (i = et(this, S)) || i.close(),
          et(this, C).reset(),
          at(this, B, O).call(this),
          null == (e = et(this, W)) || e.reset(),
          (function () {
            const t = document.documentElement;
            (t.style.overflow = ""),
              (t.style.touchAction = ""),
              (t.style.scrollbarGutter = "");
          })();
      }, 180));
  }
  destroy() {
    var t;
    null == (t = et(this, U)) || t.destroy(),
      nt(this, U, void 0),
      at(this, B, X).call(this),
      at(this, B, Z).call(this);
  }
}
(M = new WeakMap()),
  (S = new WeakMap()),
  (C = new WeakMap()),
  (A = new WeakMap()),
  (W = new WeakMap()),
  (T = new WeakMap()),
  (H = new WeakMap()),
  (q = new WeakMap()),
  (R = new WeakMap()),
  (P = new WeakMap()),
  (I = new WeakMap()),
  (U = new WeakMap()),
  (B = new WeakSet()),
  (j = function () {
    et(this, U) ||
      nt(
        this,
        U,
        new VisibilityMonitor(et(this, M).host, () => {
          this.isOpen && et(this, M).requestClose();
        })
      ),
      et(this, U).start();
  }),
  (D = function (t = "close-button") {
    setTimeout(() => {
      var i, e, o;
      const n = null == (i = et(this, S)) ? void 0 : i.querySelector(`#${t}`);
      n
        ? n.focus()
        : null ==
            (o =
              null == (e = et(this, S))
                ? void 0
                : e.querySelector("#close-button")) || o.focus();
    }, 10);
  }),
  (V = function () {
    const t = et(this, M).getCustomer(),
      i = et(this, A).t;
    return t
      ? (function (t, i, e, o) {
          const n = e[e.length - 1] ?? null;
          if (n) {
            const t = n.items || [];
            return st`${wt(
              n.title,
              o
            )}<div class="account__content" data-transition="enter-right">${Et(
              t,
              `${n.title} submenu`,
              o,
              !0
            )}</div>`;
          }
          return st`${yt(
            t,
            o
          )}<div class="account__content" data-transition="enter-left">${Et(
            i,
            "Account menu",
            o
          )}</div>`;
        })(t, et(this, M).getStorefrontMenu(), et(this, C).navigationStack, i)
      : $t(
          et(this, M).getStorefrontMenu(),
          et(this, M).getIsLoadingMenu(),
          et(this, C).navigationStack,
          i
        );
  }),
  (O = function () {
    at(this, B, F).call(this),
      at(this, B, G).call(this),
      at(this, B, Q).call(this),
      at(this, B, N).call(this);
  }),
  (F = function () {
    const t = et(this, M).shadowRoot.querySelector(".wrapper");
    if (!t) return;
    const i = t.querySelector(".account");
    var e;
    i &&
      (i.classList.remove("loading"),
      (i.innerHTML = at(this, B, V).call(this))),
      document.dispatchEvent(
        new CustomEvent("shopify-render", { composed: !0, bubbles: !0 })
      ),
      (e = et(this, M).shadowRoot)
        .querySelectorAll("[data-transition]")
        .forEach((t) => {
          const i = t.getAttribute("data-transition");
          i &&
            ((t) => {
              const i = t.querySelector("dialog");
              return null == i ? void 0 : i.open;
            })(e) &&
            (t.classList.add(i),
            t.addEventListener(
              "transitionend",
              () => {
                t.classList.remove(i);
              },
              { once: !0 }
            ));
        });
  }),
  (N = function () {
    const t = et(this, M).shadowRoot.querySelector(
      ".account__login-form-container"
    );
    t &&
      (et(this, W) ||
        (nt(this, W, document.createElement("shopify-login-form")),
        (et(this, W).socialProviders = et(this, M).getSocialProviders()),
        (et(this, W).translations = et(this, M).getTranslations()),
        (et(this, W).b2bEnabled = et(this, M).getB2bEnabled()),
        (et(this, W).signInUrl = et(this, M).getSignInUrl()),
        (et(this, W).language = et(this, M).getLanguage()),
        (et(this, W).country = et(this, M).getCountry()),
        et(this, W).addEventListener("login-form:shop-login-loaded", (t) => {
          ft("shop_login_load_duration", t.detail.duration, "ms", {});
        }),
        et(this, W).addEventListener("login-form:provider-click", (t) => {
          et(this, M).trackAction("login_clicked", {
            metricsAttributes: { provider: t.detail.provider },
            skipDefaults: !0,
          });
        }),
        et(this, W).addEventListener("login-form:redirect", () => {
          et(this, M).requestClose();
        })),
      et(this, W).parentElement !== t && t.appendChild(et(this, W)));
  }),
  (G = function () {
    at(this, B, X).call(this),
      nt(this, S, et(this, M).shadowRoot.querySelector("dialog") ?? void 0),
      et(this, S) &&
        (nt(this, q, (t) => {
          t.target === et(this, S) && et(this, M).requestClose();
        }),
        et(this, S).addEventListener("click", et(this, q)),
        nt(this, R, (t) => {
          t.preventDefault(), et(this, M).requestClose();
        }),
        et(this, S).addEventListener("cancel", et(this, R)),
        ht() &&
          (nt(this, P, (t) => {
            t.target.closest("a[href]") &&
              (t.preventDefault(), t.stopPropagation());
          }),
          et(this, S).addEventListener("click", et(this, P)),
          nt(this, I, (t) => {
            t.preventDefault(), t.stopPropagation();
          }),
          et(this, S).addEventListener("submit", et(this, I))));
  }),
  (X = function () {
    et(this, S) &&
      (et(this, q) && et(this, S).removeEventListener("click", et(this, q)),
      et(this, R) && et(this, S).removeEventListener("cancel", et(this, R)),
      et(this, P) && et(this, S).removeEventListener("click", et(this, P)),
      et(this, I) && et(this, S).removeEventListener("submit", et(this, I))),
      nt(this, q, void 0),
      nt(this, R, void 0),
      nt(this, P, void 0),
      nt(this, I, void 0),
      nt(this, S, void 0);
  }),
  (Z = function () {
    if (
      (et(this, T).forEach((t, i) => {
        i.removeEventListener("click", t);
      }),
      et(this, T).clear(),
      et(this, H))
    ) {
      const t = et(this, M).shadowRoot.querySelector(".account__back-button");
      t && t.removeEventListener("click", et(this, H)), nt(this, H, void 0);
    }
  }),
  (J = function (t, i) {
    for (const e of t) {
      if (e.id === i) return e;
      if (vt(e)) {
        const t = at(this, B, J).call(this, e.items, i);
        if (t) return t;
      }
    }
    return null;
  }),
  (Q = function () {
    at(this, B, Z).call(this);
    const t = et(this, M).shadowRoot.querySelectorAll(
      ".account__item--has-children"
    );
    null == t ||
      t.forEach((t) => {
        const i = (t) => {
          t.stopPropagation(), t.preventDefault();
          const i = t.currentTarget.getAttribute("data-menu-id");
          if (i) {
            const t = et(this, M).getStorefrontMenu() || [],
              e = at(this, B, J).call(this, t, i);
            e && et(this, Y).call(this, e);
          }
        };
        t.addEventListener("click", i), et(this, T).set(t, i);
      });
    const i = et(this, M).shadowRoot.querySelectorAll(
      ".account__item:not(.account__item--has-children)"
    );
    null == i ||
      i.forEach((t) => {
        const i = (i) => {
          var e, o;
          const n =
              (null == (e = t.querySelector(".account__item-text"))
                ? void 0
                : e.textContent) || "",
            a = t.getAttribute("data-menu-id") || "",
            s = t instanceof HTMLAnchorElement ? t.href : "";
          if (
            (et(this, M).trackAction("menu_item_clicked", {
              logAttributes: {
                menuItemTitle: n,
                menuItemId: a,
                menuItemUrl: s,
              },
            }),
            t instanceof HTMLAnchorElement)
          ) {
            const e = new URL(t.href, window.location.origin);
            if ("/account/login" === e.pathname) {
              const t = null == (o = et(this, W)) ? void 0 : o.currentEmail;
              if (t) {
                if ((i.preventDefault(), ht())) return;
                e.searchParams.set("login_hint", t),
                  window.open(e.toString(), "_top");
              }
            }
          }
        };
        t.addEventListener("click", i), et(this, T).set(t, i);
      });
    const e = et(this, M).shadowRoot.querySelector(".account__back-button");
    e &&
      (nt(this, H, (t) => {
        t.stopPropagation(), et(this, K).call(this);
      }),
      e.addEventListener("click", et(this, H)));
  }),
  (Y = new WeakMap()),
  (K = new WeakMap());
export { AccountDialogController };
