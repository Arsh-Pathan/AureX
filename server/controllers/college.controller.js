const collegeService = require("../services/college.service");
const response = require("../utils/response");
const logger = require("../utils/logger");

module.exports = {
    async createCollege(req, res) {
        try {
            const { name, address, phone } = req.body;

            if (!name) return response.error(res, "name required", 400);

            const result = await collegeService.createCollege(name, address, phone);
            return response.success(res, "College created", result);
        } catch (err) {
            logger.error("Create College Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async getCollegeFull(req, res) {
        try {
            const collegeId = req.params.id;

            const college = await collegeService.getCollegeFull(collegeId);
            if (!college) return response.error(res, "College not found", 404);

            return response.success(res, "College full data", college);
        } catch (err) {
            logger.error("Get College Full Controller: " + err.message);
            return response.error(res, err.message);
        }
    }
};
