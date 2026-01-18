const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');
const StockTransaction = require('./StockTransaction');

// Define associations
Category.hasMany(Product, {
    foreignKey: 'categoryId',
    as: 'products'
});

Product.belongsTo(Category, {
    foreignKey: 'categoryId',
    as: 'category'
});

User.hasMany(StockTransaction, {
    foreignKey: 'userId',
    as: 'transactions'
});

StockTransaction.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

Product.hasMany(StockTransaction, {
    foreignKey: 'productId',
    as: 'transactions'
});

StockTransaction.belongsTo(Product, {
    foreignKey: 'productId',
    as: 'product'
});

module.exports = {
    User,
    Category,
    Product,
    StockTransaction
};
