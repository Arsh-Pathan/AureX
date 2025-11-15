const studentService = require("../services/student.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async createStudent(req, res) {
        try {
            const { fullname, email, phone, roll_no, class_id, user_id } = req.body;

            if (!fullname || !class_id)
                return response.error(res, "fullname and class_id required", 400);

            const result = await studentService.createStudent(
                fullname,
                email,
                phone,
                roll_no,
                class_id,
                user_id
            );

            return response.success(res, "Student created", result);
        } catch (err) {
            logger.error("Create Student Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async enrollSubject(req, res) {
        try {
            const studentId = req.params.id;
            const { subject_id } = req.body;

            if (!subject_id) return response.error(res, "subject_id required", 400);

            const result = await studentService.enrollSubject(studentId, subject_id);
            return response.success(res, "Subject enrolled", result);
        } catch (err) {
            logger.error("Enroll Subject Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async getStudentDashboard(req, res) {
        try {
            const studentId = req.params.id;
            const student = await require("../services/student.service").getStudentFull(studentId);
            if (!student) return response.error(res, "Student not found", 404);

            const db = require("../database/db");
            const subjects = student.subjects || [];

            for (const sub of subjects) {
                const marks = await new Promise((resolve) => {
                    db.all(`SELECT mark_id, exam_name, score, max_score, date FROM marks WHERE student_id = ? AND subject_id = ?`, [studentId, sub.subject_id], (err, rows) => resolve(err ? [] : rows));
                });
                const att = await new Promise((resolve) => {
                    db.get(`SELECT SUM(CASE WHEN status='present' THEN 1 ELSE 0 END) AS present_count, COUNT(*) AS total_count FROM attendance WHERE student_id = ? AND subject_id = ?`, [studentId, sub.subject_id], (err, row) => resolve(err ? { present_count: 0, total_count: 0 } : row));
                });
                sub.marks = marks;
                sub.attendance = {
                    present: att.present_count || 0,
                    total: att.total_count || 0,
                    percent: att.total_count ? Math.round(((att.present_count || 0) / att.total_count) * 100) : null
                };
            }

            return response.success(res, "Student dashboard", student);
        } catch (err) {
            require("../utils/logger").error("Get Student Dashboard: " + err.message);
            return require("../utils/response").error(res, err.message);
        }
    }

};
