const adminService = require("../services/admin.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async createTeacher(req, res) {
        try {
            const { fullname, email, phone, password } = req.body;
            if (!fullname || !email || !password) return response.error(res, "fullname,email,password required", 400);
            const result = await adminService.createTeacher({ fullname, email, phone, password });
            return response.success(res, "Teacher created", result);
        } catch (err) {
            logger.error("Admin createTeacher: " + err.message);
            return response.error(res, err.message);
        }
    },
    async dashboard(req, res) {
        db.get(`SELECT COUNT(*) as teachers FROM teachers`, (e1, r1) => {
            db.get(`SELECT COUNT(*) as students FROM students`, (e2, r2) => {
                db.get(`SELECT COUNT(*) as classes FROM class`, (e3, r3) => {
                    db.get(`SELECT COUNT(*) as subjects FROM subjects`, (e4, r4) => {
                        return res.json({
                            status: "success",
                            data: {
                                teachers: r1?.teachers || 0,
                                students: r2?.students || 0,
                                classes: r3?.classes || 0,
                                subjects: r4?.subjects || 0
                            }
                        });
                    });
                });
            });
        });
    }
};
