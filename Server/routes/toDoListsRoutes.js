const express = require("express");
const router = express.Router();
const list = require("../controllers/toDolistsController");
const verifyJWT = require("../middleware/verifyJWT");

router.get("/", verifyJWT, list.getMyLists);
router.delete("/:listid", verifyJWT, list.deleteAList);

module.exports = router;