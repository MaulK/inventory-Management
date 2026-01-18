const { StockTransaction, Product, User } = require('../models');
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');

/**
 * @route   GET /api/v1/stock-transactions
 * @desc    Get stock transaction history with filtering
 * @access  Private
 */
const getStockTransactions = async (req, res, next) => {
    try {
        const {
            page = 1,
            limit = 50,
            productId,
            transactionType,
            startDate,
            endDate
        } = req.query;

        const offset = (page - 1) * limit;
        const where = {};

        // Filter by product
        if (productId) {
            where.productId = productId;
        }

        // Filter by transaction type
        if (transactionType) {
            where.transactionType = transactionType;
        }

        // Filter by date range
        if (startDate || endDate) {
            where.createdAt = {};
            if (startDate) {
                where.createdAt[Op.gte] = new Date(startDate);
            }
            if (endDate) {
                where.createdAt[Op.lte] = new Date(endDate);
            }
        }

        const { count, rows: transactions } = await StockTransaction.findAndCountAll({
            where,
            include: [
                {
                    model: Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'firstName', 'lastName', 'email']
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: {
                transactions,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(count / limit),
                    totalItems: count
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   POST /api/v1/stock-transactions
 * @desc    Create stock transaction and update product quantity
 * @access  Private
 */
const createStockTransaction = async (req, res, next) => {
    const t = await sequelize.transaction();

    try {
        const { productId, transactionType, quantity, notes } = req.body;

        // Validate required fields
        if (!productId || !transactionType || !quantity) {
            await t.rollback();
            return res.status(400).json({
                success: false,
                error: {
                    code: 'MISSING_FIELDS',
                    message: 'Please provide productId, transactionType, and quantity'
                }
            });
        }

        // Validate transaction type
        if (!['IN', 'OUT', 'ADJUSTMENT'].includes(transactionType)) {
            await t.rollback();
            return res.status(400).json({
                success: false,
                error: {
                    code: 'INVALID_TRANSACTION_TYPE',
                    message: 'Transaction type must be IN, OUT, or ADJUSTMENT'
                }
            });
        }

        // Get product
        const product = await Product.findByPk(productId, { transaction: t });

        if (!product) {
            await t.rollback();
            return res.status(404).json({
                success: false,
                error: {
                    code: 'PRODUCT_NOT_FOUND',
                    message: 'Product not found'
                }
            });
        }

        const quantityBefore = product.quantity;
        let quantityAfter;

        // Calculate new quantity based on transaction type
        switch (transactionType) {
            case 'IN':
                quantityAfter = quantityBefore + Math.abs(quantity);
                break;
            case 'OUT':
                quantityAfter = quantityBefore - Math.abs(quantity);
                if (quantityAfter < 0) {
                    await t.rollback();
                    return res.status(400).json({
                        success: false,
                        error: {
                            code: 'INSUFFICIENT_STOCK',
                            message: `Insufficient stock. Available: ${quantityBefore}, Requested: ${Math.abs(quantity)}`
                        }
                    });
                }
                break;
            case 'ADJUSTMENT':
                quantityAfter = Math.abs(quantity);
                break;
        }

        // Create stock transaction
        const transaction = await StockTransaction.create({
            productId,
            userId: req.user.userId,
            transactionType,
            quantity: Math.abs(quantity),
            quantityBefore,
            quantityAfter,
            notes
        }, { transaction: t });

        // Update product quantity
        await product.update({ quantity: quantityAfter }, { transaction: t });

        await t.commit();

        // Fetch transaction with relations
        const transactionWithRelations = await StockTransaction.findByPk(transaction.id, {
            include: [
                {
                    model: Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'firstName', 'lastName']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Stock transaction recorded successfully',
            data: transactionWithRelations
        });
    } catch (error) {
        await t.rollback();
        next(error);
    }
};

/**
 * @route   GET /api/v1/stock-transactions/product/:productId
 * @desc    Get stock history for a specific product
 * @access  Private
 */
const getProductStockHistory = async (req, res, next) => {
    try {
        const { productId } = req.params;
        const { limit = 20 } = req.query;

        const product = await Product.findByPk(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'PRODUCT_NOT_FOUND',
                    message: 'Product not found'
                }
            });
        }

        const transactions = await StockTransaction.findAll({
            where: { productId },
            include: [{
                model: User,
                as: 'user',
                attributes: ['id', 'firstName', 'lastName']
            }],
            limit: parseInt(limit),
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: {
                product: {
                    id: product.id,
                    name: product.name,
                    sku: product.sku,
                    currentQuantity: product.quantity
                },
                transactions
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getStockTransactions,
    createStockTransaction,
    getProductStockHistory
};
