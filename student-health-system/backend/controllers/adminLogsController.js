const { AdminLog, User } = require("../models");

exports.getLogs = async (req, res) => {
  try {
    const logs = await AdminLog.findAll({
      include: [{ model: User, as: "admin", attributes: ["email"] }],
      order: [["createdAt", "DESC"]],
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
