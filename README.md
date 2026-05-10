# HealthAxis — Healthcare & Wellness SaaS Platform

A complete healthcare and wellness SaaS platform built with React + Vite.

## 🚀 How to Run in VS Code

### Step 1 — Open the folder
Open the `healthaxis` folder in VS Code.

### Step 2 — Install dependencies
Open the VS Code terminal (Ctrl + `) and run:
```
npm install
```

### Step 3 — Start the app
```
npm run dev
```

Then open your browser at: **http://localhost:5173**

---

## 🔐 Demo Login Accounts

| Role   | Email                  | Password   |
|--------|------------------------|------------|
| Admin  | admin@health.com       | admin123   |
| Doctor | doctor@health.com      | doctor123  |
| User   | user@health.com        | user123    |

You can also create a new account using the **Create Account** tab.

---

## ✨ Features

- 500+ realistic Indian user records auto-seeded
- Dark / Light theme toggle (☀️ / 🌙)
- Editable dashboard stat cards (hover → Edit button)
- AI Health Chatbot (bottom-right 🤖 button)
- BMI, BMR, Water & Heart Rate calculators
- 13 pages: Dashboard, Users, Fitness, Nutrition, Sleep, Wellness, Doctors, Appointments, Medicines, Analytics, Notifications, Tools, Profile
- Sign In + Create Account with password strength meter
- Fully populated charts and tables

---

## 📁 Project Structure

```
healthaxis/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── global.css          ← Dark & Light theme variables
    ├── data/
    │   └── seedData.js         ← 500+ auto-generated records
    ├── components/
    │   ├── ThemeContext.jsx     ← Theme toggle logic
    │   └── Chatbot.jsx         ← AI Health Chatbot
    └── pages/
        ├── AuthPage.jsx        ← Sign In + Create Account
        ├── Dashboard.jsx       ← Main dashboard with charts
        ├── UsersPage.jsx       ← Users table with pagination
        └── OtherPages.jsx      ← All other 10 pages
```
