const jwt = require("jsonwebtoken");
const logger = require("./logger");

const SECRET = process.env.JWT_SECRET || "change_this_secret_in_prod";
const EXPIRES_IN = "7d";

module.exports = {
    sign(payload) {
        return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
    },
    verify(token) {
        try {
            return jwt.verify(token, SECRET);
        } catch (e) {
            logger.warn("JWT verify failed: " + e.message);
            return null;
        }
    }
};
