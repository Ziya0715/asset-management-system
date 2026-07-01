const { Asset, AssetCategory, Branch } = require('../models');
const { Op } = require('sequelize');

exports.getAllAssets = async (req, res) => {
  try {
    const { category, search } = req.query;
    const whereClause = {};
    
    if (category) {
      whereClause.categoryId = parseInt(category);
    }
    
    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { make: { [Op.iLike]: `%${search}%` } },
        { model: { [Op.iLike]: `%${search}%` } },
        { serialNumber: { [Op.iLike]: `%${search}%` } },
        { assetId: { [Op.iLike]: `%${search}%` } }
      ];
    }
    
    whereClause.isScrapped = false;
    
    const assets = await Asset.findAll({
      where: whereClause,
      include: [AssetCategory, Branch],
      order: [['createdAt', 'DESC']]
    });
    
    const categories = await AssetCategory.findAll();
    
    res.render('assets/index', { assets, categories, category, search });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching assets');
  }
};

exports.getAddAsset = async (req, res) => {
  try {
    const categories = await AssetCategory.findAll();
    const branches = await Branch.findAll();
    res.render('assets/add', { categories, branches });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading add asset form');
  }
};

exports.addAsset = async (req, res) => {
  try {
    const { assetId, serialNumber, name, make, model, categoryId, branchId, purchaseDate, purchasePrice, currentValue } = req.body;
    
    await Asset.create({
      assetId,
      serialNumber,
      name,
      make,
      model,
      categoryId: parseInt(categoryId),
      branchId: parseInt(branchId),
      purchaseDate: purchaseDate ? new Date(purchaseDate) : new Date(),
      purchasePrice: parseFloat(purchasePrice) || 0,
      currentValue: parseFloat(currentValue) || 0,
      status: 'available',
      isScrapped: false
    });
    
    res.redirect('/assets');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error adding asset: ' + error.message);
  }
};

exports.getEditAsset = async (req, res) => {
  try {
    const { id } = req.params;
    const asset = await Asset.findByPk(id);
    const categories = await AssetCategory.findAll();
    const branches = await Branch.findAll();
    
    if (!asset) {
      return res.status(404).send('Asset not found');
    }
    
    res.render('assets/edit', { asset, categories, branches });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading edit asset form');
  }
};

exports.editAsset = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, make, model, categoryId, branchId, purchaseDate, purchasePrice, currentValue, status } = req.body;
    
    const asset = await Asset.findByPk(id);
    if (!asset) {
      return res.status(404).send('Asset not found');
    }
    
    await asset.update({
      name,
      make,
      model,
      categoryId: parseInt(categoryId),
      branchId: parseInt(branchId),
      purchaseDate: purchaseDate ? new Date(purchaseDate) : asset.purchaseDate,
      purchasePrice: parseFloat(purchasePrice) || 0,
      currentValue: parseFloat(currentValue) || 0,
      status
    });
    
    res.redirect('/assets');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error updating asset: ' + error.message);
  }
};