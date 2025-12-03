const express = require('express');
const cors = require('cors');
const { sequelize, User, UserProfile } = require('./models');
const bcrypt = require('bcryptjs');

const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');
const medicalRecordRoutes = require('./routes/medicalRecords');
const vaccinationRecordRoutes = require('./routes/vaccinationRecords');
const notificationRoutes = require('./routes/notifications');
const adminRoutes = require('./routes/adminRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const studentRoutes = require('./routes/students');
const healthDeclarationRoutes = require('./routes/healthDeclarations');
const staffRoutes = require("./routes/staffRoutes");
const adminLogsRoutes = require("./routes/adminLogsRoutes");
const securityRoutes = require("./routes/securityRoutes");
const adminReportRoutes = require("./routes/adminReportRoutes");
const familyRoutes = require("./routes/familyRoutes");

require('dotenv').config();

const app = express();
app.use("/uploads", express.static("uploads"));
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());



// Sử dụng routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/medical-records', medicalRecordRoutes);
app.use('/api/vaccination-records', vaccinationRecordRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/health-declarations', healthDeclarationRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/admin/logs", adminLogsRoutes);
app.use("/api/admin/security", securityRoutes);
app.use("/api/admin/reports", adminReportRoutes);
app.use("/api/family", familyRoutes);



app.get('/api', (req, res) => {
  res.json({ message: "Chào mừng đến với API Hệ thống Sức khỏe Sinh viên!" });
});

const seedAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@health.system';
    const adminExists = await User.findOne({ where: { email: adminEmail } });

    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', salt);

      const adminUser = await User.create({
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
      });
      await UserProfile.create({
        user_id: adminUser.id,
        full_name: 'Quản Trị Viên',
      });
      console.log('✅ Tài khoản Admin mặc định đã được tạo.');
      console.log(`   - Email: ${adminEmail}`);
      console.log(`   - Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    }
  } catch (error) {
    console.error('❌ Lỗi khi tạo tài khoản Admin:', error);
  }
};


const startServer = async () => {
  try {
    await sequelize.sync({ alter: true })
    console.log('✅ Tất cả các models đã được đồng bộ thành công.');

    await seedAdmin(); 

    app.listen(PORT, () => {
      console.log(`✅ Backend server đang chạy tại http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Không thể khởi động server:', error);
  }
};

startServer();