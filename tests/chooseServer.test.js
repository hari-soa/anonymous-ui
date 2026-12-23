import { afterEach, describe, expect, it, vi } from "vitest";
import { chooseServer } from "../src/utils/chooseServer";

const servers = { API_URL: "https://main.test/", API_BACKUP_URL: "https://backup.test" };

describe("chooseServer", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("keeps the main server while it answers", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));

    expect(await chooseServer(servers)).toBe("https://main.test");
  });

  it("uses the backup when the main server is suspended", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));

    expect(await chooseServer(servers)).toBe("https://backup.test");
  });

  it("uses the backup when the main server does not answer", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("timeout")));

    expect(await chooseServer(servers)).toBe("https://backup.test");
  });
});
