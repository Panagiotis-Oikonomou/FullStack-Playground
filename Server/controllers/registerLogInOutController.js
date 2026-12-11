const db = require("../config/db");
const bcrypt = require("bcrypt");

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
        const { username, password } = req.body;

        if (!username || !password) return res.status(400).json({ message: "Username and password are required" });

        const dataSql = "SELECT username, password FROM users WHERE username = ?";

        const [user] = await db.execute(dataSql, [username]);

        if (user.length === 0) return res.status(401).json({ message: "Username or password are incorrect" });

        const match = await bcrypt.compare(password, user[0].password);

        if (!match) return res.status(401).json({ message: "Username or password are incorrect" });

        return res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}