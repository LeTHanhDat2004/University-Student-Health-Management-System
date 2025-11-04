const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const UserProfile = sequelize.define('UserProfile', {
  user_id: {
    type: DataTypes.UUID,
    primaryKey: true,
  },
  student_id: {
    type: DataTypes.STRING,
    unique: true,
  },
  full_name: {
    type: DataTypes.STRING,
  },
  date_of_birth: {
    type: DataTypes.DATEONLY, // Chỉ lưu ngày, không lưu giờ
  },
  gender: {
    type: DataTypes.STRING,
  },
  phone_number: {
    type: DataTypes.STRING,
  },
  blood_type: {
    type: DataTypes.STRING,
  },
  allergies: {
    type: DataTypes.TEXT,
  },
  medical_history: {
    type: DataTypes.TEXT,
  },linked_student_id: {
    type: DataTypes.UUID,
    allowNull: true, // chỉ dùng cho role = 'family'
    references: {
      model: 'users',
      key: 'id',
    },
  },
}, {
  tableName: 'user_profiles',
  timestamps: false,
});

module.exports = UserProfile;