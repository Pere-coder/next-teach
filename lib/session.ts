import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const encodedKey = new TextEncoder().encode(process.env.SECRET_KEY);

export async function createSession(userId: string) {
  const expiresIn = 60 * 60 * 24 * 7; // 7 days
  const session = await encrypt({ userId, expiresIn });

  (await cookies()).set("session", session, {
    httpOnly: true,
    secure: true,
    expires: new Date(Date.now() + expiresIn * 1000),
  });
}

export async function deleteSession() {
  (await cookies()).delete("session");
}

export async function getSession() {
  return (await cookies()).get("session")?.value;
}

type SessionPayload = {
  userId: string;
  expiresIn: number;
};

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(payload.expiresIn)
    .sign(encodedKey);
}

export async function decrypt(token: string) {
  try {
    const { payload } = await jwtVerify(token, encodedKey);
    return payload as SessionPayload;
  } catch (error) {
    return `failed to decrypt session ${error}`;
  }
}