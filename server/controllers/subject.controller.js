const subjectService = require("../services/subject.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async createSubject(req, res) {
        try {
            const { class_id, name, code } = req.body;

            if (!class_id || !name)
                return response.error(res, "class_id and name required", 400);

            const result = await subjectService.createSubject(class_id, name, code);
            return response.success(res, "Subject created", result);
        } catch (err) {
            logger.error("Create Subject Controller: " + err.message);
            return response.error(res, err.message);
        }
    }
};
