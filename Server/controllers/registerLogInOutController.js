const db = require("../config/db");
const bcrypt = require("bcrypt");
const { createAccessToken, createRefreshToken, storeRefreshToken, sendCookie, clearCookie, deleteRefreshToken, findRefreshToken, deleteAllRefreshTokens } = require("../helpFunctions/jwtManagement");

exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) return res.status(400).json({ message: "Username and password are required" });

        const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.execute(sql, [username, hashedPassword]);

        return res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

exports.login = async (req, res) => {
    try {
        const cookies = req.cookies;
        console.log(`cookie available at login: ${JSON.stringify(cookies)}`)
        const { username, password } = req.body;

        if (!username || !password) return res.status(400).json({ message: "Username and password are required" });

        const dataSql = "SELECT * FROM users WHERE username = ?";
        const [user] = await db.execute(dataSql, [username]);

        if (user.length === 0) return res.status(401).json({ message: "Username or password are incorrect" });

        const match = await bcrypt.compare(password, user[0].password);

        if (!match) return res.status(401).json({ message: "Username or password are incorrect" });

        const accessToken = createAccessToken(user[0].userid, user[0].username);
        const refreshToken = createRefreshToken(user[0].userid, user[0].username);

        if (cookies?.jwt) {
            const rt = cookies.jwt;
            const foundUser = await findRefreshToken(rt);
            if(!foundUser) await deleteAllRefreshTokens(user[0].userid)

            else await deleteRefreshToken(cookies.jwt);
            clearCookie(res);
        }

        await storeRefreshToken(refreshToken, user[0].userid);
        sendCookie(res, refreshToken);
        return res.status(201).json({ accessToken });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

exports.logout = async (req, res) => {
    try {
        const cookies = req.cookies;
        if (!cookies?.jwt) return res.sendStatus(204);
        const refreshToken = cookies.jwt;

        const user = await findRefreshToken(refreshToken);
        if (!user) {
            clearCookie(res);
            return res.sendStatus(204);
        }

        await deleteRefreshToken(refreshToken);
        clearCookie(res);
        res.sendStatus(204);
    } catch (error) {
        console.log(error);
    }
}