import { afterEach, describe, expect, it, vi } from "vitest";

/** auth.ts reads ADMIN_EMAIL at module load, so each case needs a fresh one. */
async function stateFor(adminEmail: string, userEmail: string, currentLevel = "aal2") {
  vi.resetModules();
  vi.stubEnv("ADMIN_EMAIL", adminEmail);
  vi.doMock("./server", () => ({
    getServerClient: async () => ({
      auth: {
        getUser: async () => ({ data: { user: { id: "u1", email: userEmail } } }),
        mfa: {
          getAuthenticatorAssuranceLevel: async () => ({ data: { currentLevel, nextLevel: "aal2" } }),
        },
      },
    }),
  }));
  const { getAdminState } = await import("./auth");
  return (await getAdminState()).status;
}

afterEach(() => vi.unstubAllEnvs());

describe("getAdminState", () => {
  it("admits the configured email at AAL2", async () => {
    expect(await stateFor("me@example.com", "Me@example.com")).toBe("ok");
  });

  it("refuses everyone when ADMIN_EMAIL is unset", async () => {
    expect(await stateFor("", "stranger@example.com")).toBe("forbidden");
  });

  it("refuses a different account even with 2FA", async () => {
    expect(await stateFor("me@example.com", "stranger@example.com")).toBe("forbidden");
  });

  it("still demands the second factor from the right account", async () => {
    expect(await stateFor("me@example.com", "me@example.com", "aal1")).toBe("needs-2fa");
  });
});
