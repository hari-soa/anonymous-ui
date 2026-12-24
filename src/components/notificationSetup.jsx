import { useEffect } from "react";
import { canNotify, subscribeToNews } from "../utils/notifications";

const ignoreFailure = () => {};

const NotificationSetup = () => {
  useEffect(() => {
    if (!canNotify()) return;

    if (Notification.permission === "granted") {
      subscribeToNews().catch(ignoreFailure);
      return;
    }

    if (Notification.permission !== "default") return;

    const ask = async () => {
      if ((await Notification.requestPermission()) === "granted") await subscribeToNews();
    };
    const askOnce = () => ask().catch(ignoreFailure);

    window.addEventListener("click", askOnce, { once: true });

    return () => window.removeEventListener("click", askOnce);
  }, []);

  return null;
};

export default NotificationSetup;
