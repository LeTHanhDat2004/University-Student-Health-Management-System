const { User, UserProfile, sequelize, AdminLog } = require('../models');
const bcrypt = require('bcryptjs');


exports.createUser = async (req, res) => {
  const { email, password, role, fullName, linkedStudentId } = req.body;
  if (!['staff', 'family', 'student'].includes(role)) {
    return res.status(400).json({ message: 'Vai trò không hợp lệ.' });
  }

  const t = await sequelize.transaction();
  try {
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      await t.rollback();
      return res.status(400).json({ message: 'Email đã tồn tại.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({ email, password: hashedPassword, role }, { transaction: t });

    await UserProfile.create({
      user_id: newUser.id,
      full_name: fullName,
      linked_student_id: role === 'family' ? linkedStudentId : null
    }, { transaction: t });
    
    await AdminLog.create(
      {
        admin_id: req.user.id,
        action_type: "CREATE_USER",
        target_type: "User",
        target_id: newUser.id,
        note: `Tạo tài khoản mới (${role}) - ${email}`,
      },
      { transaction: t }
    );

    await t.commit();
    res.status(201).json({ message: 'Tạo người dùng thành công', userId: newUser.id });
  } catch (error) {
    await t.rollback();
    console.error("❌ Lỗi tạo người dùng:", error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};



exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            include: [UserProfile]
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server' });
    }
};

exports.deleteUser = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const user = await User.findByPk(req.params.id, { transaction: t });
    if (!user) {
      await t.rollback();
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }

    if (user.role === 'admin') {
      await t.rollback();
      return res.status(400).json({ message: 'Không thể xóa tài khoản Admin' });
    }

    const deletedEmail = user.email;
    await user.destroy({ transaction: t });

    // 📝 Ghi nhật ký hành động admin
    await AdminLog.create(
      {
        admin_id: req.user.id,
        action_type: "DELETE_USER",
        target_type: "User",
        target_id: req.params.id,
        note: `Đã xóa tài khoản ${deletedEmail}`,
      },
      { transaction: t }
    );

    await t.commit();
    res.json({ message: '🗑️ Xóa người dùng thành công' });
  } catch (error) {
    await t.rollback();
    console.error("❌ Lỗi xóa người dùng:", error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};