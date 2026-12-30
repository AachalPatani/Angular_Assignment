import CryptoJS from 'crypto-js';

// Shared secret key used for AES two-way encryption/decryption (for JSON Server assignment demo).
const SECRET_KEY = 'assignment5-secret-key';

// Encrypts a plain-text password into an AES ciphertext string before saving to db.json.
export function encryptPassword(password: string): string {
  return CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
}

// Decrypts an AES-encrypted password back into plain text (returns '' if decryption fails).
export function decryptPassword(encryptedPassword: string): string {
  const bytes = CryptoJS.AES.decrypt(encryptedPassword, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}
