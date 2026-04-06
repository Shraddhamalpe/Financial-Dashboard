# Financial Dashboard

A modern, responsive financial dashboard built with **React + Vite**.  
It helps track income and expenses, visualize financial metrics, and manage transactions with a clean pastel‑glass UI design.

#  Features

Role Switcher – toggle between Viewer/Admin.  
Summary Cards – Balance, Income, Expense.
Balance Trend– daily timeline of savings changes.  
Spending Breakdown– category‑wise expense visualization . 
Insights– highest category, savings, expense ratio.
Search & Sort – filter and organize transactions.
Transaction Table – income/expense records with hover effects. 
 UI – frosted cards, gradients, soft shadows.  
Responsive Design – optimized for mobile, tablet, and desktop.  
Micro‑interactions – bounce‑in animations and hover effects.

# Project Structure

financial-dashboard/
├── public/                # Static assets
├── src/
│   ├── assets/            # Images and SVGs (hero.png, react.svg, vite.svg)
│   ├── components/        # Reusable UI components
│   │   ├── Card.jsx
│   │   ├── Navbar.jsx
│   │   ├── RoleSwitcher.jsx
│   │   └── TransactionTable.jsx
│   ├── data/              # Sample transaction data
│   │   └── transactions.js
│   ├── pages/             # Main app files
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── styles.css
│   └── ...
├── package.json
├── vite.config.js
└── README.md


# Getting Started

 1. Clone the repository

git clone https://github.com/your-username/financial-dashboard.git
cd financial-dashboard

2. Install dependencies

npm install

3. Run the development server

npm run dev
Open http://localhost:5173 (localhost in Bing) in your browser.


# Tech Stack

React – UI library

Vite – Fast build tool

CSS3 – Pastel‑glass styling with animations

JavaScript (ES6+) – Logic and interactivity

