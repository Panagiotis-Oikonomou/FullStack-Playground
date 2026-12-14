const jwt = require("jsonwebtoken");
const db = require("../config/db");
const { createAccessToken } = require("../helpFunctions/jwtManagement");

exports.handleRefreshToken = async (req, res) => {
    try {
        const cookies = req.cookies;

        if (!cookies?.jwt) return res.sendStatus(401);
        const refreshToken = cookies.jwt;
        const dataSql = "SELECT rt.*, u.username FROM refresh_tokens rt JOIN users u ON u.userid=rt.userid WHERE refresh_token = ?";

        const [user] = await db.execute(dataSql, [refreshToken]);

        if (user.length === 0) return res.sendStatus(403);

        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
            if(err || user[0].userid !== decoded.userid) return res.sendStatus(403);
            const accessToken = createAccessToken(decoded.userid, decoded.username);
            res.json({accessToken, usr: user[0].username});
        });

    } catch (error) {
        console.log(error);
    }
}