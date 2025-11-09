const bcrypt = require("bcryptjs");
const { getDB } = require("./database");

const SALT_ROUNDS = 10;

async function register({ email, password, fullName, phoneNumber, institution, role }) {
  try {
    const db = getDB();
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await db.run(
      `INSERT INTO users (email, hashedPassword, fullName, phoneNumber, institution, role)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [email.toLowerCase(), hashedPassword, fullName, phoneNumber, institution, role]
    );

    const user = await db.get("SELECT * FROM users WHERE id = ?", [result.lastID]);
    return user || "Failed to register";
  } catch (error) {
    if (error.message.includes("UNIQUE constraint failed")) {
      return "A user with this email already exists.";
    }
    console.error("Registration error:", error);
    return "Failed to register";
  }
}

async function login({ email, password }) {
  try {
    const db = getDB();
    const user = await db.get("SELECT * FROM users WHERE email = ?", [email.toLowerCase()]);
    if (!user) return "Invalid email or password";

    const isMatch = await bcrypt.compare(password, user.hashedPassword);
    return isMatch ? user : "Invalid email or password";
  } catch (error) {
    console.error("Login error:", error);
    return "Failed to login";
  }
}

module.exports = { register, login };
