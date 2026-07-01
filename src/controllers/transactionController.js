const { Asset, Employee, AssetTransaction, AssetCategory, Branch } = require('../models');

exports.getIssueAsset = async (req, res) => {
  try {
    const assets = await Asset.findAll({
      where: {
        status: 'available',
        isScrapped: false
      },
      include: [AssetCategory, Branch]
    });
    
    const employees = await Employee.findAll({
      where: { isActive: true }
    });
    
    res.render('transactions/issue', { assets, employees });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading issue asset form');
  }
};

exports.issueAsset = async (req, res) => {
  try {
    const { assetId, employeeId, remarks } = req.body;
    
    const asset = await Asset.findByPk(assetId);
    if (!asset) {
      return res.status(404).send('Asset not found');
    }
    
    await asset.update({
      status: 'issued'
    });
    
    await AssetTransaction.create({
      assetId: parseInt(assetId),
      employeeId: parseInt(employeeId),
      transactionType: 'issue',
      transactionDate: new Date(),
      remarks
    });
    
    res.redirect('/transactions/issue');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error issuing asset: ' + error.message);
  }
};

exports.getReturnAsset = async (req, res) => {
  try {
    const assets = await Asset.findAll({
      where: {
        status: 'issued',
        isScrapped: false
      },
      include: [AssetCategory, Branch, Employee]
    });
    
    res.render('transactions/return', { assets });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading return asset form');
  }
};

exports.returnAsset = async (req, res) => {
  try {
    const { assetId, reason, remarks } = req.body;
    
    const asset = await Asset.findByPk(assetId);
    if (!asset) {
      return res.status(404).send('Asset not found');
    }
    
    const lastTransaction = await AssetTransaction.findOne({
      where: {
        assetId: parseInt(assetId),
        transactionType: 'issue'
      },
      order: [['createdAt', 'DESC']]
    });
    
    await asset.update({
      status: 'available'
    });
    
    await AssetTransaction.create({
      assetId: parseInt(assetId),
      employeeId: lastTransaction ? lastTransaction.employeeId : null,
      transactionType: 'return',
      transactionDate: new Date(),
      reason,
      remarks
    });
    
    res.redirect('/transactions/return');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error returning asset: ' + error.message);
  }
};

exports.getScrapAsset = async (req, res) => {
  try {
    const assets = await Asset.findAll({
      where: {
        isScrapped: false
      },
      include: [AssetCategory, Branch]
    });
    
    res.render('transactions/scrap', { assets });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading scrap asset form');
  }
};

exports.scrapAsset = async (req, res) => {
  try {
    const { assetId, reason, remarks } = req.body;
    
    const asset = await Asset.findByPk(assetId);
    if (!asset) {
      return res.status(404).send('Asset not found');
    }
    
    const lastTransaction = await AssetTransaction.findOne({
      where: { assetId: parseInt(assetId) },
      order: [['createdAt', 'DESC']]
    });
    
    await asset.update({
      status: 'scrapped',
      isScrapped: true
    });
    
    await AssetTransaction.create({
      assetId: parseInt(assetId),
      employeeId: lastTransaction ? lastTransaction.employeeId : null,
      transactionType: 'scrap',
      transactionDate: new Date(),
      reason,
      remarks
    });
    
    res.redirect('/transactions/scrap');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error scrapping asset: ' + error.message);
  }
};