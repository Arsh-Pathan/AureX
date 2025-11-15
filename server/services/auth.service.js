const db = require("../database/db");
const bcrypt = require("bcrypt");
const logger = require("../utils/logger");
const { v4: uuidv4 } = require("uuid");
const jwtUtil = require("../utils/jwt");

module.exports = {
    register(email, password, role) {
        return new Promise((resolve, reject) => {
            const userId = `USR-${uuidv4()}`;
            const hash = bcrypt.hashSync(password, 10);
            db.run(
                `INSERT INTO users (user_id, email, password_hash, role) VALUES (?, ?, ?, ?)`,
                [userId, email, hash, role],
                function (err) {
                    if (err) {
                        logger.error("Auth Register Error: " + err.message);
                        return reject(err);
                    }
                    logger.info(`User created: ${userId} (${email})`);
                    resolve({ user_id: userId, email, role });
                }
            );
        });
    },

    async login(email, password) {
        return new Promise((resolve, reject) => {
            db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
                if (err) return reject(err);
                if (!user) return resolve(null);
                const ok = bcrypt.compareSync(password, user.password_hash);
                if (!ok) return resolve(null);

                const token = jwtUtil.sign({ user_id: user.user_id, role: user.role });
                logger.info(`Login success: ${email}`);
                resolve({ id: user.id, user_id: user.user_id, email: user.email, role: user.role, token });
            });
        });
    }
};
