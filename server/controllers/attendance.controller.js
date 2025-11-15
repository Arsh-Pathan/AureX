const attendanceService = require("../services/attendance.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async addAttendance(req, res) {
        try {
            const { student_id, subject_id, date, status } = req.body;

            if (!student_id || !subject_id || !date || !status)
                return response.error(res, "All fields required", 400);

            const result = await attendanceService.addAttendance(student_id, subject_id, date, status);
            return response.success(res, "Attendance added", result);
        } catch (err) {
            logger.error("Add Attendance Controller: " + err.message);
            return response.error(res, err.message);
        }
    }
};
