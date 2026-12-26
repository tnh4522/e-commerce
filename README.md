<div align="center">

<img src="public/frontend/images/logo.png" alt="FoodMart Logo" width="220" />

# FoodMart — Organic Grocery E-Commerce Platform

**A full-featured React e-commerce storefront, multi-role marketplace portal, AI recipe assistant, and offline-resilient web application.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Ant Design](https://img.shields.io/badge/Ant_Design-5.18-0170FE?style=flat-square&logo=antdesign&logoColor=white)](https://ant.design/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-1.5_Flash-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev/)
[![Tests](https://img.shields.io/badge/Tests-24%20Passing-2EA44F?style=flat-square&logo=jest&logoColor=white)](#testing--quality-assurance)
[![Offline Resilient](https://img.shields.io/badge/Resilience-Circuit_Breaker_%2B_Offline_Store-F59E0B?style=flat-square)](#architecture--resilience-layer)

[Quick Start](#quick-start) · [Features](#key-features) · [Architecture](#architecture--resilience-layer) · [Demo Accounts](#demo-accounts) · [API Contract](#rest-api-contract) · [Testing](#testing--quality-assurance)

</div>

---

## Overview

**FoodMart** is a modern organic grocery e-commerce platform built with React. Designed to demonstrate end-to-end digital commerce workflows alongside production-minded frontend engineering, FoodMart combines a customer-facing grocery storefront with dedicated **Seller** and **Admin** portals, a multimodal **Google Gemini AI Recipe Finder**, a **Wikidata SPARQL Culinary Explorer**, and a **3-tier Frontend API Resilience Layer**.

Thanks to its embedded Circuit Breaker, client-side `localStorage` CRUD engine, and Axios Mock API router, the entire platform runs **out of the box with zero backend setup** while seamlessly connecting to a live REST API (`http://localhost:8080/api/`) whenever one is available.

---

## Key Features

### Customer Storefront
- **Editorial Home Experience**: Auto-playing hero carousel, department category slider, tabbed trending products grid, promotional banners, newsletter opt-in, and recent blog stories.
- **Catalog Search, Filtering & Sorting**: Real-time header search dropdown, full storefront catalog (`/shop`), and department views (`/shop-category/:id`) with sorting by name (`A–Z`, `Z–A`) and USD price (`Low–High`, `High–Low`).
- **Interactive Product Cards**: Reactive quantity controls (`-` / `+` with input sanitization), one-click wishlist toggles, confirmation modals, and defensive image fallbacks.
- **Comprehensive Product Detail Page (`/product/detail/:id`)**: Multi-angle Swiper gallery with synced thumbnail selector, SKU & stock badges, discount display, origin/nutrition specifications table, customer reviews tab, related products slider, and **Buy Now** / **Add to Cart** actions.
- **Shopping Cart & Checkout Pipeline**: Persistent cart synchronized across tabs and header badges via custom `cartUpdated` events, validated billing forms, PayOS HMAC-SHA256 payment request integration (`/payment`), EmailJS confirmation dispatch, and customer order tracking (`/order`, `/order/detail`).
- **Account Management**: Registration (`/register`), authentication (`/login`), editable user profile with avatar upload (`/account`), and personal wishlist (`/wish-list`).

### Role-Based Management Portals
Protected by `ProtectedRoute` access guards in [`src/index.js`](src/index.js):
- **Admin Dashboard (`level: 1`)**: Full user directory and profile editing (`/admin`, `/admin/update/:id`) with safeguards preventing Admin/Seller deletion, plus complete editorial blog CRUD (`/admin/manage-blog`, `/admin/add-blog`, `/admin/update-blog/:id`).
- **Seller Center (`level: 2`)**: Product inventory management with multi-image uploads and status/discount controls (`/seller`, `/seller/add-product`, `/seller/update/:id`), alongside order fulfillment tracking (`/seller/manage-order`).

### AI & Open Data Integrations
- **AI Recipe Finder (`/gemini-modal`)**: Upload an image of fresh produce or a prepared dish to receive a structured recipe—complete with dish title, parsed ingredient checklist, and numbered preparation steps—powered by `@google/generative-ai` (`gemini-1.5-flash`) with an automatic offline fallback recipe.
- **Culinary Journal & Global Dish Explorer (`/blog`)**: Queries the live Wikidata SPARQL endpoint to browse international dishes with dynamic country filtering and pagination, paired with local editorial articles (`/blog/detail/:id`).

### Frontend Engineering & Resilience
- **Circuit Breaker + Offline Store**: Automatically detects backend outages, fast-fails requests in milliseconds, and serves persistent client-side CRUD from `localStorage` with schema versioning (`2.0-en`).
- **React Error Boundary**: Isolates unexpected component crashes with graceful recovery controls (reload page, return home, restore default seed data, and toggleable developer stack trace).

---

## Architecture & Resilience Layer

FoodMart implements a **three-tier data resilience strategy** coordinated across [`src/services/dataService.js`](src/services/dataService.js), [`src/components/API/API.js`](src/components/API/API.js), and [`src/services/resilience/`](src/services/resilience/).

### Request Routing Flow

```mermaid
flowchart TD
    UI["React UI Components"] --> DS["dataService / Axios API Instance (3.5s timeout)"]
    DS --> CB{"Circuit Breaker State"}
    CB -- "CLOSED / HALF_OPEN" --> API["Tier 1: Backend REST API (localhost:8080/api)"]
    API -- "2xx Success" --> REC["Record Success & Return Live Data"]
    API -- "Timeout / Network / 5xx" --> FAIL["Record Failure & Trip Breaker"]
    CB -- "OPEN (Fast-Fail)" --> MOCK["Tier 2: Mock API Router & Offline Store (localStorage CRUD, v2.0-en)"]
    FAIL --> MOCK
    MOCK -- "Fallback Needed" --> JSON["Tier 3: Static JSON Assets (/public/frontend/data/*.json)"]
    MOCK -- "Served Locally" --> RES["Return Axios Response (x-served-by: foodmart-api-resilience-layer)"]
```

### Circuit Breaker Lifecycle

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN : 2 consecutive failures (network, timeout, or 5xx)
    OPEN --> HALF_OPEN : 15s cooldown elapsed or probeBackend()
    HALF_OPEN --> CLOSED : Probe request succeeds
    HALF_OPEN --> OPEN : Probe request fails
```

### Resilience Configuration Defaults

| Parameter | Default Value | Location |
| --- | --- | --- |
| Request Timeout | `3,500 ms` | `src/components/API/API.js`, `src/services/dataService.js` |
| Failure Threshold | `2` consecutive failures | `src/services/resilience/circuitBreaker.js` |
| Cooldown Period | `15,000 ms` | `src/services/resilience/circuitBreaker.js` |
| Offline Store Schema Version | `2.0-en` | `src/services/resilience/offlineStore.js` |
| Synthetic Response Header | `x-served-by: foodmart-api-resilience-layer` | `src/services/resilience/mockApiHandlers.js` |

---

## Tech Stack

| Layer | Libraries & Frameworks |
| --- | --- |
| **Core** | React 18, Create React App (`react-scripts` 5.0.1), React Router v6 (`6.15`) |
| **UI & Styling** | Bootstrap `5.3`, React Bootstrap `2.8`, Bootstrap Icons, Ant Design `5.18`, `@ant-design/pro-components`, Material UI `5.14`, Sass, Styled Components |
| **Media & Motion** | Swiper `10.2`, Jarallax `2.1`, React LazyLoad |
| **Networking & Utilities** | Axios `1.5`, Day.js `1.11`, CryptoJS `4.1`, EmailJS (`@emailjs/browser` `3.11`) |
| **Generative AI** | Google Generative AI SDK (`@google/generative-ai`) |
| **Testing** | Jest, React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`) |

---

## Quick Start

### Prerequisites

- **Node.js** `>= 16.x` (Node `18 LTS` recommended)
- **npm** `>= 8.x`

### Local Installation

```bash
# 1. Clone the repository
git clone https://github.com/tnh4522/e-commerce.git
cd e-commerce

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Navigate to **[http://localhost:3000](http://localhost:3000)**.

> **Zero-Backend Startup:** No database or backend server is required to explore the full application. If `http://localhost:8080/api/` is not running, the Resilience Layer automatically switches to the embedded Offline Store seeded with 23 organic grocery products, 7 categories, 7 brands, 5 blog articles, 3 role accounts, and sample orders.

---

## Demo Accounts

Sign in at `/login` with any of the pre-seeded accounts below:

| Role | Role Level | Email | Password | Primary Portal |
| --- | :---: | --- | --- | --- |
| **Administrator** | `1` | `admin@foodmart.com` | `admin` | `/admin` |
| **Seller** | `2` | `seller@foodmart.com` | `seller` | `/seller` |
| **Customer** | `0` | `user@foodmart.com` | `user` | `/account` |

---

## Application Routes

| Access Level | Route | Component / Purpose |
| --- | --- | --- |
| **Public** | `/` | Home storefront |
| **Public** | `/shop` | Full product catalog with live search and sorting |
| **Public** | `/shop-category/:id` | Department-filtered catalog with sidebar navigation |
| **Public** | `/product/detail/:id` | Product detail page, specs, reviews & related items |
| **Public** | `/blog`, `/blog/page/:id` | Global culinary explorer (Wikidata SPARQL) |
| **Public** | `/blog/detail/:id`, `/single-blog` | Editorial blog article reader |
| **Public** | `/gemini-modal` | Google Gemini AI image-to-recipe assistant |
| **Public** | `/cart`, `/checkout`, `/payment`, `/thank-you` | Cart, checkout, payment gateway & order confirmation |
| **Public** | `/about`, `/contact`, `/login`, `/register` | Store information & authentication |
| **Authenticated** | `/account`, `/wish-list`, `/order`, `/order/detail` | Profile editor, saved items & order history |
| **Admin (`level: 1`)** | `/admin`, `/admin/update/:id` | User directory & account editor |
| **Admin (`level: 1`)** | `/admin/manage-blog`, `/admin/add-blog`, `/admin/update-blog/:id` | Editorial blog management |
| **Seller (`level: 2`)** | `/seller`, `/seller/add-product`, `/seller/update/:id` | Product inventory CRUD |
| **Seller (`level: 2`)** | `/seller/manage-order` | Order fulfillment table |
| **Fallback** | `*` | Custom 404 Not Found page |

---

## REST API Contract

Both the live backend (`http://localhost:8080/api/`) and the client-side mock router ([`src/services/resilience/mockApiHandlers.js`](src/services/resilience/mockApiHandlers.js)) adhere to the following endpoints:

| Domain | Method & Endpoint | Description |
| --- | --- | --- |
| **Products** | `GET /product/list` | Fetch full product catalog |
| **Products** | `GET /product/detail/:id` | Fetch single product details |
| **Products** | `POST /product/cart` | Resolve product records for cart ID/quantity map |
| **Products** | `POST /product/add` | Create a new product listing |
| **Products** | `POST /product/update/:id` | Update an existing product |
| **Products** | `DELETE /product/:id` | Remove a product listing |
| **Taxonomy** | `GET /category`, `GET /brand` | List product categories and brands |
| **Blogs** | `GET /blog/list`, `GET /blog/detail/:id` | List articles or fetch a single article |
| **Blogs** | `POST /blog/add`, `POST /blog/update/:id`, `DELETE /blog/:id` | Create, update, or delete articles |
| **Users** | `POST /user/login`, `POST /user/register` | Authenticate or register a user |
| **Users** | `GET /user/list`, `GET /user/detail/:id`, `POST /user/update/:id`, `DELETE /user/:id` | Admin/profile user CRUD |
| **Orders** | `GET /order/list`, `GET /order/detail/:id`, `POST /order/add`, `POST /order/status` | Order listing, creation, detail lookup, and status updates |

---

## Project Structure

```text
e-commerce/
├── public/
│   ├── index.html                        # Root HTML template, fonts, CDN styles & SVG sprite
│   └── frontend/
│       ├── css/                          # Normalized & vendor stylesheets
│       ├── data/                         # Tier-3 static JSON fallbacks (products, categories, brands, blogs)
│       ├── images/                       # Public assets & brand logo
│       └── js/                           # Legacy template plugins & scripts
├── src/
│   ├── App.js                            # Shared page shell (Header + main view + Footer)
│   ├── App.test.js                       # Application layout smoke test
│   ├── index.js                          # BrowserRouter, ProtectedRoute & ErrorBoundary setup
│   ├── ecommerce_api.sql                 # Optional MySQL/MariaDB database schema & English seed dump
│   ├── services/
│   │   ├── dataService.js                # Multi-tier catalog, blog & cart data service
│   │   └── resilience/
│   │       ├── circuitBreaker.js         # CLOSED / OPEN / HALF_OPEN state machine
│   │       ├── mockApiHandlers.js        # Offline Axios route handler & synthetic response builder
│   │       ├── offlineStore.js           # Versioned localStorage CRUD engine
│   │       ├── seedData.js               # Default English products, categories, brands, blogs, users & orders
│   │       └── resilience.test.js        # Unit tests for resilience layer & ErrorBoundary
│   └── components/
│       ├── API/                          # Axios instance, timeout enforcement & interceptors
│       ├── Account/                      # Login & MyAccount profile page
│       ├── Admin/                        # AdminPage, UpdateUser, ManageBlogs, AddBlog & UpdateBlog
│       ├── Blog/                         # Blog (Wikidata SPARQL), BlogDetail, SingleBlog, comments & ratings
│       ├── Cart/                         # Shopping cart management
│       ├── Category/                     # ShopCategory & SideBar filters
│       ├── Error/                        # FormError validation display
│       ├── HomePage/                     # Banner, Category, TrendingProduct, BannerCenter, GetDiscount & RecentBlog
│       ├── Layout/                       # Global Header (search + cart badge) & Footer
│       ├── Member/                       # User registration
│       ├── Modal/                        # Action confirmation modal
│       ├── Order/                        # Checkout, Payment, OrderList & OrderDetail
│       ├── Page/                         # About, Contact, WishList, ThankYou & NotFound
│       ├── Product/                      # ProductItem, SingleProduct, ProductInfo & RelatedProduct
│       ├── Resilience/                   # ErrorBoundary & OutageBanner
│       ├── Sendmail/                     # EmailJS order inquiry form
│       ├── gemini/                       # Google Gemini AI Recipe Finder
│       ├── seller/                       # SellerPage, AddProduct, UpdateProduct & ManageOrder
│       ├── shop/                         # Shop catalog & ShopPagination
│       └── utils/                        # cartUtils, productUtils, imageUtils & localization.test.js
└── package.json
```

---

## Backend & Database Setup (Optional)

To pair the frontend with a live REST API and relational database:

1. Create a MySQL / MariaDB database named `ecommerce_api`.
2. Import [`src/ecommerce_api.sql`](src/ecommerce_api.sql) to initialize all tables and English sample data.
3. Start your REST backend service on `http://localhost:8080/api/`. Once reachable, the Circuit Breaker automatically transitions back to `CLOSED` and serves live backend data.

> **Security & Production Notice:** Demo keys currently referenced in [`src/components/Order/Checkout.js`](src/components/Order/Checkout.js) (PayOS), [`src/components/Sendmail/SendMailOrder.js`](src/components/Sendmail/SendMailOrder.js) (EmailJS), and [`src/components/gemini/gemini_modal.js`](src/components/gemini/gemini_modal.js) (Google Gemini) are intended solely for local development and demonstration. Before deploying to production, rotate credentials and move all secret signing/API operations behind a backend proxy or environment variables (`REACT_APP_*`).

---

## Testing & Quality Assurance

Run the full unit test suite once (CI mode):

```bash
npm test -- --watchAll=false
```

Create a production bundle to verify compilation:

```bash
npm run build
```

### Test Coverage Overview (`3` suites · `24` passing tests)

| Test Suite | Scope |
| --- | --- |
| [`src/App.test.js`](src/App.test.js) | Verifies top-level storefront layout rendering without outage banners |
| [`src/components/utils/localization.test.js`](src/components/utils/localization.test.js) | Validates USD currency formatting (`en-US`), product/category normalization, default descriptions, and Offline Store schema versioning (`2.0-en`) |
| [`src/services/resilience/resilience.test.js`](src/services/resilience/resilience.test.js) | Validates Circuit Breaker state transitions & subscriber notifications, Offline Store CRUD/auth/orders, Mock API routing (including PayOS), and Error Boundary crash isolation |

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Launches the development server at `http://localhost:3000` with hot reload |
| `npm test` | Runs the Jest test runner in interactive watch mode |
| `npm run build` | Builds a minified, production-optimized bundle in `build/` |
| `npm run eject` | Exposes underlying Create React App webpack/Babel configs (irreversible) |

---

## Contributing

Contributions, issue reports, and feature suggestions are welcome:

1. Fork the repository and create a feature branch (`git checkout -b feat/your-feature`).
2. Keep all code, comments, UI copy, and tests in clean English.
3. Ensure `npm test -- --watchAll=false` and `npm run build` pass without errors.
4. Open a pull request with a clear summary of your changes.

---

## License & Acknowledgments

This project is open source and intended for educational and portfolio demonstration purposes. Base visual template assets originate from [TemplatesJungle](https://templatesjungle.com/).
