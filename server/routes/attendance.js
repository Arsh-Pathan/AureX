const express = require("express");
const router = express.Router();
const AttendanceController = require("../controllers/attendance.controller");

router.post("/add", AttendanceController.addAttendance);

module.exports = router;
