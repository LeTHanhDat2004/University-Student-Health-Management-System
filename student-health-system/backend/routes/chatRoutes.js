const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");
const { protect, authorize } = require("../middleware/authMiddleware");

//  tất cả chat cần đăng nhập
router.use(protect);

// Lấy tin nhắn với 1 người cụ thể (student hoặc family)
router.get("/:receiverId", chatController.getMessages);

//  Gửi tin nhắn (text hoặc file)
router.post("/", chatController.sendMessage);

//  Đánh dấu đã đọc
router.put("/:messageId/read", chatController.markAsRead);

module.exports = router;
