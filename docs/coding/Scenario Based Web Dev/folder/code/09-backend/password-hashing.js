// Run with: npm install bcryptjs && node password-hashing.js
const bcrypt = require("bcryptjs");

async function main() {
  const password = "my-secret-password";

  const hash = await bcrypt.hash(password, 12);   // 12 = work factor (higher = slower = safer)
  console.log("Stored in DB:", hash);              // different every time (random salt included)

  console.log("Correct password:", await bcrypt.compare(password, hash));   // true
  console.log("Wrong password:", await bcrypt.compare("guess", hash));      // false
}

main();
