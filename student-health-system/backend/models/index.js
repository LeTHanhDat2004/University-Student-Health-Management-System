const sequelize = require('../config/db');
const User = require('./User');
const UserProfile = require('./UserProfile');
const Appointment = require('./Appointment');
const MedicalRecord = require('./MedicalRecord');
const VaccinationRecord = require('./VaccinationRecord');
const Notification = require('./Notification');
const TokenBlocklist = require('./TokenBlocklist');
const HealthDeclaration = require('./HealthDeclaration');
const AdminLog = require("./AdminLog");
const ChatMessage = require('./ChatMessage')(sequelize, require('sequelize').DataTypes);


// User (Student) -> UserProfile (One-to-One)
User.hasOne(UserProfile, { foreignKey: 'user_id', onDelete: 'CASCADE' });
UserProfile.belongsTo(User, { foreignKey: 'user_id' });

// User (Student) -> Appointments (One-to-Many)
User.hasMany(Appointment, { foreignKey: 'student_id', as: 'student_appointments' });
Appointment.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

// User (Staff) -> Appointments (One-to-Many)
User.hasMany(Appointment, { foreignKey: 'staff_id', as: 'staff_appointments' });
Appointment.belongsTo(User, { foreignKey: 'staff_id', as: 'staff' });

// User (Student) -> MedicalRecords (One-to-Many)
User.hasMany(MedicalRecord, { foreignKey: 'student_id', as: 'medical_records' });
MedicalRecord.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

// User (Staff) -> MedicalRecords (One-to-Many)
User.hasMany(MedicalRecord, { foreignKey: 'staff_id', as: 'created_medical_records' });
MedicalRecord.belongsTo(User, { foreignKey: 'staff_id', as: 'creator' });

// User (Student) -> VaccinationRecords (One-to-Many)
User.hasMany(VaccinationRecord, { foreignKey: 'student_id', as: 'vaccination_records' });
VaccinationRecord.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

// User -> Notifications (One-to-Many)
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id' });

// Appointment -> MedicalRecord (One-to-One)
Appointment.hasOne(MedicalRecord, { foreignKey: 'appointment_id', onDelete: 'SET NULL' });
MedicalRecord.belongsTo(Appointment, { foreignKey: 'appointment_id' });

// User (Student) -> HealthDeclaration (One-to-Many)
User.hasMany(HealthDeclaration, { foreignKey: 'student_id', as: 'health_declarations' });
HealthDeclaration.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

AdminLog.belongsTo(User, { foreignKey: "admin_id", as: "admin" });
User.hasMany(AdminLog, { foreignKey: "admin_id", as: "logs" });

User.hasMany(ChatMessage, { foreignKey: 'sender_id', as: 'sent_messages' });
User.hasMany(ChatMessage, { foreignKey: 'receiver_id', as: 'received_messages' });
ChatMessage.belongsTo(User, { foreignKey: 'sender_id', as: 'sender' });
ChatMessage.belongsTo(User, { foreignKey: 'receiver_id', as: 'receiver' });




module.exports = {
  sequelize,
  User,
  UserProfile,
  Appointment,
  MedicalRecord,
  VaccinationRecord,
  Notification,
  TokenBlocklist,
  HealthDeclaration,
  AdminLog, 
  ChatMessage,
};