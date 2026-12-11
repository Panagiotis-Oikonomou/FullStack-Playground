const express = require("express");
const router = express.Router();
const rl = require("../controllers/refreshTokenController");

router.get("/", rl.handleRefreshToken);

module.exports = router;