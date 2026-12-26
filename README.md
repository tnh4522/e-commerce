# FoodMart — Organic Grocery E-Commerce Platform

FoodMart is a full-featured React e-commerce web application for organic groceries and fresh produce. It includes a complete customer storefront, shopping cart and checkout flow, role-based **Admin** and **Seller** management portals, an **AI Recipe Finder** powered by Google Gemini, a **Culinary Journal** connected to Wikidata SPARQL, and a **Frontend API Resilience Layer** that keeps the entire application fully functional even when the backend API is offline.

---

## Table of Contents

- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [API Resilience Architecture](#api-resilience-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Demo Accounts](#demo-accounts)
- [Application Routes](#application-routes)
- [Backend API & Database Setup (Optional)](#backend-api--database-setup-optional)
- [Testing](#testing)
- [Available Scripts](#available-scripts)
- [License](#license)

---

## Key Features

### Customer Storefront
- **Home Showcase**: Full-width promotional banner slider, interactive category carousel, trending products organized by category tabs, seasonal offer highlights, and recent blog articles.
- **Shop & Category Browsing**: Browse the full catalog (`/shop`) or filter by department (`/shop-category/:id`) with real-time keyword search and sorting by name (A–Z / Z–A) and price (Low–High / High–Low).
- **Interactive Product Cards**: Built-in quantity steppers (`-` / `+`), wishlist toggles, instant Add to Cart notifications, and graceful image fallbacks.
- **Rich Product Detail View**: Multi-image gallery with interactive thumbnails, USD pricing and discount badges, origin & nutrition specifications, verified customer reviews, and a related products carousel.
- **Account & Wishlist**: User registration, sign-in, editable profile with avatar upload (`/account`), saved wishlist (`/wish-list`), and order history tracking (`/order`, `/order/detail`).

### Cart, Checkout & Payments
- **Reactive Shopping Cart**: Persisted in `localStorage` and synchronized across components in real time via custom `cartUpdated` browser events.
- **Validated Checkout Flow**: Client-side billing validation, item summary, multiple payment method options, PayOS payment request integration with HMAC-SHA256 signatures, and EmailJS order notifications.

### AI & External Integrations
- **AI Recipe Finder (`/gemini-modal`)**: Upload a photo of ingredients or a prepared dish to receive a structured recipe (dish name, ingredients list, and step-by-step preparation instructions) powered by Google Gemini (`gemini-1.5-flash`), complete with an offline fallback recipe.
- **Global Culinary Explorer (`/blog`)**: Live SPARQL integration with Wikidata to explore international dishes with country filtering and pagination, alongside curated editorial articles (`/blog/detail/:id`).

### Role-Based Management Portals
- **Admin Dashboard (`/admin`)**: View, edit, and delete customer accounts, plus full CRUD management for editorial blog posts (`/admin/manage-blog`, `/admin/add-blog`, `/admin/update-blog/:id`).
- **Seller Center (`/seller`)**: Full product inventory management with multi-image uploads (`/seller/add-product`, `/seller/update/:id`) and customer order tracking (`/seller/manage-order`).

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Core Framework** | React 18, Create React App (`react-scripts` 5) |
| **Routing** | React Router v6 (`react-router-dom`) |
| **UI & Styling** | Bootstrap 5, React Bootstrap, Ant Design (`antd`, `@ant-design/pro-components`), Material UI (`@mui/material`), Sass, Styled Components |
| **Sliders & Effects** | Swiper 10, Jarallax |
| **Networking & Data** | Axios, Day.js, CryptoJS, EmailJS (`@emailjs/browser`) |
| **AI Integration** | Google Generative AI SDK (`@google/generative-ai`) |
| **Testing** | Jest, React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`) |

---

## API Resilience Architecture

FoodMart runs out of the box **without requiring a running backend server** thanks to its multi-tier Frontend API Resilience Layer (`src/services/resilience/` & `src/components/API/API.js`):

```text
React UI Component
       │
       ▼
  dataService / Axios API Instance (3.5s timeout)
       │
       ├──► [Tier 1] Real Backend API (http://localhost:8080/api/)
       │        └── Circuit Breaker: CLOSED → OPEN (after 2 failures) → HALF_OPEN (after 15s cooldown)
       │
       ├──► [Tier 2] Client-Side Offline Store (localStorage CRUD + versioned English seed data)
       │        └── Mock API Router intercepts GET/POST/DELETE & PayOS requests when backend is unreachable
       │
       └──► [Tier 3] Static JSON Fallbacks (/public/frontend/data/*.json)
```

- **Circuit Breaker (`circuitBreaker.js`)**: Automatically short-circuits failed requests in milliseconds once the backend is detected as offline, preventing sluggish UI timeouts, and periodically probes for recovery.
- **Offline Store (`offlineStore.js`)**: Supports full client-side CRUD for products, categories, brands, blogs, users, and orders backed by `localStorage` and initialized from `seedData.js`.
- **Error Boundary (`ErrorBoundary.js`)**: Wraps the application root to catch unexpected runtime rendering errors and provide safe recovery actions (reload, return home, restore sample data, or inspect stack details).

---

## Project Structure

```text
e-commerce/
├── public/
│   ├── index.html                        # HTML entry point & SVG sprite definitions
│   └── frontend/
│       ├── css/                          # Base stylesheet assets
│       ├── data/                         # Static JSON fallbacks (products, categories, brands, blogs)
│       ├── images/                       # Public imagery assets
│       └── js/                           # Legacy template helper scripts
├── src/
│   ├── App.js                            # Top-level layout wrapper (Header + content + Footer)
│   ├── App.test.js                       # Layout smoke test
│   ├── index.js                          # Route definitions, ProtectedRoute & ErrorBoundary
│   ├── ecommerce_api.sql                 # Optional MySQL/MariaDB schema & sample seed dump
│   ├── services/
│   │   ├── dataService.js                # Centralized multi-tier data fetching service
│   │   └── resilience/
│   │       ├── circuitBreaker.js         # CLOSED / OPEN / HALF_OPEN circuit breaker
│   │       ├── mockApiHandlers.js        # Axios mock route dispatcher for offline mode
│   │       ├── offlineStore.js           # Client-side localStorage CRUD persistence
│   │       ├── seedData.js               # Default English grocery catalog, blogs, users & orders
│   │       └── resilience.test.js        # Resilience layer & ErrorBoundary unit tests
│   └── components/
│       ├── API/                          # Configured Axios instance & resilience interceptors
│       ├── Account/                      # Login & MyAccount profile management
│       ├── Admin/                        # Admin user & blog management pages
│       ├── Blog/                         # Culinary journal, Wikidata explorer, detail & comments
│       ├── Cart/                         # Shopping cart view & quantity management
│       ├── Category/                     # Category product grid & sidebar filters
│       ├── Error/                        # Form validation error renderer
│       ├── HomePage/                     # Banner, Category, TrendingProduct, Discount & RecentBlog
│       ├── Layout/                       # Global Header (with live search & cart badge) & Footer
│       ├── Member/                       # Customer registration
│       ├── Modal/                        # Notification feedback modal
│       ├── Order/                        # Checkout, Payment iframe, OrderList & OrderDetail
│       ├── Page/                         # About, Contact, Wishlist, ThankYou & 404 NotFound
│       ├── Product/                      # ProductItem, SingleProduct, ProductInfo & RelatedProduct
│       ├── Resilience/                   # ErrorBoundary & OutageBanner
│       ├── Sendmail/                     # EmailJS order inquiry form
│       ├── gemini/                       # Google Gemini AI Recipe Finder
│       ├── seller/                       # Seller product CRUD & order management
│       ├── shop/                         # Full storefront catalog & pagination
│       └── utils/                        # Cart, currency (USD), image & product helpers + tests
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** v16 or later (recommended: v18 LTS)
- **npm** v8 or later

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/tnh4522/e-commerce.git
   cd e-commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser. The app works immediately using the built-in Offline Resilience Store even without a backend server running.

---

## Demo Accounts

When running in offline/resilience mode (or after importing `src/ecommerce_api.sql`), you can sign in at `/login` with the following pre-seeded accounts:

| Role | Access Level | Email | Password | Dashboard Route |
| --- | --- | --- | --- | --- |
| **Admin** | `1` | `admin@foodmart.com` | `admin` | `/admin` |
| **Seller** | `2` | `seller@foodmart.com` | `seller` | `/seller` |
| **Customer** | `0` | `user@foodmart.com` | `user` | `/account` |

---

## Application Routes

| Scope | Path | Description |
| --- | --- | --- |
| **Public** | `/` | Home storefront |
| **Public** | `/shop` | Full product catalog with search & sorting |
| **Public** | `/shop-category/:id` | Products filtered by category |
| **Public** | `/product/detail/:id` | Single product details, specs, reviews & related items |
| **Public** | `/blog`, `/blog/detail/:id` | Wikidata culinary explorer & editorial blog articles |
| **Public** | `/gemini-modal` | Gemini AI image-to-recipe assistant |
| **Public** | `/cart`, `/checkout`, `/payment`, `/thank-you` | Cart, checkout, payment & confirmation flow |
| **Public** | `/about`, `/contact`, `/login`, `/register` | Informational & authentication pages |
| **Customer** | `/account`, `/wish-list`, `/order`, `/order/detail` | Profile settings, wishlist & order tracking |
| **Admin (`level: 1`)** | `/admin`, `/admin/update/:id` | User management |
| **Admin (`level: 1`)** | `/admin/manage-blog`, `/admin/add-blog`, `/admin/update-blog/:id` | Blog post CRUD |
| **Seller (`level: 2`)** | `/seller`, `/seller/add-product`, `/seller/update/:id` | Product inventory CRUD |
| **Seller (`level: 2`)** | `/seller/manage-order` | Seller order management |

---

## Backend API & Database Setup (Optional)

By default, `src/components/API/API.js` targets a local REST API at:

```text
http://localhost:8080/api/
```

If you want to connect your own backend server:
1. Create a MySQL / MariaDB database named `ecommerce_api`.
2. Import [`src/ecommerce_api.sql`](src/ecommerce_api.sql) to set up all tables and English sample records.
3. Start your REST backend on `http://localhost:8080/api/`. Once reachable, the Circuit Breaker automatically transitions to `CLOSED` and serves live API responses.

> **Security Note:** Third-party credentials for PayOS (`src/components/Order/Checkout.js`), EmailJS (`src/components/Sendmail/SendMailOrder.js`), and Google Gemini (`src/components/gemini/gemini_modal.js`) are configured for demo/development usage. Before deploying to production, replace them with your own keys via environment variables or a secure backend proxy.

---

## Testing

Run the full Jest + React Testing Library test suite:

```bash
npm test -- --watchAll=false
```

Test suites cover:
- `src/App.test.js` — Main layout rendering verification.
- `src/components/utils/localization.test.js` — USD currency formatting, English product/category normalization, and offline store versioning.
- `src/services/resilience/resilience.test.js` — Circuit Breaker state transitions, Offline Store CRUD & auth, Mock API routing, and Error Boundary crash isolation.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the app in development mode on `http://localhost:3000`. |
| `npm test` | Launches the interactive Jest test runner. |
| `npm run build` | Builds an optimized production bundle into the `build/` directory. |
| `npm run eject` | Ejects Create React App configuration (irreversible). |

---

## License

This project is open source and built for educational and demonstration purposes. Base HTML/CSS template assets originate from [TemplatesJungle](https://templatesjungle.com/).
