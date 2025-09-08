const express = require("express");
const multer = require("multer");
const router = express.Router();
const sendMail = require("../middleware/mailMiddleware");

const upload = multer({ storage: multer.memoryStorage() });

// If file upload included
router.post("/send-mail", upload.single("attachment"), sendMail);

module.exports = router;
