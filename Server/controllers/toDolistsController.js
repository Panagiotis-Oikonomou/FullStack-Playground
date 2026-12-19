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

exports.addNewList = async (req, res) => {
    try {
        const sql = "INSERT INTO to_do_lists (userid, listname, listtype) VALUES (?, ?, ?)";
        const {name, type} = req.body;
        const [rows] = await db.execute(sql, [req.userid, name, type]);
        return res.status(200).json({listid: rows.insertId});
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

exports.getListItems = async (req, res) => {
    try {
        const listSql = "SELECT 1 FROM to_do_lists WHERE listid = ? AND userid = ? AND listname = ? AND listtype = ?";
        const sql = "SELECT * FROM list_items WHERE listid = ?";
        const {name, listid} = req.params;
        let {type} = req.params;
        type = type === "true" ? true : false;

        const [list] = await db.execute(listSql, [listid, req.userid, name, type]);
        if(list.length > 0){
            const [rows] = await db.execute(sql, [listid]);
            return res.status(200).json(rows);
        }

        return res.sendStatus(400);
    } catch (error) {
        console.log(error);
    }
}