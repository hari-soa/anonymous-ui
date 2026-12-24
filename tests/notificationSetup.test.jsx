import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import NotificationSetup from "../src/components/notificationSetup";

describe("NotificationSetup", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("asks for the permission on the first click only", () => {
    const requestPermission = vi.fn().mockResolvedValue("denied");
    vi.stubGlobal("Notification", { permission: "default", requestPermission });
    vi.stubGlobal("PushManager", class {});
    Object.defineProperty(navigator, "serviceWorker", { value: {}, configurable: true });

    render(<NotificationSetup />);
    expect(requestPermission).not.toHaveBeenCalled();
    fireEvent.click(document.body);
    fireEvent.click(document.body);

    expect(requestPermission).toHaveBeenCalledTimes(1);
  });
});
