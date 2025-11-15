const db = require("../database/db");
const logger = require("../utils/logger");
const ids = require("../utils/id");

module.exports = {
    createStudent(fullname, email, phone, roll_no, class_id, user_id) {
        return new Promise((resolve, reject) => {
            const studentId = ids.generateStudentID();

            db.run(
                `INSERT INTO students (student_id, user_id, fullname, email, phone, roll_no, class_id)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [studentId, user_id || null, fullname, email, phone, roll_no, class_id],
                function (err) {
                    if (err) {
                        logger.error("Create Student Error: " + err.message);
                        return reject(err);
                    }
                    resolve({ student_id: studentId });
                }
            );
        });
    },

    enrollSubject(student_id, subject_id) {
        return new Promise((resolve, reject) => {
            const ssId = ids.generateStudentSubjectID();

            db.run(
                `INSERT INTO student_subject (ss_id, student_id, subject_id) VALUES (?, ?, ?)`,
                [ssId, student_id, subject_id],
                function (err) {
                    if (err) return reject(err);
                    resolve({ ss_id: ssId });
                }
            );
        });
    },

    getStudentFull(student_id) {
        return new Promise((resolve, reject) => {
            db.get(
                `SELECT s.*, c.name AS class_name, c.division, c.year
                 FROM students s
                          LEFT JOIN class c ON s.class_id = c.class_id
                 WHERE s.student_id = ?`,
                [student_id],
                (err, student) => {
                    if (err) return reject(err);
                    if (!student) return resolve(null);

                    db.all(
                        `SELECT sub.*
                         FROM subjects sub
                         JOIN student_subject ss ON sub.subject_id = ss.subject_id
                         WHERE ss.student_id = ?`,
                        [student_id],
                        async (err, subjects) => {
                            if (err) subjects = [];

                            student.subjects = subjects;
                            resolve(student);
                        }
                    );
                }
            );
        });
    }
};
