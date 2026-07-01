const { AssetCategory } = require('../models');

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await AssetCategory.findAll({
      order: [['name', 'ASC']]
    });
    res.render('categories/index', { categories });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching categories');
  }
};

exports.getAddCategory = async (req, res) => {
  res.render('categories/add');
};

exports.addCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    await AssetCategory.create({
      name,
      description
    });
    
    res.redirect('/categories');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error adding category: ' + error.message);
  }
};