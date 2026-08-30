//IMPORT DEPENDENCIES
const express = require("express");
const router = express.Router();
const aiCtrl = require("../controllers/ai-controller")

//CHAT ROUTE
router.post("/chat", aiCtrl.chat);

module.exports = router;