import { describe, expect, it, vi } from "vitest";

const load = async () => {
  vi.resetModules();
  return (await import("./Users")).Users;
};

describe("Users collection", () => {
  it("keeps the slug and auth schema of Payload's default users collection", async () => {
    const Users = await load();
    expect(Users.slug).toBe("users");
    expect(Users.fields).toEqual([]);
    expect(Users.auth).toMatchObject({ tokenExpiration: 7200, maxLoginAttempts: 5, lockTime: 600000, useSessions: true });
  });

  it("sends the login cookie over HTTPS only in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const prod = await load();
    expect(prod.auth).toMatchObject({ cookies: { secure: true, sameSite: "Lax" } });

    vi.stubEnv("NODE_ENV", "development");
    const dev = await load();
    expect(dev.auth).toMatchObject({ cookies: { secure: false } });
  });
});
