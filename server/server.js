const express = require("express");
const cors = require("cors");
const logger = require("./utils/logger");
require("./database/db");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const collegeRoutes = require("./routes/colleges");
const classRoutes = require("./routes/classes");
const subjectRoutes = require("./routes/subjects");
const studentRoutes = require("./routes/students");
const teacherRoutes = require("./routes/teachers");
const marksRoutes = require("./routes/marks");
const attendanceRoutes = require("./routes/attendance");
const adminRoutes = require("./routes/admin");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/marks", marksRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 4000;
logger.info(`Launching server on port ${PORT}...`);
app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
});
