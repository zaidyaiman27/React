# Pennywise — Expense Tracker

A responsive expense tracker built with React, Vite, and CSS Modules. Track expenses by title, amount, category, date, and description. Search and filter transactions, edit or delete entries, and keep your data in browser Local Storage.

## Features
- Expense summary: total spending, current-month spending, transaction count, and average expense.
- Add and edit expenses with form validation.
- Delete expenses with confirmation.
- Search by title, description, or category.
- Filter by expense category.
- Automatically saves data in browser Local Storage.
- Responsive desktop, tablet, and mobile layout.
- Component-based architecture with CSS Modules.

## Tech stack
- React 19, Vite 6, CSS Modules, Browser Local Storage

## Requirements
- Node.js 18+ and npm

## Run locally
1. Open a terminal in this project folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Production build
Run `npm run build`. The production files are generated in `dist/`.

## Deploy to Vercel
1. Push this project folder to GitHub.
2. Import the repository in Vercel.
3. Set Root Directory to `react-assignment/todoflow-react` if you keep the original outer folders.
4. Build command: `npm run build`; Output Directory: `dist`.
5. Deploy.

## Data storage
Expenses are saved in the browser under the Local Storage key `pennywise-expenses`. Data is local to each browser/device and is not synced to an account or cloud database.

## Structure
```text
src/
├── components/
│   ├── Header/
│   ├── ExpenseForm/
│   ├── ExpenseCard/
│   ├── SearchBar/
│   └── Summary/
├── pages/Home/
├── App.jsx
├── main.jsx
└── index.css
```
