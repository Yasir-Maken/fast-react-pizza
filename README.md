# 🍕 Fast React Pizza Co.

A fast, lightweight pizza ordering application built with React, modern routing, state management, and utility-first styling. Built as part of Jonas Schmedtmann's Ultimate React Course.

---

## 🚀 Key Features & Highlights

- **Dynamic Menu Loading:** Fetches live menu data asynchronously via custom REST API endpoints.
- **Frictionless User Onboarding:** Guest-first approach requiring no authentication—users simply enter their name to start ordering.
- **Global State Cart:** Seamless cart operations (add, remove, update quantities, dynamic totals) powered by Redux Toolkit.
- **Smart Checkout & Geolocation:** Order creation with automatic geolocation API integration to autofill delivery addresses.
- **Priority Handling:** Optional priority markup (20% dynamic calculations) applied during checkout or updated on existing orders.
- **Order Tracking & Mutation:** Real-time lookup by unique order ID with server mutation capabilities using modern React Router actions/loaders.

---

## 🛠 Tech Stack & Concepts Applied

- **React (Vite):** Functional components, custom hooks, and declarative UI practices.
- **React Router v6+ (Data APIs):** Integrated `loaders` for fetching data, `actions` for handling form submissions/mutations, and page navigation handling.
- **Redux Toolkit (RTK):** Centralized global state management using slice architecture for user profiles and cart state operations.
- **Tailwind CSS:** Responsive layouts, mobile-first design, custom form styling, and utility classes.

---

## 🧠 Key Takeaways & Learned Skills

- **Feature-Based Folder Architecture:** Structuring applications by features (`menu`, `cart`, `order`, `user`) rather than technical types for better scalability.
- **Decoupled API Routing:** Leveraging React Router's data fetching layer to handle loading and submission states seamlessly without redundant `useEffect` hooks.
- **Redux Slice Pattern:** Organizing global app state cleanly using createSlice, selectors, and dispatched actions.
- **Geolocation Integration:** Fetching browser API coordinates and reverse-geocoding into human-readable street addresses.
