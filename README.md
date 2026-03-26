# 🛒 FlipAzon

A modern e-commerce web application built with **React** and **Vite**, powered by the [FakeStore API](https://fakestoreapi.com/). Browse products, manage your cart, save items to your wishlist, and proceed to checkout — all in a fast, responsive UI.

---

## 🚀 Features

- 🏠 **Home Page** — Landing page with navigation to the store
- 🛍️ **Products Page** — Browse all products with **search** and **category filter**
- 🔍 **Product Details** — View full details of any product
- 🛒 **Cart** — Add/remove items, adjust quantities, view total price
- ❤️ **Wishlist** — Save products for later
- ✅ **Checkout** — Simple checkout flow
- 📦 **Global State** — Cart and wishlist managed via React Context API
- ⚡ **Debounced Search** — Optimised search using a custom `useDebounce` hook

---

## 🧱 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool & dev server |
| React Router v7 | Client-side routing |
| Axios | HTTP requests to FakeStore API |
| React Context API | Global cart & wishlist state |
| Vanilla CSS | Styling |

---

## 📁 Project Structure

```
src/
├── Components/
│   └── Navbar.jsx          # Top navigation bar with cart/wishlist badges
├── context/
│   └── CartContext.jsx     # Global cart and wishlist state (Context API)
├── hooks/
│   └── useDebounce.js      # Custom debounce hook for search
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   └── Checkout.jsx
├── services/
│   └── api.js              # Axios calls to FakeStore API
├── App.jsx                 # Root component with routes
└── main.jsx                # App entry point
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/sarthak1757/FlipAzon.git
cd FlipAzon

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other Scripts

```bash
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 🌐 API

This app uses the free [FakeStore API](https://fakestoreapi.com/) — no API key required.

---

## 📄 License

This project is for educational purposes.
