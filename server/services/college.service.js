const db = require("../database/db");
const logger = require("../utils/logger");
const ids = require("../utils/id");

module.exports = {
    createCollege(name, address, phone) {
        return new Promise((resolve, reject) => {
            const collegeId = ids.generateCollegeID();

            db.run(
                `INSERT INTO college (college_id, name, address, phone) VALUES (?, ?, ?, ?)`,
                [collegeId, name, address, phone],
                function (err) {
                    if (err) {
                        logger.error("Create College Error: " + err.message);
                        return reject(err);
                    }
                    resolve({ college_id: collegeId });
                }
            );
        });
    },

    getCollegeFull(collegeId) {
        return new Promise((resolve, reject) => {
            db.get(`SELECT * FROM college WHERE college_id = ?`, [collegeId], (err, college) => {
                if (err) return reject(err);
                if (!college) return resolve(null);

                db.all(`SELECT * FROM class WHERE college_id = ?`, [collegeId], async (err, classes) => {
                    if (err) return reject(err);

                    for (const cls of classes) {
                        cls.subjects = await this.getClassSubjects(cls.class_id);
                        cls.students = await this.getClassStudents(cls.class_id);
                    }

                    college.classes = classes;
                    resolve(college);
                });
            });
        });
    },

    getClassSubjects(classId) {
        return new Promise((resolve) => {
            db.all(`SELECT * FROM subjects WHERE class_id = ?`, [classId], (err, rows) => {
                resolve(err ? [] : rows);
            });
        });
    },

    getClassStudents(classId) {
        return new Promise((resolve) => {
            db.all(`SELECT * FROM students WHERE class_id = ?`, [classId], (err, rows) => {
                resolve(err ? [] : rows);
            });
        });
    }
};
