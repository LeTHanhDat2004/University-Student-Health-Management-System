const { Notification } = require('../models');

exports.getNotifications = async (req, res) => {
  try {
    const whereClause =
      req.user.role === "staff" || req.user.role === "admin"
        ? {}
        : { user_id: req.user.id };

    const notifications = await Notification.findAll({
      where: whereClause,
      order: [["createdAt", "DESC"]],
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const whereClause =
      req.user.role === "staff" || req.user.role === "admin"
        ? { id: req.params.id } // staff có thể đánh dấu bất kỳ thông báo nào
        : { id: req.params.id, user_id: req.user.id }; // sinh viên chỉ được phép đánh dấu của họ

    const notification = await Notification.findOne({ where: whereClause });

    if (!notification) {
      return res.status(404).json({ message: "Không tìm thấy thông báo" });
    }

    notification.is_read = true;
    await notification.save();

    res.json({ message: "✅ Đã đánh dấu đã đọc", notification });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};
