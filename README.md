# Qalb Giving Platform

A modern, compassionate, and transparent crowdfunding platform designed to connect donors with impactful charitable projects worldwide. This project acts as a high-fidelity frontend prototype, demonstrating a seamless user experience for donations, project tracking, and Zakat calculations.

## 📋 Project Overview

The **Qalb Giving Platform** ("Qalb" meaning "Heart" in Arabic) is a web application built to facilitate charitable giving. It features a clean, responsive, and accessible user interface that builds trust and encourages generosity. 

**Note:** This is currently a **frontend prototype**. While the UI is fully functional and interactive, the backend services (authentication, payment processing, database) are simulated to demonstrate the intended user flow.

## ✨ Features

-   **Project Discovery:** Browse charitable projects by category (Education, Medical, Emergency, etc.) with rich visuals and progress tracking.
-   **Donation System:** 
    -   Seamless donation flow for specific projects or general causes.
    -   Support for One-time and Monthly donation options.
    -   Payment method UI for Credit Card, PayPal, and Bank Transfer.
-   **Zakat Calculator:** A dedicated, Sharia-compliant tool to help users calculate their annual Zakat obligation based on assets and liabilities.
-   **User Dashboard:**
    -   Login and Registration interfaces.
    -   Donation history and impact tracking visualizations (UI).
-   **Responsive Design:** Fully responsive layout optimized for mobile, tablet, and desktop devices.
-   **Accessibility:** Built with accessible components to ensure usability for all visitors.

## 🛠️ Tech Stack

This project is built using a modern, robust frontend stack:

-   **Core:** [React](https://react.dev/) (v18), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (based on Radix UI)
-   **State Management & Data:** [TanStack Query](https://tanstack.com/query/latest) (React Query)
-   **Forms & Validation:** [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)
-   **Routing:** [React Router DOM](https://reactrouter.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **Charts:** [Recharts](https://recharts.org/)
-   **Notifications:** [Sonner](https://sonner.emilkowal.ski/)

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

-   **Node.js** (v18 or higher)
-   **npm** (or yarn/bun/pnpm)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/qalb-giving-platform.git
    cd qalb-giving-platform
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the development server:**
    ```bash
    npm run dev
    ```

2.  **Open in your browser:**
    Navigate to `http://localhost:8080` (or the port shown in your terminal).

## 📖 Usage Guide

-   **Home Page:** View featured projects and platform statistics.
-   **Projects:** Navigate to `/projects` to filter and search for specific causes. Click on a project card to view details.
-   **Donate:** Click "Donate Now" on any project or use the global donate button. Select an amount and simulate a payment.
-   **Zakat:** Visit `/zakat` to use the calculator. Enter your assets (Gold, Cash, Investments) and liabilities to see your payable amount.
-   **Auth:** Click "Login" to see the authentication forms. (Note: These are currently UI-only).

## 📂 Project Structure

```
src/
├── components/         # Reusable UI components (Buttons, Cards, Inputs)
│   ├── layout/         # Layout components (Navbar, Footer)
│   └── ui/             # shadcn/ui primitive components
├── data/               # Mock data for projects and categories
├── hooks/              # Custom React hooks
├── pages/              # Page components (routed views)
│   ├── Index.tsx       # Homepage
│   ├── Projects.tsx    # Project listing
│   ├── Payment.tsx     # Donation flow
│   └── ...
├── lib/                # Utilities and helper modules
├── App.tsx             # Main application component & Routing
└── main.tsx            # Entry point
```

## 🔮 Future Roadmap

-   [ ] **Backend Integration:** Connect to a Node.js/Express or Supabase backend.
-   [ ] **Database:** Implement a real database (PostgreSQL/MongoDB) to store user and project data.
-   [ ] **Authentication:** Implement JWT or OAuth based authentication.
-   [ ] **Payment Gateway:** Integrate Stripe or PayPal API for real transaction processing.
-   [ ] **Admin Dashboard:** Create a portal for admins to manage projects and view donations.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/YourFeature`).
3.  Commit your changes (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/YourFeature`).
5.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

*Note: This project was generated with [Lovable](https://lovable.dev) and refined by [Your Name/DevMagic].*
