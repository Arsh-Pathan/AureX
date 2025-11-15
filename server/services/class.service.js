const db = require("../database/db");
const logger = require("../utils/logger");
const ids = require("../utils/id");

module.exports = {
    createClass(college_id, name, division, year) {
        return new Promise((resolve, reject) => {
            const classId = ids.generateClassID();

            db.run(
                `INSERT INTO class (class_id, college_id, name, division, year) VALUES (?, ?, ?, ?, ?)`,
                [classId, college_id, name, division, year],
                function (err) {
                    if (err) {
                        logger.error("Create Class Error: " + err.message);
                        return reject(err);
                    }
                    resolve({ class_id: classId });
                }
            );
        });
    },

    getClassFull(classId) {
        return new Promise((resolve, reject) => {
            db.get(`SELECT * FROM class WHERE class_id = ?`, [classId], (err, cls) => {
                if (err) return reject(err);
                if (!cls) return resolve(null);

                db.all(`SELECT * FROM subjects WHERE class_id = ?`, [classId], (err, subjects) => {
                    if (err) subjects = [];

                    db.all(`SELECT * FROM students WHERE class_id = ?`, [classId], (err, students) => {
                        if (err) students = [];

                        cls.subjects = subjects;
                        cls.students = students;
                        resolve(cls);
                    });
                });
            });
        });
    }
};
