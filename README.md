# AI Personal Finance Advisor

> A full‑stack web application that helps you track spending, forecast expenses, and get AI‑powered financial recommendations – all in one place.

![Dashboard Preview] 
<img width="1920" height="907" alt="{42FCF055-A219-4542-B8B0-A8D2A74BC759}" src="https://github.com/user-attachments/assets/0a7d1d4f-b2f4-45c3-b550-862e160a24b7" />

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [API Endpoints Overview](#-api-endpoints-overview)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)

---

## 🧠 About the Project

The **AI Personal Finance Advisor** is a MERN stack (MongoDB, Express, React, Node.js) application designed to give users a clear overview of their financial health. It connects to your bank accounts via Plaid, automatically categorizes transactions, and uses rule‑based AI to generate personalized spending tips, savings opportunities, and investment recommendations.

Whether you want to reduce dining out, refinance your mortgage, or adjust your portfolio allocation – this app provides actionable insights to help you reach your financial goals.

---

## ✨ Features

- 🔐 **User Authentication** – JWT‑based sign‑up, login, and protected routes.
- 💳 **Transaction Management** – Manually add, edit, delete transactions, or automatically sync with your bank via Plaid.
- 📊 **Spending Visualisation** – Interactive line charts, category breakdowns (doughnut/bar), and monthly trend analysis powered by Chart.js.
- 🤖 **AI Recommendations** – Rule‑based tips such as:
  - Increase 401(k) contribution
  - Refinance mortgage
  - Cut dining out expenses
- 📈 **Expense Forecasting** – Predicts future monthly spending using a simple time‑series model (moving average).
- 🏦 **Bank Integration** – Securely link real bank accounts using Plaid Link.
- 💼 **Investment Strategies** – Dynamic portfolio allocation chart (domestic/international stocks, bonds, real estate) based on your risk tolerance.
- 📱 **Responsive Dashboard** – Works seamlessly on desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JSON Web Tokens (JWT) for authentication
- Plaid API for bank integration
- Bcrypt for password hashing
- Helmet for security headers
- CORS

### Frontend
- React 18
- React Router v6 for routing
- Axios for HTTP requests
- Chart.js + react-chartjs-2 for data visualisation
- react-plaid-link for Plaid Link integration
- Vite as build tool
- FontAwesome for icons

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or later)
- **npm** or **yarn**
- **MongoDB** (local or cloud, e.g., MongoDB Atlas)
- A **Plaid** developer account (free sandbox) – optional if you skip bank integration.

---

## 🚀 Installation & Setup

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/personal-finance-advisor.git
   cd personal-finance-advisor/server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the `server/` directory and add the required variables (see [Environment Variables](#-environment-variables) below).

4. **Start the backend server**
   ```bash
   npm run dev   # runs on http://localhost:5000
   ```

### Frontend Setup

1. **Navigate to the client folder**
   ```bash
   cd ../client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the `client/` directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the frontend development server**
   ```bash
   npm start     # runs on http://localhost:5173
   ```

> The frontend uses Vite – it will automatically proxy API requests to `http://localhost:5000` thanks to the proxy setting in `vite.config.js`.

---

