const { ChatMessage, User } = require("../models");
const path = require("path");
const fs = require("fs");
const { Op } = require("sequelize");

exports.getMessages = async (req, res) => {
  try {
    const { receiverId } = req.params;

    const messages = await ChatMessage.findAll({
      where: {
        [Op.or]: [
          { sender_id: req.user.id, receiver_id: receiverId },
          { sender_id: receiverId, receiver_id: req.user.id },
        ],
      },
      include: [
        { model: User, as: "sender", attributes: ["id", "email", "role"] },
        { model: User, as: "receiver", attributes: ["id", "email", "role"] },
      ],
      order: [["createdAt", "ASC"]],
    });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Lỗi tải tin nhắn", error: err.message });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { receiver_id, content } = req.body;
    let file_url = null;

    if (req.file) {
      file_url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    const message = await ChatMessage.create({
      sender_id: req.user.id,
      receiver_id,
      content,
      file_url,
      is_read: false,
    });

    res.status(201).json({ message: "✅ Tin nhắn đã gửi", data: message });
  } catch (err) {
    res.status(500).json({ message: "Lỗi gửi tin nhắn", error: err.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { messageId } = req.params;
    const message = await ChatMessage.findByPk(messageId);
    if (!message) return res.status(404).json({ message: "Không tìm thấy tin nhắn" });

    message.is_read = true;
    await message.save();
    res.json({ message: "✅ Tin nhắn đã đánh dấu là đã đọc" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật trạng thái", error: err.message });
  }
};
