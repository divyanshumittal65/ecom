# Ecommerce Web Application

A full-stack Ecommerce website built with a Next.js frontend and an Express/MySQL backend. This repository includes a modern shopping experience with product browsing, authentication, cart management, checkout, and order history.

## 🚀 Project Overview

- Frontend: Next.js App Router, Tailwind CSS, Shadcn UI, React Context API, Axios
- Backend: Express.js, MySQL, JWT authentication, bcryptjs, MVC architecture
- Goal: Deliver a polished ecommerce store with authentication, protected routes, and a persistent server-side cart

## 📁 Repository Structure

- `ecom/` - Next.js frontend application
- `ecom-backend/` - Express backend API server

## 🧠 Key Features

### Frontend

- Product listing and dynamic product cards
- Navbar with search, navigation links, cart badge, and auth-aware UI
- User authentication and profile persistence via JWT
- Protected routes for `/checkout`, `/orders`, and `/cart`
- Checkout form with customer details and order placement
- Orders page showing order summary, items, and totals

### Backend

- User registration and login with password hashing
- JWT-protected profile and cart routes
- MySQL-backed cart storage via `cart_items` table
- API support for adding, fetching, and removing cart items
- Planned quantity-aware cart handling for duplicate product adds

## 🛠️ Tech Stack

### Frontend

- `next` 16
- `react` 19
- `tailwindcss` 4
- `axios`
- `react-icons`
- `jwt-decode`
- `shadcn`

### Backend

- `express` 5
- `mysql2`
- `jsonwebtoken`
- `bcryptjs`
- `dotenv`
- `cors`
- `nodemon` (dev)

## 🔧 Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd "NEXT project"
```

### 2. Install dependencies

Frontend:

```bash
cd ecom
npm install
```

Backend:

```bash
cd ../ecom-backend
npm install
```

### 3. Configure the backend

Create a `.env` file in `ecom-backend/` with values similar to:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecommerce
JWT_SECRET=your_jwt_secret
```

### 4. Initialize the database

Create the `ecommerce` database and tables in MySQL.

Recommended table structure:

```sql
CREATE DATABASE ecommerce;
USE ecommerce;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cart_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 5. Run the backend

```bash
cd ecom-backend
npm run dev
```

### 6. Run the frontend

```bash
cd ../ecom
npm run dev
```

Open `http://localhost:3000` in your browser to view the frontend.

## 🔗 API Endpoints

### Auth

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login and receive JWT
- `GET /api/auth/profile` - get current user profile (protected)

### Cart

- `POST /api/cart` - add item to cart (protected)
- `GET /api/cart` - retrieve cart items (protected)
- `DELETE /api/cart/:id` - remove cart item (protected)

## ✅ Current Progress

- Frontend product listing, authentication, protected routes, checkout, and orders are implemented
- Backend auth and cart APIs work with MySQL
- Remaining improvement: migrate frontend cart storage from `localStorage` to backend cart APIs with quantity-aware updates

## 📌 Notes

- Ensure the backend server is running before using the frontend shopping/cart features
- The frontend expects JWT authentication to persist user sessions and access protected routes

## 📚 Useful Commands

Frontend:

```bash
npm run dev
npm run build
npm start
npm run lint
```

Backend:

```bash
npm run dev
npm start
```

## 💡 Contribution

Feel free to extend this project by adding:

- quantity increment/decrement endpoints
- product detail pages
- server-side cart synchronization
- payment checkout integration
- improved product search/filtering

---

Thank you for reviewing this Ecommerce project! If you want, I can also help create a dedicated `ecom/README.md` and `ecom-backend/README.md` for each folder.