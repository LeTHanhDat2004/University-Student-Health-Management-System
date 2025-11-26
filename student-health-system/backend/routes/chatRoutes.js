const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const chatController = require("../controllers/chatController");
const { protect, authorize } = require("../middleware/authMiddleware");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });
//  tất cả chat cần đăng nhập
router.use(protect);

// Lấy tin nhắn với 1 người cụ thể (student hoặc family)
router.get("/:receiverId", chatController.getMessages);

//  Gửi tin nhắn (text hoặc file)
router.post("/", upload.single("file"), chatController.sendMessage);

//  Đánh dấu đã đọc
router.put("/:messageId/read", chatController.markAsRead);

module.exports = router;
