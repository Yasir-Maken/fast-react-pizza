# 🍕 Fast React Pizza Co.

A feature-rich, responsive web application for ordering pizza on the fly. Built as part of Jonas Schmedtmann's Ultimate React Course to master modern React routing, state management, and real-world API integration.

🔗 **[Live Demo](https://Yasir-Maken.github.io/fast-react-pizza)**

---

## 🛠 Tech Stack

- **Frontend:** React, React Router (Data API)
- **State Management:** Redux Toolkit, Async Thunks
- **Styling:** Tailwind CSS
- **Build Tool:** Vite

---

## 🚀 Key Learnings & Engineering Concepts

Through building this application, I deepened my knowledge in modern React architecture, API integration, and hybrid state management:

### 1. Modern React Router (v6.4+) Data API

- **Loaders & Actions:** Handled data fetching (`loader`) and form submissions (`action`) directly inside route configurations, eliminating boilerplate `useEffect` data fetching patterns.
- **Non-Navigation Data Updates (`useFetcher`):** Implemented `useFetcher` to mutate server-side order data (e.g., updating order priority to +20%) directly on the order status page without triggering a page navigation or route change.

### 2. State Management Strategy

- **Global UI State (Redux Toolkit):** Managed local application state like the user profile and shopping cart slice (adding, removing, and dynamic price calculations).
- **Remote/Server State:** Separated server data (menu items, persistent order responses) from global client state using router loaders and form actions.
- **Async Thunks:** Integrated browser Geolocation API into Redux thunks to automatically convert GPS coordinates into real reverse-geocoded addresses.

### 3. Application Architecture & UI

- **Feature-Based Structure:** Organized files by feature domains (`cart`, `menu`, `order`, `user`) for better maintainability and scale.
- **Tailwind CSS Utility-First Styling:** Designed a mobile-first, modern UI using custom Tailwind utilities, flexbox, grid, and layout states.

---

## ✨ Features Implemented

- **Dynamic Menu:** Menu items dynamically fetched from a REST API.
- **Cart Management:** Full cart capabilities (add/remove items, quantity adjusters, dynamic totals).
- **Checkout & Validation:** Order submission requiring user metadata (name, phone, address) sent via POST request.
- **GPS Location Detection:** Auto-fill user delivery address using native Geolocation.
- **Priority Orders:** Mark orders as priority (+20% fee) during checkout **or after the order has already been placed**.
- **Order Tracking:** Unique order ID generation and lookup system with real-time status display.
- **No Authentication Required:** Frictionless flow designed for guest checkouts with pay-on-delivery.

---

## ⚙️ Setup & Local Development

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Yasir-Maken/fast-react-pizza.git](https://github.com/Yasir-Maken/fast-react-pizza.git)
   cd fast-react-pizza
   ```
