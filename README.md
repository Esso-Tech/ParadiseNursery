# 🌿 Paradise Nursery — e-plantShopping

A shopping cart application for an online house plant shop, built with React and Redux Toolkit as the final project for the IBM Full-Stack React course.

## Live Demo

- **Deployed app:** _add your live URL here after deploying_
- **Repository:** _add your public GitHub repo URL here_

## Features

- **Landing page** with a hero section and an "About Us" section, plus a **Get Started** button that links to the product listing page.
- **Persistent navigation bar** with links to the Landing, Plants (product listing), and Cart pages, including a live cart-item count badge.
- **Product listing page** organized into three categories — *Air-Purifying Plants*, *Aromatic Plants*, and *Medicinal Plants* — each plant shown on a card with an icon, name, description, cost, and an **Add to Cart** button (disabled once added).
- **Shopping cart page** with a card per plant type showing its thumbnail, unit cost, line subtotal, quantity stepper (`+` / `−`), and a **Delete** button. Decrementing past 1 removes the item.
- **Live totals**: the cart's total item count (shown in the navbar) and total cost update automatically as quantities change.
- **Continue Shopping** and **Checkout** buttons on the cart page.
- State managed globally with **Redux Toolkit** (`CartSlice.jsx`), and locally with React's `useState` hook for page/view switching.

## Tech Stack

- React 19 (function components + hooks)
- Redux Toolkit + React-Redux
- Vite
- Plain CSS (`App.css`) — no UI framework

## Project Structure

```
e-plantShopping/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx        # Entry point, wraps <App /> in Redux <Provider>
    ├── store.js         # Redux store configuration
    ├── App.jsx          # Top-level layout, navbar, and view routing
    ├── App.css          # All application styling
    ├── AboutUs.jsx       # About Us section (shown on the landing page)
    ├── ProductList.jsx   # Product listing page with categorized plant cards
    ├── CartItem.jsx      # Shopping cart page
    └── CartSlice.jsx     # Redux slice: addItem, removeItem, updateQuantity
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Installation

```bash
git clone https://github.com/<your-username>/e-plantShopping.git
cd e-plantShopping
npm install
```

### Run locally

```bash
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
```

The static output is generated in the `dist/` folder, ready to deploy to GitHub Pages, Netlify, Vercel, or any static host.

## Deploying to GitHub Pages

1. Install the GitHub Pages helper:
   ```bash
   npm install --save-dev gh-pages
   ```
2. In `package.json`, add:
   ```json
   "homepage": "https://<your-username>.github.io/e-plantShopping",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. In `vite.config.js`, set `base: '/e-plantShopping/'`.
4. Run:
   ```bash
   npm run deploy
   ```
5. In your repo's GitHub settings, enable Pages for the `gh-pages` branch, and note the live URL for submission.

## Learning Objectives Covered

- **React Components** — functional components with composition and nesting (`App` → `AboutUs` / `ProductList` / `CartItem`).
- **State Management with Hooks** — `useState` for view switching and checkout status.
- **Redux Integration** — actions, a reducer (slice), and a store via Redux Toolkit.
- **Rendering Dynamic Data** — plant categories and cart items are rendered by mapping over arrays.
- **Handling Events and Conditional Rendering** — Add to Cart, quantity +/−, Delete, Checkout, and page navigation all driven by event handlers and conditional JSX.
