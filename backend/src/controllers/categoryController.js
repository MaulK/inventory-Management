const { Category, Product } = require('../models');
const { sequelize } = require('../config/database');

/**
 * @route   GET /api/v1/categories
 * @desc    Get all categories with product count
 * @access  Private
 */
const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.findAll({
            attributes: {
                include: [
                    [
                        sequelize.literal(`(
              SELECT COUNT(*)
              FROM products
              WHERE products.category_id = "Category"."id"
              AND products.is_active = true
            )`),
                        'productCount'
                    ]
                ]
            },
            order: [['name', 'ASC']]
        });

        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   GET /api/v1/categories/:id
 * @desc    Get single category by ID
 * @access  Private
 */
const getCategory = async (req, res, next) => {
    try {
        const category = await Category.findByPk(req.params.id, {
            include: [{
                model: Product,
                as: 'products',
                where: { isActive: true },
                required: false
            }]
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'CATEGORY_NOT_FOUND',
                    message: 'Category not found'
                }
            });
        }

        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   POST /api/v1/categories
 * @desc    Create new category
 * @access  Private
 */
const createCategory = async (req, res, next) => {
    try {
        const { name, description, color } = req.body;

        // Validate required fields
        if (!name) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'MISSING_FIELDS',
                    message: 'Please provide category name'
                }
            });
        }

        const category = await Category.create({
            name,
            description,
            color: color || '#3B82F6'
        });

        res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: category
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   PUT /api/v1/categories/:id
 * @desc    Update category
 * @access  Private
 */
const updateCategory = async (req, res, next) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'CATEGORY_NOT_FOUND',
                    message: 'Category not found'
                }
            });
        }

        const { name, description, color } = req.body;

        await category.update({
            ...(name && { name }),
            ...(description !== undefined && { description }),
            ...(color && { color })
        });

        res.status(200).json({
            success: true,
            message: 'Category updated successfully',
            data: category
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @route   DELETE /api/v1/categories/:id
 * @desc    Delete category
 * @access  Private
 */
const deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'CATEGORY_NOT_FOUND',
                    message: 'Category not found'
                }
            });
        }

        // Check if category has products
        const productCount = await Product.count({
            where: { categoryId: req.params.id, isActive: true }
        });

        if (productCount > 0) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'CATEGORY_HAS_PRODUCTS',
                    message: `Cannot delete category with ${productCount} active products`
                }
            });
        }

        await category.destroy();

        res.status(200).json({
            success: true,
            message: 'Category deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory
};
