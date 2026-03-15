# ShopEase - Premium Full-Stack E-Commerce Solution

ShopEase is a **professionally redesigned, high-performance shopping cart system**. It features a stunning modern UI, integrated state management, and a robust Spring Boot backend.

## ✨ Project Highlights
- **Premium Design**: Built with a "Clean White" aesthetic, featuring glassmorphism, soft shadows, and high-fidelity Lucide iconography.
- **Fluid Animations**: Strategic use of **Framer Motion** for entrance reveals and interactive micro-animations.
- **Data Intelligence**: A comprehensive Admin Dashboard with real-time analytics and management modules.
- **Full-Stack Synergy**: Perfectly synchronized React storefront, RESTful Spring Boot services, and MySQL persistence.

---

## 🚀 Tech Stack

### Frontend
- **React 18** (Vite-powered)
- **Tailwind CSS v4** (Modern Design Tokens)
- **Framer Motion** (Animation Engine)
- **Redux Toolkit** (Global State)
- **Lucide React** (Professional Iconography)
- **Axios** (API Synergy)

### Backend
- **Java 17 / Spring Boot 3.2.3**
- **Spring Security + JWT** (Stateful/Stateless Auth)
- **Spring Data JPA** (Hibernate)
- **MySQL 8.0**

---

## 🛠️ Quick Start Guide

### Prerequisites
- **MySQL Server** running on `localhost:3306`
- **Java 17+** installed
- **Node.js 18+** installed
- **Git** (optional)

### 1️⃣ Database Setup (REQUIRED)

#### On Windows with MySQL:
1. Open **MySQL Command Line Client** or **MySQL Workbench**
2. Execute these commands:
   ```sql
   SOURCE D:/MiniShoppingCartSystem/database/shopease.sql;
   -- Or copy and paste entire file contents
   ```
3. Verify with: `SELECT COUNT(*) FROM users;` (should show 3 users)

#### Alternative - Direct File Import:
1. Open **MySQL Workbench**
2. File → Open SQL Script → Select `database/shopease.sql`
3. Click Execute (⚡)

### 2️⃣ Backend Setup

```bash
cd backend-springboot

# Update MySQL credentials if needed (optional)
# File: src/main/resources/application.properties
# spring.datasource.username=root
# spring.datasource.password=your_password

# Run the server
$env:JAVA_HOME = "C:\Program Files\Java\jdk-23"
mvn spring-boot:run
```

✅ Backend runs at: `http://localhost:8080`

### 3️⃣ Frontend Setup

```bash
cd frontend-react

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

✅ Frontend runs at: `http://localhost:5173`

---

## 🔑 Default Test Credentials

| Account | Email | Password | Role |
|---------|-------|----------|------|
| **Admin** | `admin@shopease.com` | `password123` | Administrator |
| **Customer 1** | `user@shopease.com` | `password123` | Regular User |
| **Customer 2** | `jane@example.com` | `password123` | Regular User |

### Test Flow:
1. Access http://localhost:5173
2. Click "Sign In" (top right)
3. Enter: `user@shopease.com` / `password123`
4. ✅ You're logged in!

---

## 📦 Features & Modules

### 👤 Customer Experience
- **Fluid Storefront**: Responsive browsing with category filters
- **Smart Cart**: Persistent shopping cart with tax/discount calculation
- **Secure Checkout**: Multi-step payment simulation
- **Order Tracking**: Real-time order status tracking
- **Product Gallery**: High-quality images and detailed descriptions

### 🛠️ Admin Power Suite
- **Analytics Dashboard**: Real-time sales trends and revenue metrics
- **Inventory Control**: Complete product management (CRUD)
- **Order Management**: Update statuses from Pending → Delivered
- **Coupon System**: Create percentage or fixed-value discounts
- **Category Management**: Organize product taxonomy

---

## ✅ API Endpoints

**Base URL**: `http://localhost:8080/api`

### Authentication
- `POST /auth/register` - Create new account
- `POST /auth/login` - User login
- `GET /auth/profile` - Get current user profile

### Products
- `GET /products` - List all products
- `GET /products/{id}` - Get product details
- `POST /products` - Create product (Admin only)

### Orders
- `POST /orders` - Create new order
- `GET /orders` - List user orders
- `GET /orders/{id}` - Get order details

### Swagger UI
- **API Documentation**: http://localhost:8080/swagger-ui.html

---

## 📁 Project Structure

```
MiniShoppingCartSystem/
├── backend-springboot/      # Spring Boot API
│   ├── src/main/java/
│   │   └── com/shopease/
│   │       ├── controller/  # REST endpoints
│   │       ├── service/     # Business logic
│   │       ├── model/       # Entity classes
│   │       ├── repository/  # Data access
│   │       ├── security/    # JWT & Auth
│   │       └── config/      # Configuration
│   └── pom.xml
│
├── frontend-react/          # React Application
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── services/       # API client
│   │   ├── redux/          # State management
│   │   └── styles/         # CSS files
│   └── package.json
│
├── database/               # Database scripts
│   └── shopease.sql       # Complete schema + seed data
│
└── README.md              # This file
```

---

## 🔧 Troubleshooting

### Login Returns "Invalid email or password"
**Solution**: Ensure MySQL database is initialized by running `shopease.sql`
```bash
# Verify users exist
SELECT email, role FROM users;
```

### Backend Shows "Cannot Connect to Database"
**Fix**: Update `application.properties`
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/shopease
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

### Frontend CSS Not Loading (Unstyled Page)
**Fix**: Ensure you ran `npm install` in frontend-react directory
```bash
cd frontend-react
npm install
npm run dev
```

### Port Already in Use
```bash
# Kill process on port 8080 (backend)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Kill process on port 5173 (frontend)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

---

## 📈 Tech Specifications

| Component | Details |
|-----------|---------|
| **Database** | MySQL 8.0+ |
| **Backend Runtime** | Java 17 / Spring Boot 3.2.3 |
| **Frontend Runtime** | Node.js 18+, React 18 |
| **CSS Framework** | Tailwind CSS v4 |
| **Authentication** | JWT (Stateless) |
| **API Format** | REST + JSON |

---

## 🎯 Next Steps

1. ✅ **Initialize Database** - Run `shopease.sql`
2. ✅ **Start Backend** - Run Spring Boot server
3. ✅ **Start Frontend** - Run React dev server  
4. ✅ **Login** - Use test credentials
5. ✅ **Explore** - Browse products, add to cart, checkout

---

**ShopEase v2.1** - A Production-Ready E-Commerce Platform
Built with 💙 using React, Spring Boot, and MySQL
