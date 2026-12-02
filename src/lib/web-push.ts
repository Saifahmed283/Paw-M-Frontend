import { api } from "@/lib/api";

function decodeVapidKey(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
  return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}

export async function enableWebPush(): Promise<void> {
  if (
    !("serviceWorker" in navigator) ||
    !("PushManager" in window) ||
    !("Notification" in window)
  ) {
    throw new Error("This browser does not support web push notifications.");
  }
  if (!window.isSecureContext) {
    throw new Error("Notifications require HTTPS.");
  }
  const permission = await Notification.requestPermission();
  if (permission !== "granted") throw new Error("Notification permission was not granted.");

  const response = await api.get<{ publicKey: string }>("/notifications/push/public-key");
  const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: decodeVapidKey(response.publicKey),
  });
  await api.post("/notifications/push/subscribe", { subscription: subscription.toJSON() });
}
