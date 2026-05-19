# Expense Tracker

A modern and responsive Expense Tracker web application built using React and Vite.  
Users can add, delete, and manage transactions while automatically tracking balance, income, and expenses. Data is persisted using browser localStorage.

---

# Features

- Add new transactions
- Delete transactions
- Real-time balance calculation
- Income and expense summary
- Persistent data using localStorage
- Responsive modern UI
- Built with reusable React components

---

# Tech Stack

- React
- Vite
- JavaScript
- CSS3
- localStorage API

---

# Project Structure

```bash
Expense-Tracker/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Balance.jsx
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseItem.jsx
│   │   └── ExpenseList.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

# Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Navigate to project folder:

```bash
cd Expense-Tracker
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

# Build for Production

```bash
npm run build
```

---

# Preview Production Build

```bash
npm run preview
```

---

# Deployment

This project can be deployed easily on:

- Vercel
- Netlify
- GitHub Pages

Recommended Platform:

```txt
Vercel
```

---

# How It Works

- Transactions are stored in React state
- Data is automatically saved to localStorage using useEffect
- On page refresh, saved transactions are loaded from localStorage

---

# React Concepts Used

- Components
- Props
- useState Hook
- useEffect Hook
- Conditional Rendering
- Array Methods (map, filter, reduce)
- Controlled Inputs

---

# Future Improvements

- Edit transaction feature
- Dark mode
- Category filters
- Charts and analytics
- Backend database integration
- User authentication

---

# Author

Sumit Saw
