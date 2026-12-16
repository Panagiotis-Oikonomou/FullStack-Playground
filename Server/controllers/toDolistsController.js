const db = require("../config/db");

exports.getMyLists = async (req, res) => {
    try {
        const sql = "SELECT * FROM to_do_lists WHERE userid = ?";
        const [rows] = await db.execute(sql, [req.userid]);
        return res.status(200).json(rows);
    } catch (error) {
        console.log(error);
    }
}