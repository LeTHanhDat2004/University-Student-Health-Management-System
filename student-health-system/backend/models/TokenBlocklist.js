const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const TokenBlocklist = sequelize.define('TokenBlocklist', {
  token: {
    type: DataTypes.STRING(500),
    primaryKey: true,
  },
}, {
  tableName: 'token_blocklist',
  timestamps: true, 
});

module.exports = TokenBlocklist;