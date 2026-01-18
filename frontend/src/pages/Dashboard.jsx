import { useEffect, useState } from 'react';
import { productService, categoryService, stockService } from '../services';
import { FiBox, FiTag, FiAlertTriangle, FiDollarSign } from 'react-icons/fi';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalCategories: 0,
        lowStockProducts: 0,
        totalValue: 0,
    });
    const [lowStockItems, setLowStockItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [productsRes, categoriesRes, lowStockRes] = await Promise.all([
                productService.getProducts({ limit: 1 }),
                categoryService.getCategories(),
                productService.getProducts({ lowStock: true, limit: 5 }),
            ]);

            const products = await productService.getProducts({ limit: 1000 });
            const totalValue = products.data.products.reduce(
                (sum, p) => sum + parseFloat(p.price) * p.quantity,
                0
            );

            setStats({
                totalProducts: productsRes.data.pagination.totalItems,
                totalCategories: categoriesRes.data.length,
                lowStockProducts: lowStockRes.data.pagination.totalItems,
                totalValue: totalValue,
            });

            setLowStockItems(lowStockRes.data.products);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            name: 'Total Products',
            value: stats.totalProducts,
            icon: FiBox,
            color: 'bg-blue-500',
        },
        {
            name: 'Categories',
            value: stats.totalCategories,
            icon: FiTag,
            color: 'bg-green-500',
        },
        {
            name: 'Low Stock Items',
            value: stats.lowStockProducts,
            icon: FiAlertTriangle,
            color: 'bg-yellow-500',
        },
        {
            name: 'Total Inventory Value',
            value: `$${stats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
            icon: FiDollarSign,
            color: 'bg-purple-500',
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="mt-1 text-sm text-gray-500">Overview of your inventory system</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.name}
                            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                                    <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                                <div className={`${stat.color} p-3 rounded-lg`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Low Stock Alert */}
            {lowStockItems.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center space-x-2 mb-4">
                        <FiAlertTriangle className="w-5 h-5 text-yellow-500" />
                        <h2 className="text-lg font-semibold text-gray-900">Low Stock Alert</h2>
                    </div>
                    <div className="space-y-3">
                        {lowStockItems.map((product) => (
                            <div
                                key={product.id}
                                className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{product.name}</p>
                                    <p className="text-sm text-gray-500">SKU: {product.sku}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-yellow-700">
                                        {product.quantity} {product.unit}
                                    </p>
                                    <p className="text-xs text-gray-500">Min: {product.minStockLevel}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
