const { Product, Category } = require('../models');
const { Op } = require('sequelize');

/**
 * @route   GET /api/v1/products
 * @desc    Get all products with filtering and pagination
 * @access  Private
 */
const getProducts = async (req, res, next) => {
    try {
        const {
            page = 1,
            limit = 20,
            category,
            search,
            lowStock,
            sortBy = 'createdAt',
            order = 'desc'
        } = req.query;

        const offset = (page - 1) * limit;
        const where = { isActive: true };

        // Filter by category
        if (category) {
            where.categoryId = category;
        }

        // Search by name or SKU
        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { sku: { [Op.iLike]: `%${search}%` } }
            ];
        }

        // Filter low stock products
        if (lowStock === 'true') {
            where[Op.and] = [
                { quantity: { [Op.lte]: sequelize.col('min_stock_level') } }
            ];
        }

        const { count, rows: products } = await Product.findAndCountAll({
            where,
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'name', 'color']
            }],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [[sortBy, order.toUpperCase()]]
        });

        res.status(200).json({
            success: true,
            data: {
                products,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(count / limit),
                    totalItems: count,
                    itemsPerPage: parseInt(limit)
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   GET /api/v1/products/:id
 * @desc    Get single product by ID
 * @access  Private
 */
const getProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'name', 'color']
            }]
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'PRODUCT_NOT_FOUND',
                    message: 'Product not found'
                }
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   POST /api/v1/products
 * @desc    Create new product
 * @access  Private
 */
const createProduct = async (req, res, next) => {
    try {
        const {
            sku,
            name,
            description,
            categoryId,
            price,
            quantity,
            minStockLevel,
            unit,
            imageUrl
        } = req.body;

        // Validate required fields
        if (!sku || !name || price === undefined) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'MISSING_FIELDS',
                    message: 'Please provide sku, name, and price'
                }
            });
        }

        const product = await Product.create({
            sku,
            name,
            description,
            categoryId,
            price,
            quantity: quantity || 0,
            minStockLevel: minStockLevel || 10,
            unit: unit || 'pcs',
            imageUrl
        });

        // Fetch product with category
        const productWithCategory = await Product.findByPk(product.id, {
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'name', 'color']
            }]
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: productWithCategory
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   PUT /api/v1/products/:id
 * @desc    Update product
 * @access  Private
 */
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'PRODUCT_NOT_FOUND',
                    message: 'Product not found'
                }
            });
        }

        const {
            sku,
            name,
            description,
            categoryId,
            price,
            quantity,
            minStockLevel,
            unit,
            imageUrl,
            isActive
        } = req.body;

        await product.update({
            ...(sku && { sku }),
            ...(name && { name }),
            ...(description !== undefined && { description }),
            ...(categoryId !== undefined && { categoryId }),
            ...(price !== undefined && { price }),
            ...(quantity !== undefined && { quantity }),
            ...(minStockLevel !== undefined && { minStockLevel }),
            ...(unit && { unit }),
            ...(imageUrl !== undefined && { imageUrl }),
            ...(isActive !== undefined && { isActive })
        });

        // Fetch updated product with category
        const updatedProduct = await Product.findByPk(product.id, {
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'name', 'color']
            }]
        });

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: updatedProduct
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   DELETE /api/v1/products/:id
 * @desc    Delete product (soft delete)
 * @access  Private
 */
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'PRODUCT_NOT_FOUND',
                    message: 'Product not found'
                }
            });
        }

        // Soft delete by setting isActive to false
        await product.update({ isActive: false });

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
};
