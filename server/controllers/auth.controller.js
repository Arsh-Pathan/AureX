const authService = require("../services/auth.service");
const logger = require("../utils/logger");
const response = require("../utils/response");

module.exports = {
    async register(req, res) {
        try {
            const { email, password, role } = req.body;
            if (!email || !password || !role) return response.error(res, "email,password,role required", 400);
            const result = await authService.register(email, password, role);
            return response.success(res, "User registered", result);
        } catch (err) {
            logger.error("Auth Register Controller: " + err.message);
            return response.error(res, err.message);
        }
    },

    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) return response.error(res, "email and password required", 400);
            const user = await authService.login(email, password);
            if (!user) return response.error(res, "Invalid credentials", 401);
            return response.success(res, "Login successful", user);
        } catch (err) {
            logger.error("Auth Login Controller: " + err.message);
            return response.error(res, err.message);
        }
    }
};
