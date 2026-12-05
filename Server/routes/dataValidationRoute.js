const express = require("express");
const router = express.Router();
const dataVal = require("../controllers/dataValidationController");

router.get("/username", dataVal.checkUsername);

module.exports = router;