import crypto from "crypto";
import jwt from "jsonwebtoken";
import { users } from "@/data/users";
import type { UserProfile, UserRole } from "@/types";
import type { LoginPayload } from "@/lib/validators";

const AUTH_SECRET = process.env.AUTH_SECRET ?? "dev-ebook-secret";
const AUTH_PEPPER = process.env.AUTH_PEPPER ?? "ebook-pepper";

const TOKEN_EXPIRES_IN = "2h";

const timingSafeCompare = (a: string, b: string) => {
  const aBuffer = Buffer.from(a);
  const bBuffer = Buffer.from(b);
  if (aBuffer.length !== bBuffer.length) {
    return false;
  }
  return crypto.timingSafeEqual(aBuffer, bBuffer);
};

export const hashPassword = (value: string) =>
  crypto.createHash("sha256").update(value + AUTH_PEPPER).digest("hex");

export async function authenticateUser(payload: LoginPayload): Promise<UserProfile | null> {
  const user = users.find((candidate) => candidate.email === payload.email && candidate.role === payload.role);
  if (!user) {
    return null;
  }

  const hashed = hashPassword(payload.password);
  const isValid = timingSafeCompare(hashed, user.passwordHash);
  if (!isValid) {
    return null;
  }

  const { passwordHash, ...profile } = user;
  return profile;
}

export function issueToken(user: UserProfile): string {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    },
    AUTH_SECRET,
    { expiresIn: TOKEN_EXPIRES_IN }
  );
}

export function verifyToken(token: string): (UserProfile & { exp: number; iat: number }) | null {
  try {
    return jwt.verify(token, AUTH_SECRET) as UserProfile & { exp: number; iat: number };
  } catch (error) {
    return null;
  }
}

export function isRoleMatch(token: string, role: UserRole) {
  const payload = verifyToken(token);
  return payload?.role === role ? payload : null;
}

