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

exports.deleteAList = async (req, res) => {
    try {
        const sql = "DELETE FROM to_do_lists WHERE listid = ?";
        await db.execute(sql, [req.params.listid]);
        return res.sendStatus(204);
    } catch (error) {
        console.log(error);
    }
}