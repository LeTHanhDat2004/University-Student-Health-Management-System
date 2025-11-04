const { User, UserProfile, TokenBlocklist, sequelize } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Token hết hạn sau 30 ngày
  });
};

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password, fullName, studentId } = req.body;
  const t = await sequelize.transaction();

  try {
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      await t.rollback();
      return res.status(400).json({ message: 'Email đã tồn tại.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      email,
      password: hashedPassword,
      role: 'student',
    }, { transaction: t });

    await UserProfile.create({
      user_id: newUser.id,
      full_name: fullName,
      student_id: studentId,
    }, { transaction: t });

    await t.commit();

    res.status(201).json({
      message: 'Tạo tài khoản thành công!',
      userId: newUser.id,
    });

  } catch (error) {
    await t.rollback();
    console.error("LỖI KHI ĐĂNG KÝ:", error);
    res.status(500).json({ message: 'Lỗi server, vui lòng thử lại.' });
  }
};

exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    // Tìm user theo email
    const user = await User.findOne({ where: { email } });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        message: 'Đăng nhập thành công!',
        token: generateToken(user.id),
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      });
    } else {
      res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.logout = async (req, res) => {
    try {
        const token = req.headers.authorization.split(' ')[1];
        await TokenBlocklist.create({ token });
        res.json({ message: 'Đăng xuất thành công' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
};

exports.getMe = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Không xác thực được người dùng. Vui lòng đăng nhập lại." });
    }

    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
      include: [
        {
          model: UserProfile,
          attributes: [
            "full_name",
            "student_id",
            "date_of_birth",
            "gender",
            "phone_number",
            "blood_type",
            "allergies",
            "medical_history",
            "linked_student_id"
          ]
        }
      ]
    });

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    res.json(user);
  } catch (error) {
    console.error("❌ Lỗi trong getMe:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};
