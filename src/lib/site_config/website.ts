import { useSyncExternalStore } from "react";

function subscribeToWindowLocation(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);

  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
}

function getServerWebsiteUrl(): string {
  return "";
}

/**
 * Dynamically gets the current website URL strictly from the browser's address bar.
 * Returns empty string ("") if window is not available.
 */
export function getWebsiteUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "";
}

/**
 * React hook to get the current website URL strictly from the browser address bar.
 * Starts with empty string ("") so no hardcoded domain is shown before client mount.
 */
export function useWebsiteUrl(): string {
  return useSyncExternalStore(
    subscribeToWindowLocation,
    getWebsiteUrl,
    getServerWebsiteUrl
  );
}
