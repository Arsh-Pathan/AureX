const teacherService = require("../services/teacher.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async createTeacher(req, res) {
        try {
            const { fullname, email, phone, user_id } = req.body;

            if (!fullname) return response.error(res, "fullname required", 400);

            const result = await teacherService.createTeacher(fullname, email, phone, user_id);
            return response.success(res, "Teacher created", result);
        } catch (err) {
            logger.error("Create Teacher Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async assignSubject(req, res) {
        try {
            const teacherId = req.params.id;
            const { subject_id } = req.body;

            if (!subject_id) return response.error(res, "subject_id required", 400);

            const result = await teacherService.assignSubject(teacherId, subject_id);
            return response.success(res, "Teacher assigned to subject", result);
        } catch (err) {
            logger.error("Assign Subject Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async createStudent(req, res) {
        try {
            const teacherUser = req.user;
            const { fullname, email, phone, roll_no, class_id, password } = req.body;
            if (!fullname || !email || !password || !class_id) return response.error(res, "fullname,email,password,class_id required", 400);
            const result = await teacherService.createStudent({ fullname, email, phone, roll_no, class_id, password, createdBy: teacherUser.user_id });
            return response.success(res, "Student created", result);
        } catch (err) {
            logger.error("Teacher createStudent: " + err.message);
            return response.error(res, err.message);
        }
    },

    async dashboard(req, res) {
        const teacherId = req.params.id;

        db.get(`SELECT fullname FROM teachers WHERE user_id = ?`, [teacherId], (e1, t1) => {
            db.get(`SELECT COUNT(*) AS students FROM students`, (e2, s1) => {
                db.get(`SELECT COUNT(*) AS subjects FROM teacher_subject WHERE teacher_id = (SELECT teacher_id FROM teachers WHERE user_id = ?)`,
                    [teacherId],
                    (e3, sub) => {
                        return res.json({
                            status: "success",
                            data: {
                                fullname: t1?.fullname,
                                students: s1?.students || 0,
                                subjects: sub?.subjects || 0
                            }
                        });
                    }
                );
            });
        });
    }

};
