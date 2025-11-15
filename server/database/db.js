const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcrypt");
const logger = require("../utils/logger");
const ids = require("../utils/id");

const DB_DIR = path.join(__dirname);
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

const DB_PATH = path.join(DB_DIR, "app.db");

const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        logger.error(`Failed to open DB (${DB_PATH}): ${err.message}`);
        process.exit(1);
    }
    logger.info(`SQLite DB opened at ${DB_PATH}`);
});

db.serialize(() => {
    db.run(`PRAGMA foreign_keys = ON;`);

    db.run(
        `CREATE TABLE IF NOT EXISTS users (
                                              id INTEGER PRIMARY KEY AUTOINCREMENT,
                                              user_id TEXT UNIQUE NOT NULL,      -- prefixed id like USR-xxx
                                              email TEXT UNIQUE NOT NULL,
                                              password_hash TEXT NOT NULL,
                                              role TEXT NOT NULL CHECK(role IN ('admin','student','teacher')),
            created_at TEXT DEFAULT (datetime('now'))
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS college (
                                                college_id TEXT PRIMARY KEY,
                                                name TEXT NOT NULL,
                                                address TEXT,
                                                phone TEXT,
                                                created_at TEXT DEFAULT (datetime('now'))
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS class (
                                              class_id TEXT PRIMARY KEY,
                                              college_id TEXT NOT NULL,
                                              name TEXT NOT NULL,        -- e.g. "SY BSc IT"
                                              division TEXT,
                                              year INTEGER,
                                              created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY(college_id) REFERENCES college(college_id) ON DELETE CASCADE
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS subjects (
                                                 subject_id TEXT PRIMARY KEY,
                                                 class_id TEXT NOT NULL,
                                                 name TEXT NOT NULL,
                                                 code TEXT,
                                                 created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY(class_id) REFERENCES class(class_id) ON DELETE CASCADE
            );`
    );


    db.run(
        `CREATE TABLE IF NOT EXISTS teachers (
                                                 teacher_id TEXT PRIMARY KEY,
                                                 user_id TEXT,                
                                                 fullname TEXT NOT NULL,
                                                 email TEXT,
                                                 phone TEXT,
                                                 created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE SET NULL
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS teacher_subject (
                                                        ts_id TEXT PRIMARY KEY,
                                                        teacher_id TEXT NOT NULL,
                                                        subject_id TEXT NOT NULL,
                                                        created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY(teacher_id) REFERENCES teachers(teacher_id) ON DELETE CASCADE,
            FOREIGN KEY(subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS students (
                                                 student_id TEXT PRIMARY KEY,
                                                 user_id TEXT,
                                                 fullname TEXT NOT NULL,
                                                 email TEXT,
                                                 phone TEXT,
                                                 roll_no TEXT,
                                                 class_id TEXT NOT NULL,
                                                 created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE SET NULL,
            FOREIGN KEY(class_id) REFERENCES class(class_id) ON DELETE CASCADE
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS student_subject (
                                                        ss_id TEXT PRIMARY KEY,
                                                        student_id TEXT NOT NULL,
                                                        subject_id TEXT NOT NULL,
                                                        created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY(student_id) REFERENCES students(student_id) ON DELETE CASCADE,
            FOREIGN KEY(subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE
            );`
    );

    db.run(
        `CREATE TABLE IF NOT EXISTS attendance (
      attendance_id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL,
      subject_id TEXT NOT NULL,
      date TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('present','absent')),
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(student_id) REFERENCES students(student_id) ON DELETE CASCADE,
      FOREIGN KEY(subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE
    );`
    );


    db.run(`CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);`);
    db.run(`CREATE INDEX IF NOT EXISTS idx_subjects_class ON subjects(class_id);`);
    db.run(`CREATE INDEX IF NOT EXISTS idx_attendance_student ON attendance(student_id);`);
    db.run(`CREATE INDEX IF NOT EXISTS idx_teacher_subject_sub ON teacher_subject(subject_id);`);
    db.run(`CREATE INDEX IF NOT EXISTS idx_student_subject_sub ON student_subject(subject_id);`);
});

