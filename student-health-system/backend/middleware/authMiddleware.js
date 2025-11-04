const jwt = require('jsonwebtoken');
const { User, TokenBlocklist } = require('../models');

exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const isBlocked = await TokenBlocklist.findOne({ where: { token } });
        if (isBlocked) {
            return res.status(401).json({ message: 'Token đã bị vô hiệu hóa (đã đăng xuất)' });
        }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);


      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] },
      });

      if (!req.user) {
        return res.status(401).json({ message: 'Người dùng không tồn tại' });
      }

      next();
    } catch (error) {
      console.error("❌ JWT verify error:", error.message);
      return res.status(401).json({ message: 'Token không hợp lệ hoặc đã hết hạn' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Chưa đăng nhập, không có token' });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `Vai trò '${req.user.role}' không có quyền truy cập vào tài nguyên này` });
    }
    next();
  };
};