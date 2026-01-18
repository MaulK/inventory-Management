import api from './api';

export const productService = {
    // Get all products
    getProducts: async (params = {}) => {
        const response = await api.get('/products', { params });
        return response.data;
    },

    // Get single product
    getProduct: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    // Create product
    createProduct: async (productData) => {
        const response = await api.post('/products', productData);
        return response.data;
    },

    // Update product
    updateProduct: async (id, productData) => {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    // Delete product
    deleteProduct: async (id) => {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    },
};

export const categoryService = {
    // Get all categories
    getCategories: async () => {
        const response = await api.get('/categories');
        return response.data;
    },

    // Create category
    createCategory: async (categoryData) => {
        const response = await api.post('/categories', categoryData);
        return response.data;
    },

    // Update category
    updateCategory: async (id, categoryData) => {
        const response = await api.put(`/categories/${id}`, categoryData);
        return response.data;
    },

    // Delete category
    deleteCategory: async (id) => {
        const response = await api.delete(`/categories/${id}`);
        return response.data;
    },
};

export const stockService = {
    // Get stock transactions
    getTransactions: async (params = {}) => {
        const response = await api.get('/stock-transactions', { params });
        return response.data;
    },

    // Create stock transaction
    createTransaction: async (transactionData) => {
        const response = await api.post('/stock-transactions', transactionData);
        return response.data;
    },

    // Get product stock history
    getProductHistory: async (productId, limit = 20) => {
        const response = await api.get(`/stock-transactions/product/${productId}`, {
            params: { limit },
        });
        return response.data;
    },
};
