Hisably — Expense Tracker

Hisably is a responsive expense tracker built with React, Vite, and CSS Modules. It helps users manage their daily expenses by tracking titles, amounts, categories, dates, and descriptions.

Users can easily add, edit, delete, search, and filter their expenses. All expense data is automatically saved in browser Local Storage.

Features
Expense summary including total spending, current-month spending, transaction count, and average expense.
Add new expenses with form validation.
Edit existing expenses.
Delete expenses with confirmation.
Search expenses by title, description, or category.
Filter transactions by expense category.
Automatic data saving using browser Local Storage.
Responsive design for desktop, tablet, and mobile devices.
Reusable React components with CSS Modules.
Tech Stack
React 19
Vite 6
JavaScript
CSS Modules
Browser Local Storage
Requirements
Node.js 18 or later
npm
Installation & Setup
Clone the repository:
bash
git clone https://github.com/zaidyaiman27/React.git

Navigate to the project folder containing package.json:
bash
cd React

Install dependencies:
bash
npm install

Start the development server:
bash
npm run dev

Open the local URL provided by Vite in your browser.
Production Build

To create a production build, run:

bash
npm run build


The production-ready files will be generated inside the dist/ folder.

Deployment on Vercel
Push the project to GitHub.
Import the GitHub repository into Vercel.
Select the directory containing package.json as the Root Directory.
Set Build Command to npm run build.
Set Output Directory to dist.
Click Deploy.
Data Storage

Hisably stores expense information in browser Local Storage using the key:

pennywise-expenses

Data is stored locally on the user's browser and is not synchronized across devices or cloud accounts.

Project Structure
text
src/
├── components/
│   ├── Header/
│   ├── ExpenseForm/
│   ├── ExpenseCard/
│   ├── SearchBar/
│   └── Summary/
├── pages/
│   └── Home/
├── App.jsx
├── main.jsx
└── index.css

Project Name

Hisably — Expense Tracker