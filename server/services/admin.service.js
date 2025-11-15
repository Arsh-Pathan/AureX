const authService = require("./auth.service");
const db = require("../database/db");
const ids = require("../utils/id");
const logger = require("../utils/logger");

module.exports = {
    async createTeacher({ fullname, email, phone, password }) {
        // create user with role teacher
        const user = await authService.register(email, password, "teacher");
        // create teacher record linking to user.user_id
        return new Promise((resolve, reject) => {
            const teacherId = ids.generateTeacherID();
            db.run(
                `INSERT INTO teachers (teacher_id, user_id, fullname, email, phone) VALUES (?, ?, ?, ?, ?)`,
                [teacherId, user.user_id, fullname, email, phone],
                function (err) {
                    if (err) {
                        logger.error("createTeacher error: " + err.message);
                        return reject(err);
                    }
                    resolve({ teacher_id: teacherId, user_id: user.user_id });
                }
            );
        });
    }
};
