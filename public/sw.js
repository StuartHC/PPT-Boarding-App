self.addEventListener("push", (event) => {
  let data = { title: "PPT Boarding", body: "New booking" };
  try { if (event.data) data = event.data.json(); } catch (e) {}
  event.waitUntil(self.registration.showNotification(data.title || "PPT Boarding", { body: data.body || "", icon: "/icon-192.png" }));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/"));
});
