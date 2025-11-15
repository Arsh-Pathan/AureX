const crypto = require("crypto");

function gen(prefix) {
    return `${prefix}-${crypto.randomUUID()}`;
}

module.exports = {
    generateStudentID: () => gen("STU"),
    generateTeacherID: () => gen("TEA"),
    generateClassID: () => gen("CLS"),
    generateCollegeID: () => gen("COL"),
    generateSubjectID: () => gen("SUB"),
    generateMarkID: () => gen("MRK"),
    generateAttendanceID: () => gen("ATT"),
    generateTeacherSubjectID: () => gen("TS"),
    generateStudentSubjectID: () => gen("SS")
};
