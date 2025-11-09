const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");

let db;

async function initDB() {
  db = await open({
    filename: "./authdata.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      hashedPassword TEXT NOT NULL,
      fullName TEXT NOT NULL,
      phoneNumber TEXT,
      institution TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('teacher', 'student'))
    );
  `);

  console.log("Database initialized successfully.");
}

function getDB() {
  if (!db) throw new Error("Database not initialized");
  return db;
}

module.exports = { initDB, getDB };
