const express = require("express");
const router = express.Router();
const { authRequired, requireRole } = require("../middleware/auth.middleware");
const AdminController = require("../controllers/admin.controller");
router.get("/dashboard", authRequired, requireRole("admin"), AdminController.dashboard);

router.post("/create-teacher", authRequired, requireRole("admin"), AdminController.createTeacher);

module.exports = router;

