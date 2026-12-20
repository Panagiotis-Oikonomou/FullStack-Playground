const express = require("express");
const router = express.Router();
const list = require("../controllers/toDolistsController");
const verifyJWT = require("../middleware/verifyJWT");

router.get("/", verifyJWT, list.getMyLists);
router.post("/", verifyJWT, list.addNewList);
router.delete("/:listid", verifyJWT, list.deleteAList);

router.get("/list/:type/:name/:listid", verifyJWT, list.getListItems);
router.post("/list/:listid", verifyJWT, list.addListItems);

module.exports = router;