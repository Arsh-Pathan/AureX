const express = require("express");
const router = express.Router();
const SubjectController = require("../controllers/subject.controller");

router.post("/", SubjectController.createSubject);

module.exports = router;
