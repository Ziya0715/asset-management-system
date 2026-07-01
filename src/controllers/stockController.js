const { Asset, AssetCategory, Branch } = require('../models');

exports.getStockView = async (req, res) => {
  try {
    const assets = await Asset.findAll({
      where: {
        status: 'available',
        isScrapped: false
      },
      include: [AssetCategory, Branch],
      order: [['branchId', 'ASC']]
    });
    
    const branchTotals = {};
    let totalValue = 0;
    let totalCount = 0;
    
    assets.forEach(asset => {
      const branchName = asset.Branch ? asset.Branch.name : 'Unassigned';
      if (!branchTotals[branchName]) {
        branchTotals[branchName] = {
          count: 0,
          value: 0
        };
      }
      branchTotals[branchName].count += 1;
      branchTotals[branchName].value += parseFloat(asset.currentValue || 0);
      totalValue += parseFloat(asset.currentValue || 0);
      totalCount += 1;
    });
    
    res.render('stock/index', { assets, branchTotals, totalValue, totalCount });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching stock view');
  }
};