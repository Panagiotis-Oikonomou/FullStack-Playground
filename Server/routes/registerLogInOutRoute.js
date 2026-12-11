const express = require("express");
const router = express.Router();
const rl = require("../controllers/registerLogInOutController");

router.post("/register", rl.register);
router.post("/login", rl.login);
router.get("/logout", rl.logout);

module.exports = router;