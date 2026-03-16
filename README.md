# 💰 Expense Tracker Dashboard

A premium, modern financial management dashboard built with React, Tailwind CSS, and Framer Motion. This application provides a seamless experience for tracking expenses, visualizing financial data, and managing budgets with a sleek glassmorphism aesthetic.

![Dashboard Preview](https://via.placeholder.com/800x450?text=Expense+Tracker+Dashboard+Preview)

## ✨ Features

- **📊 Visual Analytics**: Interactive charts showing income vs. expenses, monthly spending trends, and category distribution using Recharts.
- **💸 Transaction Management**: Effortlessly add, edit, and delete transactions with a persistent local storage backend.
- **🇮🇳 Rupee Support**: Fully localized with Indian Rupee (₹) symbols and formatting.
- **🌗 Smart Dark Mode**: Premium dark mode support that adapts to your system preferences or can be toggled manually.
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices with a smooth sidebar navigation.
- **✨ Micro-animations**: Fluid transitions and hover effects powered by Framer Motion for a premium feel.
- **📥 CSV Export**: Export your financial data to CSV for external analysis.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: React Context API
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Date Utilities**: [date-fns](https://date-fns.org/)

## 🛠️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AdityaHans/expense-tracker-app.git
   cd expense-tracker-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
src/
├── components/        # Reusable UI components
│   ├── Charts/        # Analytic chart components
│   ├── Dashboard/     # Summary stat cards
│   ├── ExpenseForm/   # Transaction entry form
│   ├── ExpenseList/   # Table and confirmation modals
│   ├── Footer/        # Personalized user footer
│   ├── Navbar/        # Search and theme toggle
│   └── Sidebar/       # Navigation menu
├── context/           # Global state (ExpenseContext)
├── pages/             # Main application views (Dashboard, Analytics)
├── utils/             # Helper functions (LocalStorage, CSV export)
└── main.jsx          # Application entry point
```

## 👤 Author

**Aditya Hans**
- Email: [adityahans.17@gmail.com](mailto:adityahans.17@gmail.com)
- LinkedIn: [linkedin.com/in/adityahans17](https://linkedin.com/in/adityahans17)
- GitHub: [github.com/AddyTheDeveloper](https://github.com/AddyTheDeveloper)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
