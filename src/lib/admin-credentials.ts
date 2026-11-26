import { scryptSync, timingSafeEqual } from "node:crypto";

const ADMIN_USERNAME = (process.env.ADMIN_USERNAME || "audiencewizard").trim();
const ADMIN_PASSWORD_HASH = (process.env.ADMIN_PASSWORD_HASH || "").trim();

/**
 * Verifies the single owner account. The password is stored only as a
 * scrypt hash in `ADMIN_PASSWORD_HASH` (format: `saltHex:derivedKeyHex`).
 */
export function verifyAdminCredentials(username: string, password: string): boolean {
  if (!ADMIN_PASSWORD_HASH) return false;
  if (username.trim() !== ADMIN_USERNAME) return false;

  const [salt, expectedHex] = ADMIN_PASSWORD_HASH.split(":");
  if (!salt || !expectedHex) return false;

  try {
    const derived = scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    return expected.length === derived.length && timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}
