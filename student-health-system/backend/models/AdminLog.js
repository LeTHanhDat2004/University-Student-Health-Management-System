
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const AdminLog = sequelize.define("AdminLog", {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  admin_id: { type: DataTypes.UUID, allowNull: false },
  action_type: { type: DataTypes.STRING, allowNull: false }, 
  target_type: { type: DataTypes.STRING },
  target_id: { type: DataTypes.UUID },
  note: { type: DataTypes.TEXT },
}, {
  tableName: "admin_logs",
  timestamps: true,
});

module.exports = AdminLog;
