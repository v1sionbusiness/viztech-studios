// Browser-side decryption for the access-code client portal.
//
// Each client's portal data is published as a static, encrypted file
// (public/portal/data/<ID>.json) by scripts/portal-build.mjs:
//   key  = PBKDF2-SHA256(access code, salt, 310,000 iterations, 256-bit)
//   data = AES-256-GCM(payload, random 12-byte IV)
// The code never ships with the site; the payload only ever opens in the
// client's own browser, after the correct code is entered.

export type EncryptedPortalFile = {
  v: 1;
  kdf: { name: "PBKDF2"; hash: "SHA-256"; iterations: number };
  salt: string; // base64
  iv: string; // base64
  ct: string; // base64 ciphertext
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

/**
 * Decrypt one client's portal file with their access code.
 * Resolves with the parsed payload, or rejects when the code is wrong
 * (AES-GCM authentication fails) or the file is unreadable.
 */
export async function decryptPortalFile<T = unknown>(
  file: EncryptedPortalFile,
  code: string,
): Promise<T> {
  if (!file || file.v !== 1 || !file.salt || !file.iv || !file.ct) {
    throw new Error("bad-file");
  }
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(code),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: b64ToBytes(file.salt),
      iterations: file.kdf.iterations,
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64ToBytes(file.iv) },
    key,
    b64ToBytes(file.ct),
  );
  return JSON.parse(decoder.decode(plain)) as T;
}
