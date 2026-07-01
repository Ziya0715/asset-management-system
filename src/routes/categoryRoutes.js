const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/', categoryController.getAllCategories);
router.get('/add', categoryController.getAddCategory);
router.post('/add', categoryController.addCategory);

module.exports = router;