const { Asset, AssetTransaction, Employee, AssetCategory, Branch } = require('../models');

exports.getAssetHistory = async (req, res) => {
  try {
    const { assetId } = req.query;
    let asset = null;
    let transactions = [];
    
    if (assetId) {
      asset = await Asset.findByPk(assetId, {
        include: [AssetCategory, Branch]
      });
      
      if (asset) {
        transactions = await AssetTransaction.findAll({
          where: { assetId: parseInt(asset.id) },
          include: [Employee],
          order: [['transactionDate', 'ASC']]
        });
      }
    }
    
    const assets = await Asset.findAll({
      where: { isScrapped: false },
      include: [AssetCategory, Branch],
      order: [['assetId', 'ASC']]
    });
    
    res.render('reports/history', { assets, asset, transactions, assetId });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching asset history');
  }
};