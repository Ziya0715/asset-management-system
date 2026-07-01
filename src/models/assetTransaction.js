const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AssetTransaction = sequelize.define('AssetTransaction', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  assetId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Assets',
      key: 'id'
    },
    allowNull: false
  },
  employeeId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Employees',
      key: 'id'
    }
  },
  transactionType: {
    type: DataTypes.ENUM('issue', 'return', 'scrap'),
    allowNull: false
  },
  transactionDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  reason: {
    type: DataTypes.TEXT
  },
  remarks: {
    type: DataTypes.TEXT
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'AssetTransactions',
  timestamps: true
});

module.exports = AssetTransaction;