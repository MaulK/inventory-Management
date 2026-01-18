const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const StockTransaction = sequelize.define('StockTransaction', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'product_id',
        references: {
            model: 'products',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'user_id',
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    transactionType: {
        type: DataTypes.ENUM('IN', 'OUT', 'ADJUSTMENT'),
        allowNull: false,
        field: 'transaction_type',
        validate: {
            isIn: {
                args: [['IN', 'OUT', 'ADJUSTMENT']],
                msg: 'Transaction type must be IN, OUT, or ADJUSTMENT'
            }
        }
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notZero(value) {
                if (value === 0) {
                    throw new Error('Quantity cannot be zero');
                }
            }
        }
    },
    quantityBefore: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'quantity_before'
    },
    quantityAfter: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'quantity_after'
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'stock_transactions',
    timestamps: true,
    updatedAt: false // Stock transactions should not be updated
});

module.exports = StockTransaction;
