import type { CollectionConfig } from "payload";

/**
 * Admin accounts. Same slug and DB schema as the users collection Payload adds when none is
 * defined, so no migration is needed. Defined here to harden the login cookie.
 */
export const Users: CollectionConfig = {
  slug: "users",
  admin: { useAsTitle: "email" },
  auth: {
    tokenExpiration: 7200,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    useSessions: true,
    cookies: {
      // HTTPS-only cookie on Vercel. Browsers still accept it on http://localhost.
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
    },
  },
  fields: [],
};
