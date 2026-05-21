# 🛒 Product CRUD API

A production-ready RESTful API built with **Node.js**, **Express.js**, **MongoDB Atlas**, and **Mongoose**.

---

## 📁 Folder Structure

```
product-api/
├── middleware/
│   └── errorHandler.js      # Global error handling middleware
├── models/
│   └── Product.js           # Mongoose schema & model
├── routes/
│   └── productRoutes.js     # All CRUD route handlers
├── .env.example             # Environment variable template
├── .gitignore
├── package.json
├── server.js                # App entry point
└── README.md
```

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free account
- [Postman](https://www.postman.com/) or [Thunder Client](https://www.thunderclient.com/) for testing

---

## 🚀 Installation & Setup

### 1. Clone or download the project

```bash
git clone https://github.com/your-username/product-crud-api.git
cd product-crud-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
# Copy the example file
cp .env.example .env
```

Open `.env` and fill in your values:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/productdb?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

> **How to get your MongoDB Atlas URI:**
> 1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
> 2. Click your cluster → **Connect** → **Drivers**
> 3. Select **Node.js** and copy the connection string
> 4. Replace `<password>` with your database user's password

### 4. Run the server

```bash
# Development mode (auto-restarts on file changes)
npm run dev

# Production mode
npm start
```

You should see:
```
✅  MongoDB Connected: cluster0.xxxxx.mongodb.net
🚀  Server running in development mode on port 5000
📡  API Base URL: http://localhost:5000/api/products
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product by ID |
| POST | `/api/products` | Create a new product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

**Optional query parameter:**
- `GET /api/products?category=Electronics` — filter by category (case-insensitive)

---

## 🧪 Testing in Postman / Thunder Client

### Base URL
```
http://localhost:5000
```

---

### ✅ GET All Products
```
GET http://localhost:5000/api/products
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "665f1a2b3c4d5e6f7a8b9c0d",
      "name": "iPhone 15 Pro",
      "price": 999.99,
      "category": "Electronics",
      "createdAt": "2024-06-01T10:00:00.000Z",
      "updatedAt": "2024-06-01T10:00:00.000Z"
    }
  ]
}
```

---

### ✅ GET Single Product by ID
```
GET http://localhost:5000/api/products/665f1a2b3c4d5e6f7a8b9c0d
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "iPhone 15 Pro",
    "price": 999.99,
    "category": "Electronics",
    "createdAt": "2024-06-01T10:00:00.000Z",
    "updatedAt": "2024-06-01T10:00:00.000Z"
  }
}
```

---

### ✅ POST — Create New Product
```
POST http://localhost:5000/api/products
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "iPhone 15 Pro",
  "price": 999.99,
  "category": "Electronics"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "iPhone 15 Pro",
    "price": 999.99,
    "category": "Electronics",
    "createdAt": "2024-06-01T10:00:00.000Z",
    "updatedAt": "2024-06-01T10:00:00.000Z"
  }
}
```

---

### ✅ PUT — Update Product
```
PUT http://localhost:5000/api/products/665f1a2b3c4d5e6f7a8b9c0d
Content-Type: application/json
```

**Request Body (partial update supported):**
```json
{
  "price": 899.99,
  "name": "iPhone 15 Pro Max"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "iPhone 15 Pro Max",
    "price": 899.99,
    "category": "Electronics",
    "createdAt": "2024-06-01T10:00:00.000Z",
    "updatedAt": "2024-06-01T11:30:00.000Z"
  }
}
```

---

### ✅ DELETE — Delete Product
```
DELETE http://localhost:5000/api/products/665f1a2b3c4d5e6f7a8b9c0d
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "iPhone 15 Pro Max",
    "price": 899.99,
    "category": "Electronics"
  }
}
```

---

### ❌ Error Response Examples

**404 — Product not found:**
```json
{
  "success": false,
  "message": "No product found with ID: 665f1a2b3c4d5e6f7a8b9c0d"
}
```

**400 — Validation error:**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Product name is required. Product price is required"
}
```

---

## 📦 Sample Postman Collection (Import-ready JSON)

Save the following as `product-api.postman_collection.json` and import into Postman:

```json
{
  "info": {
    "name": "Product CRUD API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Products",
      "request": {
        "method": "GET",
        "url": "http://localhost:5000/api/products"
      }
    },
    {
      "name": "Get Product by ID",
      "request": {
        "method": "GET",
        "url": "http://localhost:5000/api/products/REPLACE_WITH_REAL_ID"
      }
    },
    {
      "name": "Create Product",
      "request": {
        "method": "POST",
        "url": "http://localhost:5000/api/products",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Samsung Galaxy S24\",\n  \"price\": 849.99,\n  \"category\": \"Electronics\"\n}"
        }
      }
    },
    {
      "name": "Update Product",
      "request": {
        "method": "PUT",
        "url": "http://localhost:5000/api/products/REPLACE_WITH_REAL_ID",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"price\": 799.99\n}"
        }
      }
    },
    {
      "name": "Delete Product",
      "request": {
        "method": "DELETE",
        "url": "http://localhost:5000/api/products/REPLACE_WITH_REAL_ID"
      }
    }
  ]
}
```

---

## 🌐 Upload to GitHub

```bash
# 1. Initialize a git repository (if not already done)
git init

# 2. Stage all files
git add .

# 3. Commit
git commit -m "feat: initial Product CRUD API with Express + MongoDB Atlas"

# 4. Create a new repo on GitHub, then add the remote
git remote add origin https://github.com/your-username/product-crud-api.git

# 5. Push to GitHub
git branch -M main
git push -u origin main
```

> ⚠️ Make sure `.env` is listed in `.gitignore` before pushing — never commit your real credentials!

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework & routing |
| MongoDB Atlas | Cloud-hosted NoSQL database |
| Mongoose | Schema modeling & ODM |
| dotenv | Environment variable management |
| nodemon | Auto-restart in development |

---

## 📝 License

ISC
