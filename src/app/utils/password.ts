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
  /**new Uint8Array(hashBuffer): Lets us view those 32 raw bytes as numbers between 0 and 255.
  (Example start: Uint8Array [143, 67, 67, 70, 100, ...] — 32 numbers total) 
  Array.from(...): Converts that Uint8Array into a normal JavaScript array number[] so we can use .map() cleanly and get a string array back.*/
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  //This line converts the 32 numbers into one readable 64-character hex string
  return hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
