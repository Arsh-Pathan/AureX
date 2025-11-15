const classService = require("../services/class.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async createClass(req, res) {
        try {
            const { college_id, name, division, year } = req.body;

            if (!college_id || !name)
                return response.error(res, "college_id and name are required", 400);

            const result = await classService.createClass(college_id, name, division, year);
            return response.success(res, "Class created", result);
        } catch (err) {
            logger.error("Create Class Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async getClassFull(req, res) {
        try {
            const classId = req.params.id;

            const cls = await classService.getClassFull(classId);
            if (!cls) return response.error(res, "Class not found", 404);

            return response.success(res, "Class full data", cls);
        } catch (err) {
            logger.error("Get Class Full Controller: " + err.message);
            return response.error(res, err.message);
        }
    }
};
