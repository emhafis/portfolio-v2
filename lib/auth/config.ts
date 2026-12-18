export const SESSION_COOKIE_NAME = "portfolio_admin_session";
export const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;

export function getAdminEmail(): string | null {
  const email = process.env.ADMIN_EMAIL?.trim();
  return email ? email.toLowerCase() : null;
}

export function getAdminPasswordHash(): string | null {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim();
  return hash || null;
}

export function getSessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET?.trim();
  return secret || null;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    getAdminEmail() && getAdminPasswordHash() && getSessionSecret(),
  );
}
