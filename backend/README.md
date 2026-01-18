# SME Inventory Management System - Backend

A RESTful API backend for SME Inventory Management System built with Node.js, Express, and PostgreSQL.

## Features

- 🔐 JWT-based authentication
- 📦 Product management (CRUD)
- 🏷️ Category management
- 📊 Stock transaction tracking
- 🔍 Search and filtering
- 📄 Pagination support
- ⚡ Real-time stock updates

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Helmet, CORS, bcryptjs

## Prerequisites

- Node.js 18.x or higher
- PostgreSQL 15.x or higher
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure your database credentials and JWT secret:
   ```env
   NODE_ENV=development
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=inventory_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=24h
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Create PostgreSQL database**
   ```bash
   createdb inventory_db
   ```
   
   Or using psql:
   ```sql
   CREATE DATABASE inventory_db;
   ```

5. **Start the server**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

### Product Endpoints

#### Get All Products
```http
GET /products?page=1&limit=20&search=laptop&category=uuid&lowStock=true
Authorization: Bearer <token>
```

#### Create Product
```http
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "sku": "PROD-001",
  "name": "Product Name",
  "description": "Description",
  "categoryId": "uuid",
  "price": 99.99,
  "quantity": 50,
  "minStockLevel": 10,
  "unit": "pcs"
}
```

### Category Endpoints

#### Get All Categories
```http
GET /categories
Authorization: Bearer <token>
```

#### Create Category
```http
POST /categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Electronics",
  "description": "Electronic items",
  "color": "#3B82F6"
}
```

### Stock Transaction Endpoints

#### Get Transactions
```http
GET /stock-transactions?page=1&limit=50&productId=uuid
Authorization: Bearer <token>
```

#### Create Transaction
```http
POST /stock-transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "uuid",
  "transactionType": "IN",
  "quantity": 20,
  "notes": "Restocking"
}
```

## Database Schema

The application uses 4 main tables:
- `users` - User accounts
- `categories` - Product categories
- `products` - Product inventory
- `stock_transactions` - Stock movement history

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── productController.js # Product CRUD
│   │   ├── categoryController.js# Category CRUD
│   │   └── stockController.js   # Stock transactions
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication
│   │   └── errorHandler.js      # Error handling
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Category.js          # Category model
│   │   ├── Product.js           # Product model
│   │   ├── StockTransaction.js  # Transaction model
│   │   └── index.js             # Model associations
│   ├── routes/
│   │   ├── auth.js              # Auth routes
│   │   ├── products.js          # Product routes
│   │   ├── categories.js        # Category routes
│   │   └── stock.js             # Stock routes
│   ├── utils/
│   │   └── jwt.js               # JWT utilities
│   └── server.js                # Main server file
├── .env.example                 # Environment template
├── .gitignore
├── package.json
└── README.md
```

## Scripts

```bash
npm start       # Start production server
npm run dev     # Start development server with nodemon
npm test        # Run tests
```

## Error Handling

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": []
  }
}
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- Helmet security headers
- Input validation
- SQL injection prevention (Sequelize ORM)

## License

MIT
