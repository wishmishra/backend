const db = require('../config/db'); // adjust to your DB config

const findByEmail = async (email) => {
  const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return users[0]; 
};

module.exports = {
  findByEmail
};
