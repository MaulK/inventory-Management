const express = require('express');
const router = express.Router();
const {
    getStockTransactions,
    createStockTransaction,
    getProductStockHistory
} = require('../controllers/stockController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

router.route('/')
    .get(getStockTransactions)
    .post(createStockTransaction);

router.get('/product/:productId', getProductStockHistory);

module.exports = router;
