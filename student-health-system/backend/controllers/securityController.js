
const { TokenBlocklist } = require("../models");

exports.getRevokedTokens = async (req, res) => {
  try {
    const tokens = await TokenBlocklist.findAll({ order: [["createdAt", "DESC"]] });
    res.json(tokens);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

exports.revokeToken = async (req, res) => {
  try {
    const { token } = req.body;
    await TokenBlocklist.create({ token });
    res.json({ message: "✅ Token đã bị thu hồi" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
