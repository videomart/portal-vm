const bcrypt = require("bcryptjs");

const senha = process.argv[2];
if (!senha) {
  console.error("Uso: node scripts/hash-password.js <senha>");
  process.exit(1);
}

console.log(bcrypt.hashSync(senha, 12));
