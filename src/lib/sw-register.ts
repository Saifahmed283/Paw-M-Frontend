/**
 * Service Worker registration for the PAW Clinic PWA.
 *
 * Registers /sw.js on every load so the app works offline and can receive
 * push notifications. Handles activating the new SW and prompting the user
 * to refresh when a new version is available.
 */

let registrationPromise: Promise<ServiceWorkerRegistration> | null = null;
let refreshCallback: (() => void) | null = null;

export function isServiceWorkerSupported(): boolean {
  return "serviceWorker" in navigator;
}

export function registerServiceWorker(
  onNewSW?: () => void,
): Promise<ServiceWorkerRegistration> {
  if (!isServiceWorkerSupported()) {
    return Promise.reject(new Error("Service workers are not supported."));
  }
  if (!registrationPromise) {
    registrationPromise = navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((registration) => {
        // Detect when a new SW is waiting (a new version is ready).
        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (
              installing.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // A new version is installed and waiting. Notify the caller so
              // they can prompt the user to refresh.
              refreshCallback = () => {
                installing.postMessage({ type: "SKIP_WAITING" });
              };
              onNewSW?.();
            }
          });
        });
        return registration;
      })
      .catch((error) => {
        registrationPromise = null;
        throw error;
      });
  }
  return registrationPromise;
}

export function promptRefresh(): void {
  if (!refreshCallback) return;
  const cb = refreshCallback;
  refreshCallback = null;
  cb();
  window.location.reload();
}

/**
 * Check whether the current page is running as a standalone PWA (installed).
 */
export function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}
