const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false,
  }
);

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Kết nối thành công tới PostgreSQL bằng Sequelize!');
  } catch (error) {
    console.error('❌ Lỗi kết nối tới PostgreSQL:', error);
  }
};

testConnection();

module.exports = sequelize;