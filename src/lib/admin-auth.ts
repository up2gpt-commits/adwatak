import { auth } from "@/auth";
import type { Session } from "next-auth";

export const ADMIN_EMAIL = "up2gpt@gmail.com";
export const ADMIN_NAME = "audiencewizard";

export function isAdminUser(
  user: { email?: string | null; name?: string | null } | null | undefined
): boolean {
  return !!user && (user.email === ADMIN_EMAIL || user.name === ADMIN_NAME);
}

export async function getAdminSession(): Promise<Session | null> {
  const session = await auth();
  return isAdminUser(session?.user) ? session : null;
}
