const jwtUtil = require("../utils/jwt");
const db = require("../database/db");
const logger = require("../utils/logger");

function authRequired(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
        return res.status(401).json({ status: "error", message: "Missing token" });
    }
    const token = auth.split(" ")[1];
    const payload = jwtUtil.verify(token);
    if (!payload) return res.status(401).json({ status: "error", message: "Invalid token" });

    db.get(`SELECT id, user_id, email, role FROM users WHERE user_id = ?`, [payload.user_id], (err, user) => {
        if (err) return res.status(500).json({ status: "error", message: err.message });
        if (!user) return res.status(401).json({ status: "error", message: "User not found" });

        req.user = { id: user.id, user_id: user.user_id, email: user.email, role: user.role };
        next();
    });
}

function requireRole(role) {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ status: "error", message: "Unauthorized" });
        if (req.user.role !== role) return res.status(403).json({ status: "error", message: "Forbidden" });
        next();
    };
}

module.exports = { authRequired, requireRole };
