const sequelize = require('../config/database');

// Import models
const Employee = require('./employee');
const Asset = require('./asset');
const AssetCategory = require('./assetCategory');
const AssetTransaction = require('./assetTransaction');
const Branch = require('./branch');

// Define associations
Employee.hasMany(AssetTransaction, { foreignKey: 'employeeId' });
AssetTransaction.belongsTo(Employee, { foreignKey: 'employeeId' });

Asset.hasMany(AssetTransaction, { foreignKey: 'assetId' });
AssetTransaction.belongsTo(Asset, { foreignKey: 'assetId' });

AssetCategory.hasMany(Asset, { foreignKey: 'categoryId' });
Asset.belongsTo(AssetCategory, { foreignKey: 'categoryId' });

Branch.hasMany(Asset, { foreignKey: 'branchId' });
Asset.belongsTo(Branch, { foreignKey: 'branchId' });

Branch.hasMany(Employee, { foreignKey: 'branchId' });
Employee.belongsTo(Branch, { foreignKey: 'branchId' });

module.exports = {
  sequelize,
  Employee,
  Asset,
  AssetCategory,
  AssetTransaction,
  Branch
};