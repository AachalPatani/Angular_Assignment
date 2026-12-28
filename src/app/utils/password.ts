export async function hashPassword(password: string): Promise<string> {
  /**crypto.subtle.digest(...) cannot read JavaScript strings directly — it only understands raw bytes (numbers from 0 to 255).
TextEncoder is a built-in browser tool that converts text into UTF-8 bytes. */
  const encoder = new TextEncoder();
  /**Converts the string into a Uint8Array (an array of byte numbers).
Example for "hi":
'h' → ASCII/UTF-8 code 104
'i' → ASCII/UTF-8 code 105
data becomes Uint8Array [104, 105] */
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  /**runs SHA-256 to produce 32 hashed bytes.*/
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  //turns those 32 raw bytes into a normal JS number array (0 to 255).
  return hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
/**toString(16) converts each byte to hex (e.g. 10 → "a"). 
padStart(2, '0') ensures every byte is 2 characters ("a" → "0a").
join('') glues all 32 pairs together into one 64-character hex string. */
