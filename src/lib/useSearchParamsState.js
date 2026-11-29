import { useCallback, useMemo, useSyncExternalStore } from "react";

// Page state kept in the URL query string (?subject=Math&access=…), so a
// filtered view can be bookmarked or shared. The URL is the single source of
// truth. Pre-rendered HTML always shows the defaults: during hydration React
// uses the server snapshot (""), then re-renders with the real query.
//
// `defaults` maps each parameter name to its default value; its type (number
// or string) decides how the parameter is parsed. `allowed` optionally lists
// the valid values for a parameter; anything else falls back to the default.
// Values equal to their default are left out of the URL.

const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}
const getSearch = () => window.location.search;
const getServerSearch = () => "";

function parse(search, defaults, allowed) {
  const params = new URLSearchParams(search);
  const state = { ...defaults };
  for (const [key, fallback] of Object.entries(defaults)) {
    if (!params.has(key)) continue;
    const raw = params.get(key);
    const value = typeof fallback === "number" ? Number(raw) : raw;
    const valid =
      (typeof value !== "number" || Number.isFinite(value)) &&
      (!allowed?.[key] || allowed[key].includes(value));
    if (valid) state[key] = value;
  }
  return state;
}

function write(state, defaults) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, fallback] of Object.entries(defaults)) {
    if (state[key] === fallback) params.delete(key);
    else params.set(key, state[key]);
  }
  const query = params.toString();
  const { pathname, hash } = window.location;
  window.history.replaceState(
    window.history.state,
    "",
    `${pathname}${query ? `?${query}` : ""}${hash}`,
  );
  notify();
}

/** Like useState for an object of URL parameters; `defaults` must be stable. */
export function useSearchParamsState(defaults, allowed) {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const state = useMemo(
    () => parse(search, defaults, allowed),
    [search, defaults, allowed],
  );
  const update = useCallback(
    (patch) => {
      const current = parse(window.location.search, defaults, allowed);
      write({ ...current, ...patch }, defaults);
    },
    [defaults, allowed],
  );
  return [state, update];
}
