const express = require("express");
const router = express.Router();
const StudentController = require("../controllers/student.controller");
const { authRequired, requireRole } = require("../middleware/auth.middleware");

router.post("/", StudentController.createStudent);

router.post("/:id/enroll", StudentController.enrollSubject);

// get student dashboard (protected: student OR teacher/admin)
router.get("/:id/dashboard", authRequired, (req, res, next) => {
    // allow if requester is admin/teacher OR same student
    if (req.user.role === "admin" || req.user.role === "teacher" || req.user.user_id === req.params.id) return next();
    return res.status(403).json({ status: "error", message: "Forbidden" });
}, StudentController.getStudentDashboard);

module.exports = router;
