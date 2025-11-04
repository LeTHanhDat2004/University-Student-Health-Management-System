const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const securityController = require("../controllers/securityController");

router.get("/revoked-tokens", protect, authorize("admin"), securityController.getRevokedTokens);
router.post("/revoke", protect, authorize("admin"), securityController.revokeToken);

module.exports = router;
