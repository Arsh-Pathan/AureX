const express = require("express");
const router = express.Router();
const ClassController = require("../controllers/class.controller");

router.post("/", ClassController.createClass);

router.get("/:id/full", ClassController.getClassFull);

module.exports = router;
