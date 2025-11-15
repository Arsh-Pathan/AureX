const express = require("express");
const router = express.Router();
const { authRequired, requireRole } = require("../middleware/auth.middleware");
const TeacherController = require("../controllers/teacher.controller");

router.post("/create-student", authRequired, requireRole("teacher"), TeacherController.createStudent);
router.get("/:id/dashboard", authRequired, requireRole("teacher"), TeacherController.dashboard);

module.exports = router;
