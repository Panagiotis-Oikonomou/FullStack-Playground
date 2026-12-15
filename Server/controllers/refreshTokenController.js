const jwt = require("jsonwebtoken");
const db = require("../config/db");
const { createAccessToken, clearCookie, findRefreshToken, findHackedUser, deleteRefreshToken, deleteAllRefreshTokens, createRefreshToken, storeRefreshToken, sendCookie } = require("../helpFunctions/jwtManagement");

exports.handleRefreshToken = async (req, res) => {
    try {
        const cookies = req.cookies;

        if (!cookies?.jwt) return res.sendStatus(401);
        const refreshToken = cookies.jwt;
        clearCookie(res);

        const user = await findRefreshToken(refreshToken);
        // Detected refresh token reuse
        if (!user) {
            jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, async (err, decoded) => {
                if (err) return res.sendStatus(403);
                console.log("attemted refresh");

                const hackedUser = await findHackedUser(decoded.userid);
                if (hackedUser) await deleteAllRefreshTokens(decoded.userid);
            });
            return res.sendStatus(403);
        }

        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, async  (err, decoded) => {
            if (err) {
                console.log("expired rerfresh token");
                await deleteRefreshToken(refreshToken);
                return res.sendStatus(403);
            }
            if (user.userid !== decoded.userid) return res.sendStatus(403);

            const accessToken = createAccessToken(decoded.userid, decoded.username);
            const newRefreshToken = createRefreshToken(decoded.userid, decoded.username);
            
            await deleteRefreshToken(refreshToken);
            await storeRefreshToken(newRefreshToken, decoded.userid);
            sendCookie(res, newRefreshToken);
            res.json({ accessToken, usr: user.username });
        });
    } catch (error) {
        console.log(error);
    }
}