db.serialize(() => {
    db.get(`SELECT * FROM users WHERE role = 'admin' LIMIT 1`, async (err, row) => {
        if (err) {
            logger.error("Admin check error: " + err.message);
            return;
        }

        if (row) {
            logger.info("Admin already exists. Skipping seed data.");
            return;
        }

        logger.info("Seeding initial data...");
        try {
            const run = (sql, params = []) =>
                new Promise((resolve, reject) => {
                    db.run(sql, params, function (err) {
                        if (err) reject(err);
                        else resolve(this);
                    });
                });

            const cryptoSafeUUID = () => {
                try {
                    return require("crypto").randomUUID();
                } catch {
                    return `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
                }
            };

            const adminUserId = `USR-${cryptoSafeUUID()}`;
            const adminEmail = "admin@system.com";
            const adminPass = "admin123";
            const adminHash = await bcrypt.hash(adminPass, 10);

            await run(
                `INSERT INTO users (user_id, email, password_hash, role) VALUES (?, ?, ?, ?)`,
                [adminUserId, adminEmail, adminHash, "admin"]
            );
            logger.info(`Seeded admin user: ${adminEmail} / ${adminPass}`);

            const collegeId = ids.generateCollegeID();
            const classId = ids.generateClassID();
            const subjectId = ids.generateSubjectID();
            const teacherId = ids.generateTeacherID();
            const studentId = ids.generateStudentID();

            await run(
                `INSERT INTO college (college_id, name, address, phone) VALUES (?, ?, ?, ?)`,
                [collegeId, "Demo College", "123 Demo Ave", "9999999999"]
            );
            logger.info(`Seeded college: ${collegeId}`);

            await run(
                `INSERT INTO class (class_id, college_id, name, division, year)
                 VALUES (?, ?, ?, ?, ?)`,
                [classId, collegeId, "SY BSc IT", "A", 2]
            );
            logger.info(`Seeded class: ${classId}`);

            await run(
                `INSERT INTO subjects (subject_id, class_id, name, code)
                 VALUES (?, ?, ?, ?)`,
                [subjectId, classId, "Database Systems", "DBMS101"]
            );
            logger.info(`Seeded subject: ${subjectId}`);

            await run(
                `INSERT INTO teachers (teacher_id, user_id, fullname, email, phone)
                 VALUES (?, ?, ?, ?, ?)`,
                [teacherId, null, "Mr. Demo Teacher", "teacher@demo.com", "8888888888"]
            );
            logger.info(`Seeded teacher: ${teacherId}`);

            await run(
                `INSERT INTO teacher_subject (ts_id, teacher_id, subject_id)
                 VALUES (?, ?, ?)`,
                [ids.generateTeacherSubjectID(), teacherId, subjectId]
            );
            logger.info("Assigned teacher to subject.");

            await run(
                `INSERT INTO students (student_id, user_id, fullname, email, phone, roll_no, class_id)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [studentId, null, "Demo Student", "student@demo.com", "7777777777", "001", classId]
            );
            logger.info(`Seeded student: ${studentId}`);

            await run(
                `INSERT INTO student_subject (ss_id, student_id, subject_id)
                 VALUES (?, ?, ?)`,
                [ids.generateStudentSubjectID(), studentId, subjectId]
            );
            logger.info("Student enrolled in subject.");

            await run(
                `INSERT INTO attendance (attendance_id, student_id, subject_id, date, status)
                 VALUES (?, ?, ?, ?, ?)`,
                [ids.generateAttendanceID(), studentId, subjectId, new Date().toISOString().slice(0, 10), "present"]
            );
            logger.info("Added sample attendance.");

        } catch (err2) {
            logger.error("SEED ERROR: " + err2.message);
        }
    });
});

module.exports = db;
