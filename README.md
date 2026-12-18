# 🌱 AgriTech – Harvest & Connect

### From the Soil to Your Doorstep.

AgriTech is a full-stack agricultural marketplace designed to connect farmers, customers, and landowners through a unified digital platform.

The platform enables farmers to showcase and sell agricultural products, customers to discover and purchase fresh produce, and landowners to list agricultural land for farming opportunities.

Built with modern web technologies, AgriTech aims to make agricultural trading more accessible, transparent, and convenient.

---

## 📌 Overview

Agriculture plays an essential role in everyday life, but connecting farmers directly with customers and accessing agricultural opportunities can be challenging.

AgriTech provides a digital solution that simplifies these connections through an easy-to-use platform with role-based dashboards, product management, order tracking, and agricultural land listings.

## ✨ Features

### 🛒 Agricultural Marketplace
- Browse available agricultural products.
- Explore products by category.
- Search products by name and location.
- View product images, prices, and availability.
- Place orders directly through the platform.

### 👨‍🌾 Farmer Dashboard
- Secure farmer registration and login.
- Add products with images and descriptions.
- Manage listed agricultural products.
- View customer orders.
- Accept, reject, and update order statuses.
- Track earnings and customer activity.

### 👤 Customer Dashboard
- Customer registration and login.
- Browse agricultural products.
- Place product orders.
- Enter delivery addresses.
- Track order status.
- View order history and total spending.

### 🌾 Agricultural Land Marketplace
- Explore available agricultural land.
- View land details, location, soil type, and water availability.
- Filter land listings.
- Allow landowners to list agricultural properties.
- Contact landowners through email.

### 🛡️ Admin Dashboard
- View total listed products.
- Monitor agricultural land listings.
- View registered platform users.
- Monitor total orders.

### 🌐 Additional Features
- English and Telugu language support.
- JWT-based authentication.
- Role-based access control.
- Product image uploads.
- Responsive user interface.
- Toast notifications for user feedback.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| API Communication | Axios |
| Notifications | React Hot Toast |
| Development Tools | VS Code, Postman, MongoDB Compass |
| Version Control | Git, GitHub |

---

## 🏗️ Project Structure

```text
AgriTech/
│
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── .env.example
│
├── screenshots/
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd StarterPack
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hackathon
JWT_SECRET=your_secret_key
```

Replace `your_secret_key` with a secure secret value. Never upload your actual `.env` file to GitHub.

### 5. Start the Backend Server

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

---

## Screenshots

### 1. Homepage
![Homepage](screenshots/01-Homepage.png.png)

### 2. Featured Products
![Featured Products](screenshots/02-Featured-Products.png.png)

### 3. Marketplace
![Marketplace](screenshots/03-Marketplace-Products.png.png)

### 4. Farmer Dashboard
![Farmer Dashboard](screenshots/04-Farmer-Dashboard.png.png)

### 5. Manage Products
![Manage Products](screenshots/05-Manage-Products.png.png)

### 6. Add Product Form
![Add Product Form](screenshots/06-Add-Product-Form.png.png)

### 7. Add Product Details
![Add Product Details](screenshots/07-Add-Product-Details.png.png)

### 8. Customer Dashboard
![Customer Dashboard](screenshots/08-Customer-Dashboard.png.png)

### 9. Customer Orders
![Customer Orders](screenshots/09-Customer-Orders.png.png)

### 10. Land Marketplace
![Land Marketplace](screenshots/10-Land-Marketplace.png.png)

### 11. Admin Dashboard
![Admin Dashboard](screenshots/11-Admin-Dashboard.png.png)

## 🔐 Security & Authentication

- JWT-based authentication.
- Protected API routes.
- Role-based authorization.
- Server-side input validation.
- Secure environment variable configuration.
- Protected customer order operations.
- Farmer-specific product and order access.

---

## 🎯 Project Objectives

- Connect farmers directly with customers.
- Simplify agricultural product discovery and purchasing.
- Provide digital product and order management.
- Improve access to agricultural land opportunities.
- Support regional accessibility through Telugu language support.
- Promote technology-driven agricultural development.

---

## 🚀 Future Enhancements

- Online payment gateway integration.
- Advanced order tracking.
- Complete admin management features.
- Weather and crop information integration.
- Smart agricultural recommendations.
- Land leasing and booking workflow.
- Cloud deployment and production optimization.

---

## 💡 Vision

To build a connected agricultural ecosystem where farmers can reach customers more easily, customers can access fresh agricultural products, and agricultural opportunities become more accessible through technology.

---

### 🌱 AgriTech – Harvest & Connect

**Growing Together. Connecting Agriculture.**