const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

router.get('/issue', transactionController.getIssueAsset);
router.post('/issue', transactionController.issueAsset);
router.get('/return', transactionController.getReturnAsset);
router.post('/return', transactionController.returnAsset);
router.get('/scrap', transactionController.getScrapAsset);
router.post('/scrap', transactionController.scrapAsset);

module.exports = router;