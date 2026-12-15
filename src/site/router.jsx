// Astro derlemesinde react-router-dom yerine kullanılır (astro.config.mjs alias).
// Her sayfa ayrı bir HTML dosyası olduğu için gezinme tam sayfa yüklemesiyle yapılır.
import React, { forwardRef } from "react";

let ssrPath = "/";

/** Sunucu tarafında render edilen sayfanın yolunu ayarlar (Layout.astro çağırır). */
export function setServerPath(path) {
  ssrPath = path;
}

function currentLocation() {
  if (typeof window === "undefined") {
    return { pathname: ssrPath, search: "", hash: "", state: null, key: "default" };
  }
  const { pathname, search, hash } = window.location;
  return { pathname: decodeURI(pathname).replace(/(.)\/$/, "$1"), search, hash, state: null, key: "default" };
}

function toHref(to) {
  if (typeof to === "string") return to;
  return `${to.pathname || ""}${to.search || ""}${to.hash || ""}`;
}

export function useLocation() {
  return currentLocation();
}

export function useNavigate() {
  return (to, options = {}) => {
    if (typeof to === "number") return window.history.go(to);
    const href = toHref(to);
    if (options.replace) window.location.replace(href);
    else window.location.assign(href);
  };
}

export const Link = forwardRef(function Link({ to, replace, state, reloadDocument, preventScrollReset, relative, ...rest }, ref) {
  return <a ref={ref} href={toHref(to)} {...rest} />;
});
