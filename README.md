# Retail Ordering System

## Project Overview

Retail Ordering System is a full-stack web application developed using:

- ASP.NET Core Web API
- Angular
- SQL Server
- Entity Framework Core

The application allows users to:

- Register and Login
- View Products
- Add Products to Cart
- Place Orders
- Manage Orders

---

# Technologies Used

## Frontend
- Angular
- TypeScript
- HTML
- CSS
- Bootstrap

## Backend
- ASP.NET Core Web API
- C#
- Entity Framework Core
- Swagger

## Database
- SQL Server

---

# Project Architecture

Angular Frontend
       ↓
HTTP Requests
       ↓
ASP.NET Core Controllers
       ↓
Service Layer
       ↓
Repository Layer
       ↓
Entity Framework Core
       ↓
SQL Server Database

---

# Features

## Authentication
- User Registration
- User Login

## Product Management
- Add Products
- View Products
- Delete Products

## Cart Management
- Add To Cart
- View Cart
- Calculate Total

## Order Management
- Place Order
- View Orders

---

# Backend Structure

Controllers
Models
Services
Repositories
Data

---

# Frontend Structure

components
services
app.routes.ts
app.config.ts

---

# API Endpoints

## Authentication

### Register
POST /api/Auth/register

### Login
POST /api/Auth/login

---

## Product APIs

### Get Products
GET /api/Product

### Add Product
POST /api/Product

### Delete Product
DELETE /api/Product/{id}

---

## Order APIs

### Get Orders
GET /api/Order

### Place Order
POST /api/Order

---

# Database Tables

## Users

Id
Name
Email
Password

## Products

Id
Name
Category
Price
Quantity

## Orders

Id
UserId
TotalAmount
OrderDate

---

# Setup Instructions

## Backend Setup

### Install Packages

dotnet add package Microsoft.EntityFrameworkCore.SqlServer

dotnet add package Microsoft.EntityFrameworkCore.Tools

dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer

---

### Run Migration

dotnet ef migrations add InitialCreate

dotnet ef database update

---

### Run Backend

dotnet run

---

## Frontend Setup

### Install Angular

npm install

---

### Run Angular

ng serve

---

# Swagger Testing

Open:

https://localhost:7299/swagger

Test all APIs directly using Swagger UI.

---

# SQL Queries Used

## Select Query

SELECT * FROM Products

---

## Insert Query

INSERT INTO Products
(Name, Category, Price, Quantity)

VALUES
('Pizza', 'Food', 299, 20)

---

## Delete Query

DELETE FROM Products
WHERE Id = 3

---

# Future Enhancements

- Payment Gateway
- Admin Dashboard
- Product Images
- Order Tracking
- JWT Token Authorization
- Role Based Authentication

---

# Team Members

Frontend Developer

Backend Developer

Database Developer

Testing Team

Integration Team

---

# Conclusion

The Retail Ordering System successfully demonstrates:

- Full-stack development
- REST API integration
- Database connectivity
- Angular frontend integration
- ASP.NET Core backend architecture
- SQL Server operations

This project is designed for hackathon demonstration and real-world retail ordering workflows.
