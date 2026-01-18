const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Category = sequelize.define('Category', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: {
                msg: 'Category name cannot be empty'
            }
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    color: {
        type: DataTypes.STRING(7),
        defaultValue: '#3B82F6',
        validate: {
            is: {
                args: /^#[0-9A-F]{6}$/i,
                msg: 'Color must be a valid hex color code'
            }
        }
    }
}, {
    tableName: 'categories',
    timestamps: true
});

module.exports = Category;
