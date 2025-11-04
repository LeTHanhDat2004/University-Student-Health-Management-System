const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const adminLogsController = require("../controllers/adminLogsController");

router.get("/", protect, authorize("admin"), adminLogsController.getLogs);

module.exports = router;
