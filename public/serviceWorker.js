self.addEventListener("push", (event) => {
  const { body } = event.data?.json() ?? {};

  event.waitUntil(
    self.registration.showNotification("Ghosary", {
      body: body ?? "Someone just wrote a new page.",
      icon: "/icon192.png",
      tag: "newPage",
      renotify: true,
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients
      .matchAll({ type: "window" })
      .then(([page]) => (page ? page.focus() : self.clients.openWindow("/"))),
  );
});
