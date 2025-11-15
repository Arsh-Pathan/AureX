const express = require("express");
const router = express.Router();
const CollegeController = require("../controllers/college.controller");

router.post("/", CollegeController.createCollege);

router.get("/:id/full", CollegeController.getCollegeFull);

module.exports = router;
