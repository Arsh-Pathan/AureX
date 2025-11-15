const db = require("../database/db");
const ids = require("../utils/id");
const logger = require("../utils/logger");

module.exports = {
    createSubject(class_id, name, code) {
        return new Promise((resolve, reject) => {
            const subjectId = ids.generateSubjectID();

            db.run(
                `INSERT INTO subjects (subject_id, class_id, name, code) VALUES (?, ?, ?, ?)`,
                [subjectId, class_id, name, code],
                function (err) {
                    if (err) {
                        logger.error("Create Subject Error: " + err.message);
                        return reject(err);
                    }
                    resolve({ subject_id: subjectId });
                }
            );
        });
    }
};
