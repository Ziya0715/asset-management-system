const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Asset = sequelize.define('Asset', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  assetId: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false
  },
  serialNumber: {
    type: DataTypes.STRING(100),
    unique: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  make: {
    type: DataTypes.STRING(100)
  },
  model: {
    type: DataTypes.STRING(100)
  },
  categoryId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'AssetCategories',
      key: 'id'
    }
  },
  branchId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Branches',
      key: 'id'
    }
  },
  purchaseDate: {
    type: DataTypes.DATE
  },
  purchasePrice: {
    type: DataTypes.DECIMAL(10, 2)
  },
  currentValue: {
    type: DataTypes.DECIMAL(10, 2)
  },
  status: {
    type: DataTypes.ENUM('available', 'issued', 'scrapped'),
    defaultValue: 'available'
  },
  isScrapped: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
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
  tableName: 'Assets',
  timestamps: true
});

module.exports = Asset;