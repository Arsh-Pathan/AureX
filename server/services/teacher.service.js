const db = require("../database/db");
const ids = require("../utils/id");
const logger = require("../utils/logger");

module.exports = {
    createTeacher(fullname, email, phone, user_id) {
        return new Promise((resolve, reject) => {
            const teacherId = ids.generateTeacherID();
            db.run(
                `INSERT INTO teachers (teacher_id, user_id, fullname, email, phone)
                 VALUES (?, ?, ?, ?, ?)`,
                [teacherId, user_id || null, fullname, email, phone],
                function (err) {
                    if (err) {
                        logger.error("Create Teacher Error: " + err.message);
                        return reject(err);
                    }
                    resolve({ teacher_id: teacherId });
                }
            );
        });
    },

    assignSubject(teacher_id, subject_id) {
        return new Promise((resolve, reject) => {
            const tsId = ids.generateTeacherSubjectID();
            db.run(
                `INSERT INTO teacher_subject (ts_id, teacher_id, subject_id) VALUES (?, ?, ?)`,
                [tsId, teacher_id, subject_id],
                function (err) {
                    if (err) return reject(err);
                    resolve({ ts_id: tsId });
                }
            );
        });
    },

    async createStudent({ fullname, email, phone, roll_no, class_id, password, createdBy }) {
        const user = await authService.register(email, password, "student");
        return new Promise((resolve, reject) => {
            const studentId = ids.generateStudentID();
            db.run(
                `INSERT INTO students (student_id, user_id, fullname, email, phone, roll_no, class_id) VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [studentId, user.user_id, fullname, email, phone, roll_no, class_id],
                function (err) {
                    if (err) {
                        logger.error("createStudent error: " + err.message);
                        return reject(err);
                    }
                    resolve({ student_id: studentId, user_id: user.user_id });
                }
            );
        });
    }
};
