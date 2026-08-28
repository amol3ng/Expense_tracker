Absolutely. Here's the cleaned-up version with the Claude link removed and **no screenshots section**. I also corrected the wording around authentication so it accurately reflects the current frontend-only state.

# ExpenseFlow

A modern personal finance and expense tracking web app — built to help people understand their spending, manage budgets, track savings goals, and make more informed financial decisions.

**Current version: frontend prototype.** This build focuses on UI/UX, responsive design, component architecture, and interactive features using mock data. No backend or database is connected yet — see [Project Status](#-project-status) below.

---

## 📖 About the Project

ExpenseFlow was built as a portfolio project to explore what a real fintech product's frontend looks like end to end: a marketing landing page, a full user dashboard, and feature pages covering the everyday actions of managing money — logging expenses, tracking income, setting budgets, working toward savings goals, and even sharing finances with another person.

The goal wasn't just to render some charts — it was to practice structuring a non-trivial React app the way a production codebase would be structured, so that a real backend can be integrated later without requiring a UI rewrite.

## ✨ Features

* 📊 **Financial dashboard** — summary cards, spending trend chart, category breakdown, recent transactions, budget overview, and a financial insight callout
* 💸 **Expense tracking** — searchable, filterable, sortable expense list with an add/delete flow, responsive table on desktop and cards on mobile
* 💰 **Income management** — log income by source and type, with totals and a running history
* 📈 **Spending analytics (Reports)** — income vs. expenses, category breakdown, highest spending categories, and a savings trend chart
* 🎯 **Savings goals** — create goals with a target, current progress, and an optional deadline
* 📋 **Budget tracking** — per-category monthly limits with progress bars and over-budget warnings
* 🤝 **Shared finances (concept)** — a mock collaboration dashboard showing a shared balance, contributions, shared expenses, shared goals, and an activity feed, plus an "Invite Partner" flow that explains the feature is a preview
* 💡 **Financial tips** — a searchable, filterable library of short articles with a featured tip and recommendations
* ⚙️ **Settings** — profile fields, currency/date-format/notification preferences saved to localStorage, and an appearance preference
* 📱 **Fully responsive design** — sidebar navigation on desktop, bottom navigation + slide-out menu on mobile, and tables that become cards on small screens

> **Note:** The appearance preference currently saves to localStorage but does not yet restyle the application. Full dark mode is planned for a future iteration.

## 🛠️ Built With

* [React](https://react.dev/) + [Vite](https://vitejs.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [React Router](https://reactrouter.com/)
* [Recharts](https://recharts.org/) for data visualization
* [Lucide React](https://lucide.dev/) for icons

## 🚀 Getting Started

```bash
git clone <repository-url>
cd expenseflow
npm install
npm run dev
```

Open the local URL Vite prints.

On the landing page, click **Get Started** or **Sign In**. Authentication is currently simulated for the frontend prototype, so any email and password can be used to enter the dashboard.

## 📁 Project Structure

```text
src/
├── components/
│   ├── layout/       # Sidebar, mobile nav, dashboard shell, auth shell
│   ├── dashboard/    # Summary cards, recent transactions, budget overview
│   ├── expenses/     # Expense table, add-expense modal
│   ├── budgets/      # Create-budget modal
│   ├── goals/        # Create-goal modal
│   ├── shared/       # Invite-partner modal
│   ├── charts/       # Recharts wrappers and chart components
│   └── ui/           # Reusable UI primitives
├── pages/            # Application pages and routes
├── data/             # Mock data shaped around future API responses
├── hooks/            # Custom React hooks, including mock authentication
├── utils/             # Currency and date formatting helpers
└── App.jsx           # Route definitions
```

## 🧠 What I Learned

Building ExpenseFlow was as much about architecture decisions as it was about UI. A few things that stood out:

* **Separating mock data from components matters.** I put mock data in `src/data/` behind names like `mockExpenses` and `mockGoals`, rather than hardcoding it inside components. This makes it easier to later replace mock data with API calls without tightly coupling the UI to the data source.

* **Reusable primitives pay off fast.** Once I had reusable components such as `Card`, `Button`, `Modal`, and `ProgressBar`, new feature pages like Budgets, Goals, and Shared Finances became much faster to build while maintaining visual consistency.

* **Responsive design is a layout decision, not a shrink.** Tables on the Expenses page needed a genuinely different presentation for mobile, using cards instead of rows. Navigation also required different desktop and mobile experiences rather than simply resizing the same layout.

* **Charts require more than displaying data.** I had to consider how information should be presented visually, including chart labels, tooltips, empty states, and how users interpret different types of financial data.

* **Thinking ahead to the backend changed how I wrote the frontend.** Structuring routes, mock data, and the `useAuth` hook around patterns that could eventually connect to a real backend helped keep backend-specific assumptions out of the UI layer.

## 🗺️ Future Improvements

### Backend & Data

* Supabase authentication
* Real database-backed storage for expenses, income, budgets, and goals
* User accounts with secure authentication and session handling
* Real shared-finance invitations and multi-user data synchronization
* Working PDF/CSV export for reports

### Frontend Polish

* Fully functional dark mode
* Persistent data beyond localStorage
* Loading and empty states for asynchronous data
* Additional accessibility improvements
* Improved animations and micro-interactions

### Planned Architecture

The current application is intentionally frontend-only. A future version could connect the React frontend directly to Supabase:

```text
Frontend
React
  ↓
Supabase
  ├── Authentication
  ├── PostgreSQL Database
  └── APIs
```

If additional backend logic becomes necessary, a Node.js API layer can be introduced later.

## 📌 Project Status

**Current version: Frontend Prototype**

ExpenseFlow is currently a frontend-focused project using mock data and local React state.

Interactions such as:

* Adding and deleting expenses
* Creating budgets
* Creating savings goals
* Filtering and sorting transactions
* Managing frontend preferences

work against mock data rather than a live database.

Backend functionality, real authentication, and database integration are planned for a future version.

## 👩‍💻 Author

Built by **Amohelang** as a frontend portfolio project.
