const jwt = require("jsonwebtoken");
const db = require("../config/db");

const createAccessToken = (userid, username) => {
    return jwt.sign({ userid, username }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "10s" });
}

const createRefreshToken = (userid, username) => {
    return jwt.sign({ userid, username }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "15m" });
}

const showUsersRefreshTokens = async (userid) => {
    try {
        const dataSql = "SELECT * FROM refresh_tokens WHERE userid = ?";
        const [refreshTokens] = await db.execute(dataSql, [userid]);
        console.log(refreshTokens);
    } catch (error) {
        console.log(error);
    }
}

const storeRefreshToken = async (refreshToken, userid) => {
    try {
        const sql = "INSERT INTO refresh_tokens (userid, refresh_token, expires_at) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 1 HOUR))";

        await db.execute(sql, [userid, refreshToken]);
    } catch (error) {
        console.log(error);
    }
}

const deleteRefreshToken = async (refreshToken) => {
    try {
        const sql = "DELETE FROM refresh_tokens WHERE refresh_token = ?";
        await db.execute(sql, [refreshToken]);
    } catch (error) {
        console.log(error);
    }
}

const findRefreshToken = async (refreshToken) => {
    try {
        const dataSql = "SELECT rt.userid, u.username FROM refresh_tokens rt JOIN users u ON u.userid=rt.userid WHERE refresh_token = ?";
        const [user] = await db.execute(dataSql, [refreshToken]);
        return user.length > 0 ? user[0] : null;
    } catch (error) {
        console.log(error);
    }
}

const findHackedUser = async (userid) => {
    try {
        const sql = "SELECT * FROM refresh_tokens WHERE userid = ?";
        const [user] = await db.execute(sql, [userid]);
        return user.length > 0 ? user[0] : null;
    } catch (error) {
        console.log(error);
    }
}

const deleteAllRefreshTokens = async (userid) => {
    try {
        const sql = "DELETE FROM refresh_tokens WHERE userid = ?";
        await db.execute(sql, [userid]);
    } catch (error) {
        console.log(error);
    }
}

const clearCookie = (res) => {
    res.clearCookie("jwt", { httpOnly: true, sameSite: 'Lax', secure: false, maxAge: 24 * 60 * 60 * 1000 });
}

const sendCookie = (res, refreshToken) => {
    res.cookie("jwt", refreshToken, { httpOnly: true, sameSite: 'Lax', secure: false, maxAge: 24 * 60 * 60 * 1000 });
}

module.exports = {
    createAccessToken,
    createRefreshToken,
    showUsersRefreshTokens,
    storeRefreshToken,
    deleteRefreshToken,
    findRefreshToken,
    findHackedUser,
    deleteAllRefreshTokens,
    clearCookie,
    sendCookie
}