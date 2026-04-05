# Zorvyn Finance Dashboard

![Zorvyn Banner](https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1200&h=300) <!-- Optional: Replace with a real screenshot of your app -->

A sleek, modern financial dashboard built to provide high-fidelity wealth management analytics. Zorvyn offers an intuitive user interface mimicking enterprise-grade financial software, complete with interactive charts, state-managed role views, and tailored insights.

🌐 **Live Demo:** [https://zorvyn-assignment-tau-one.vercel.app/](https://zorvyn-assignment-tau-one.vercel.app/)

---

## ⚡ Core Features

- **Dashboard Overview:** Comprehensive summary metrics including Total Balance, Income, and Expenses.
- **Advanced Data Visualization:** Integrated Recharts to render dynamic Balance Trends (Area charts) and categorical Spending Breakdowns (Donut charts).
- **Smart Financial Insights:** A dedicated analytics page featuring a weekly spending heatmap, visual budget tracking, and "Smart Recommendations".
- **Dynamic Transactions Table:** Detailed transaction UI with specific statuses, integrated filtering, and search capabilities.
- **Account Settings Sandbox:** Beautiful settings interface featuring light/dark mode toggling, preference controls, and mock 2FA security status.
- **Role-Based UI:** Built-in role switcher (Admin / Viewer) that dynamically adjusts application permissions and available navigation routes using global state.
- **Fully Responsive:** Custom Tailwind CSS implementation ensuring a flawless experience from mobile devices up to large desktop monitors.

## 🛠 Tech Stack

- **Framework:** React.js + Vite (for lightning-fast compilation and HMR)
- **Styling:** Tailwind CSS v4 (Custom UI design system without heavy component libraries)
- **State Management:** Zustand (Lightweight global store for theme, roles, and search queries)
- **Charts:** Recharts (Declarative SVG charts)
- **Icons:** Lucide-React
- **Hosting:** Vercel

## 🚀 Running Locally

To run this project on your local machine, follow these steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/shivanshmishra54/Zorvyn-Assignment.git
   cd Zorvyn-Assignment/Zorvyn_Assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 📐 Architecture & Decisions

- **Why Zustand?** Avoided Redux boilerplate and React Context re-render issues to keep the footprint small and code readable.
- **Why Tailwind v4?** Allowed exact pixel-perfect adherence to the Lumina design reference files. By building our own reusable abstract components (`Card`, `Badge`, `Button`), we maintained consistent UI tokens without fighting a pre-built component library like Material-UI.
- **Mock Data Layer:** The application utilizes a robust mock data layer (`mockTransactions.js`) instead of a traditional backend, enabling instantaneous UI interactions during feature validation.

---

*Developed by [Shivansh Mishra](https://github.com/shivanshmishra54)*
