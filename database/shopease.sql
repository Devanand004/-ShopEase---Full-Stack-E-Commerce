-- ShopEase Final Database Schema & Seed Data
-- Compatible with MySQL Workbench 8.0+

CREATE DATABASE IF NOT EXISTS shopease;
USE shopease;

-- Drop Tables in correct order (dependency order)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS wishlist;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS coupons;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Users Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    role ENUM('USER', 'ADMIN') DEFAULT 'USER'
);

-- 2. Categories Table
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

-- 3. Products Table
CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DOUBLE NOT NULL,
    stock INT NOT NULL,
    category_id BIGINT,
    image_url VARCHAR(255),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- 4. Cart Items Table
CREATE TABLE cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    product_id BIGINT,
    quantity INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- 5. Wishlist Table
CREATE TABLE wishlist (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    product_id BIGINT,
    added_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- 6. Orders Table
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    total_amount DOUBLE NOT NULL,
    status ENUM('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 7. Order Items Table
CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT,
    product_id BIGINT,
    quantity INT NOT NULL,
    price DOUBLE NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- 8. Payments Table
CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT,
    amount DOUBLE NOT NULL,
    payment_method VARCHAR(50),
    status VARCHAR(50),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- 9. Reviews Table
CREATE TABLE reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    product_id BIGINT,
    rating INT NOT NULL,
    comment TEXT,
    review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- 10. Coupons Table
CREATE TABLE coupons (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_value DOUBLE NOT NULL,
    discount_type ENUM('PERCENTAGE', 'FIXED') NOT NULL,
    expiry_date DATE,
    min_order_amount DOUBLE
);

-- ==========================================
-- SEED DATA INJECTION
-- ==========================================

-- Categories
INSERT INTO categories (name) VALUES 
('Electronics'), ('Accessories'), ('Clothing'), ('Footwear'), ('Home & Living'), ('Fitness'), ('Gaming'), ('Automotive');

-- Products (Elite Mix)
INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES
('ProBook X15', 'High-performance laptop with 4K OLED display and RTX graphics.', 1299.99, 25, 1, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
('Quantum Z Phone', 'Flagship smartphone with triple-lens AI camera.', 899.00, 40, 1, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'),
('NoiseMax Studio', 'Over-ear headphones with 60h battery and active NC.', 299.50, 60, 1, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b'),
('MechKey G-Series', 'Tactile mechanical keyboard with programmable RGB.', 120.00, 100, 7, 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae'),
('StealthMouse 9', 'Lightweight 20k DPI gaming mouse with wireless sync.', 79.99, 85, 7, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf'),
('Apex SmartBand', 'OLED fitness tracker with SpO2 and Sleep monitoring.', 49.99, 200, 6, 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6'),
('Lumina Smart Lamp', 'App-controlled RGB ambient light for your workspace.', 89.00, 45, 5, 'https://images.unsplash.com/photo-1534073828943-f801091bb18c'),
('ErgoChair Elite', 'Premium office chair with synchronized tilt and lumbar.', 349.99, 20, 5, 'https://images.unsplash.com/photo-1505797149-43b0ad766a61'),
('Leather Traveler', 'Executive leather backpack with laptop compartment.', 180.00, 15, 2, 'https://images.unsplash.com/photo-1547949003-9792a18a2601'),
('Velocity Runner', 'Marathon-grade running shoes with carbon plate tech.', 145.00, 40, 4, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
('Urban Hoodie', 'Heavy fleece cotton hoodie for everyday comfort.', 59.50, 120, 3, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7');

-- Users (Security Note: Passwords are BCrypt hash of 'password123')
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('admin@shopease.com', '$2a$10$8.UnVuG9HHgffUDAlk8Kn.2NvEnJ.shxe7E.rN69N3A7163M.KsyW', 'Chief', 'Admin', 'ADMIN'),
('user@shopease.com', '$2a$10$8.UnVuG9HHgffUDAlk8Kn.2NvEnJ.shxe7E.rN69N3A7163M.KsyW', 'John', 'Doe', 'USER'),
('jane@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8Kn.2NvEnJ.shxe7E.rN69N3A7163M.KsyW', 'Jane', 'Smith', 'USER');

-- Coupons
INSERT INTO coupons (code, discount_value, discount_type, expiry_date, min_order_amount) VALUES
('SAVE20', 20, 'PERCENTAGE', '2026-12-31', 500.0),
('WELCOME50', 50, 'FIXED', '2026-12-31', 200.0),
('TECH15', 15, 'PERCENTAGE', '2026-06-30', 1000.0);

-- Orders & Analytics
INSERT INTO orders (user_id, total_amount, status, order_date) VALUES
(2, 1199.99, 'DELIVERED', '2026-01-10 10:00:00'),
(2, 59.50, 'DELIVERED', '2026-02-15 15:30:00'),
(3, 899.00, 'SHIPPED', '2026-03-05 12:45:00'),
(2, 120.00, 'PENDING', '2026-03-16 09:00:00');

-- Order Items
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 1199.99),
(2, 11, 1, 59.50),
(3, 2, 1, 899.00),
(4, 4, 1, 120.00);

-- Reviews
INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
(2, 1, 5, 'Exceptional performance and screen quality.'),
(3, 2, 5, 'The camera is a game changer for mobile photography.');
