# SME Inventory Management System

A modern, full-stack inventory management system built for small and medium enterprises. Features include product management, category organization, stock tracking, and JWT-based authentication.

![Status](https://img.shields.io/badge/status-ready-brightgreen)
![Backend](https://img.shields.io/badge/backend-Node.js%20%2B%20Express-green)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20Vite-blue)
![Database](https://img.shields.io/badge/database-PostgreSQL-blue)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL 15+
- npm or yarn

### Installation

1. **Clone the repository** (if using Git)
   ```bash
   git clone <repository-url>
   cd inventory-Management
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create PostgreSQL database
   createdb inventory_db
   
   # Configure .env file (already created with defaults)
   # Edit if needed: DB credentials, JWT secret, etc.
   
   # Start backend server
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   
   # Start frontend development server
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

4. **Access the Application**
   - Open browser to `http://localhost:5173`
   - Register a new account
   - Start managing your inventory!

## ✨ Features

### 🔐 Authentication
- Secure JWT-based authentication
- User registration and login
- Password hashing with bcrypt
- Protected routes
- Auto-logout on token expiration

### 📦 Product Management
- Full CRUD operations
- Search by name or SKU
- Filter by category
- Low stock detection and alerts
- Pagination support
- Soft delete functionality

### 🏷️ Category Management
- Create and manage product categories
- Color-coded categories
- Product count tracking
- Prevent deletion of categories with products

### 📊 Stock Tracking
- Three transaction types: IN, OUT, ADJUSTMENT
- Automatic product quantity updates
- Transaction history with audit trail
- Insufficient stock validation
- User attribution for all transactions

### 📈 Dashboard
- Real-time statistics
- Total products and categories
- Low stock alerts
- Total inventory value calculation

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **React Query** - Data fetching
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **React Icons** - Icons

## 📁 Project Structure

```
inventory-Management/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth & error handling
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Helper functions
│   │   └── server.js       # Main server file
│   ├── .env                # Environment variables
│   └── package.json
│
└── frontend/               # React frontend
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── context/        # React context
    │   ├── pages/          # Page components
    │   ├── services/       # API services
    │   ├── App.jsx         # Main app component
    │   └── main.jsx        # Entry point
    ├── .env                # Environment variables
    └── package.json
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (protected)

#### Products
- `GET /products` - List products (with filters)
- `POST /products` - Create product (protected)
- `PUT /products/:id` - Update product (protected)
- `DELETE /products/:id` - Delete product (protected)

#### Categories
- `GET /categories` - List categories
- `POST /categories` - Create category (protected)
- `PUT /categories/:id` - Update category (protected)
- `DELETE /categories/:id` - Delete category (protected)

#### Stock Transactions
- `GET /stock-transactions` - List transactions (protected)
- `POST /stock-transactions` - Create transaction (protected)

For detailed API documentation, see [Backend README](backend/README.md)

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Manual Testing
1. Register a new user
2. Create categories (Electronics, Furniture, etc.)
3. Add products with different categories
4. Record stock transactions (IN/OUT/ADJUSTMENT)
5. Verify dashboard statistics
6. Test search and filter functionality

## 🔒 Security

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 24-hour expiration
- Protected API routes
- CORS configuration
- Helmet.js security headers
- SQL injection prevention (Sequelize ORM)
- Input validation

## 📖 Documentation

- [System Architecture](https://github.com/yourusername/inventory-management/docs/architecture.md)
- [Implementation Plan](https://github.com/yourusername/inventory-management/docs/implementation.md)
- [API Documentation](backend/README.md)

## 🚢 Deployment

### Backend
1. Set production environment variables
2. Configure production database
3. Deploy to Heroku, AWS, or DigitalOcean
4. Enable SSL/HTTPS

### Frontend
1. Build production bundle: `npm run build`
2. Deploy to Vercel, Netlify, or AWS S3
3. Update API URL in environment variables

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Author

Built with ❤️ using modern web technologies

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js for the robust backend framework
- Tailwind CSS for the utility-first CSS framework
- PostgreSQL for the reliable database

---

**Need Help?** Check out the [Walkthrough Guide](docs/walkthrough.md) for detailed setup and usage instructions.
