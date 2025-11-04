const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const adminReportController = require("../controllers/adminReportController");

router.get("/stats", protect, authorize("admin"), adminReportController.getSystemStats);

module.exports = router;
