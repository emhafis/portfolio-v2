import { createHmac, timingSafeEqual } from "node:crypto";
import {
  getAdminEmail,
  getSessionSecret,
  SESSION_DURATION_SECONDS,
} from "@/lib/auth/config";

export interface AdminSession {
  email: string;
  expiresAt: number;
}

interface SessionPayload {
  email: string;
  exp: number;
}

function signPayload(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSessionToken(
  email: string,
  now: number = Date.now(),
): string {
  const secret = getSessionSecret();

  if (!secret) {
    throw new Error("SESSION_SECRET belum dikonfigurasi.");
  }

  const payload: SessionPayload = {
    email: email.toLowerCase(),
    exp: Math.floor(now / 1000) + SESSION_DURATION_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );
  const signature = signPayload(encodedPayload, secret);

  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined | null,
  now: number = Date.now(),
): AdminSession | null {
  if (!token) {
    return null;
  }

  const secret = getSessionSecret();
  const adminEmail = getAdminEmail();

  if (!secret || !adminEmail) {
    return null;
  }

  const parts = token.split(".");

  if (parts.length !== 2) {
    return null;
  }

  const [encodedPayload, signature] = parts;
  const expectedSignature = signPayload(encodedPayload, secret);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;

    if (typeof payload.email !== "string" || typeof payload.exp !== "number") {
      return null;
    }

    if (payload.email.toLowerCase() !== adminEmail) {
      return null;
    }

    if (payload.exp * 1000 <= now) {
      return null;
    }

    return {
      email: adminEmail,
      expiresAt: payload.exp * 1000,
    };
  } catch {
    return null;
  }
}
