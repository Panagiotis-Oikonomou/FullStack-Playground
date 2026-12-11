const jwt = require("jsonwebtoken");
const db = require("../config/db");
const { createAccessToken } = require("../helpFunctions/jwtManagement");

exports.handleRefreshToken = async (req, res) => {
    try {
        const cookies = req.cookies;

        if (!cookies?.jwt) return res.sendStatus(401);
        const refreshToken = cookies.jwt;
        const dataSql = "SELECT * FROM refresh_tokens WHERE refresh_token = ?";

        const [user] = await db.execute(dataSql, [refreshToken]);

        if (user.length === 0) return res.sendStatus(403);

        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
            if(err || user[0].userid !== decoded.userid) return res.sendStatus(403);
            const accessToken = createAccessToken(decoded.userid, decoded.username);
            res.json({accessToken});
        });

    } catch (error) {
        console.log(error);
    }
}