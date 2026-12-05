const db = require("../config/db");

exports.checkUsername = async (req, res) => {
    try {
        const {username} = req.query;
        const sql = "SELECT 1 FROM users WHERE username = ?";

        const [row] = await db.execute(sql, [username]);

        return res.status(200).json({exists: row.length > 0});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Server error"});
    }
}