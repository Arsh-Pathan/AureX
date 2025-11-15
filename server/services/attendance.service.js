const db = require("../database/db");
const ids = require("../utils/id");
const logger = require("../utils/logger");

module.exports = {
    addAttendance(student_id, subject_id, date, status) {
        return new Promise((resolve, reject) => {
            const attendanceId = ids.generateAttendanceID();

            db.run(
                `INSERT INTO attendance (attendance_id, student_id, subject_id, date, status)
                 VALUES (?, ?, ?, ?, ?)`,
                [attendanceId, student_id, subject_id, date, status],
                function (err) {
                    if (err) {
                        logger.error("Add Attendance Error: " + err.message);
                        return reject(err);
                    }
                    resolve({ attendance_id: attendanceId });
                }
            );
        });
    }
};
