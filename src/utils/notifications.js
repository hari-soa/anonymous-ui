const toBytes = (base64Url) => {
  const base64 = base64Url.replaceAll("-", "+").replaceAll("_", "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");

  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
};

export const canNotify = () =>
  "Notification" in window && "PushManager" in window && "serviceWorker" in navigator;

export const subscribeToNews = async () => {
  await navigator.serviceWorker.register("/serviceWorker.js");

  const registration = await navigator.serviceWorker.ready;
  const response = await fetch("/api/push/key");

  if (!response.ok) return;

  const { publicKey } = await response.json();
  const subscription =
    (await registration.pushManager.getSubscription()) ??
    (await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: toBytes(publicKey),
    }));

  await fetch("/api/push/subscriptions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subscription),
  });
};
