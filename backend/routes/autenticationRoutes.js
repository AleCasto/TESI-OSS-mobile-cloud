const express = require("express");
const router = express.Router();

const autenticationController = require("../controllers/autenticationController.js");

router.post("/registrazione", autenticationController.registrazione);

router.post("/login", autenticationController.login);

module.exports = router;