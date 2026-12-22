# MiniStore

A complete, modern, responsive Mini E-commerce Store built with Next.js (App Router), React, Tailwind CSS, and MongoDB. Customers can browse products, search and filter, view product details, add items to a cart, and place simulated orders. Includes an admin dashboard for managing products and orders.

> **Note:** This is a functional learning/starter application. It uses a simple, cookie-based admin authentication mechanism intended for development only — not for production.

## Features

### Customer Experience
- **Homepage** — Hero section, featured products, category browsing, new arrivals, promotional banners, and a professional footer.
- **Product Listing** — Responsive product grid with search by name, filter by category, sort by price (low→high / high→low), and a product count.
- **Product Details** — Image gallery, name, description, price, stock availability, quantity selector, Add to Cart, and related products.
- **Shopping Cart** — Add/remove products, increase/decrease quantities, automatic subtotal, total item count, localStorage persistence, empty cart state, and continue shopping.
- **Checkout** — Simulated checkout form (name, email, phone, address) with validation, order summary, and a Place Order button.
- **Order Confirmation** — Order status page showing order number, total, items, and shipping details.

### Admin Dashboard
- Dashboard stats: total products, total orders, total revenue, recent orders.
- Product management: add, edit, and delete products.
- Order management: view all orders and update status (Pending → Processing → Delivered / Cancelled).
- Simple admin login (development only).

### Technical
- Next.js App Router (Server & Client Components)
- MongoDB + Mongoose with reusable connection (handles dev hot reload)
- Next.js API Routes / Server Actions
- React Context API for cart state (persisted in localStorage)
- Lucide React icons
- Next.js Image component
- Tailwind CSS (responsive, mobile-first design)
- Form validation and error handling

## Technologies Used

| Technology | Purpose |
|------------|---------|
| [Next.js 16](https://nextjs.org/) | App Router, API routes, production builds |
| [React 19](https://react.dev/) | UI library |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [MongoDB](https://www.mongodb.com/) | Database |
| [Mongoose](https://mongoosejs.com/) | ODM / data modeling |
| [Lucide React](https://lucide.dev/) | Icons |
| [next/image](https://nextjs.org/docs/api-reference/next/image) | Optimized images |
| localStorage | Cart persistence |

## Screenshots

> Add screenshots here of:
> - Homepage (hero, featured, categories)
> - Product listing with filters
> - Product detail page
> - Shopping cart
> - Checkout
> - Admin dashboard

## Installation Instructions

### Prerequisites
- Node.js (v18 or later)
- npm
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### 1. Clone / open the project
```bash
cd /home/mm/Projects/E-commerce-store
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/ministore?retryWrites=true&w=majority
ADMIN_PASSWORD=admin123
```

### 4. Seed sample products
```bash
npm run seed
```

This populates MongoDB with 12 realistic sample products across Apparel, Accessories, Home, and Electronics categories.

### 5. Run locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build for production
```bash
npm run build
npm start
```

## Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `MONGODB_URI` | Yes | MongoDB connection string | `mongodb+srv://...` |
| `ADMIN_PASSWORD` | Yes | Password for admin login (dev only) | `admin123` |

See `.env.example` for a template.

## MongoDB Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or run MongoDB locally.
2. Get your connection string (SRV URI).
3. Add it to `.env.local` as `MONGODB_URI`.
4. Run `npm run seed` to load sample products.

## How to Seed Sample Products

```bash
npm run seed
```

This runs `scripts/seed.js`, which:
- Connects to MongoDB via `lib/db.js`
- Clears existing products
- Inserts 12 sample products across 4 categories
- Reports how many products were seeded

Sample categories: Apparel, Accessories, Home, Electronics.

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure .env.local (see .env.example)
cp .env.example .env.local
# edit .env.local with your MONGODB_URI and ADMIN_PASSWORD

# 3. Seed the database
npm run seed

# 4. Start the dev server
npm run dev

# 5. Visit http://localhost:3000
```

## Admin Access

1. Go to [http://localhost:3000/admin](http://localhost:3000/admin)
2. Enter the admin password from `ADMIN_PASSWORD` in `.env.local`
3. Manage products and orders from the dashboard

> ⚠️ **Admin authentication limitations (development only):**
> - Uses a single shared password from `ADMIN_PASSWORD`.
> - The session cookie is signed and lasts 24 hours. The admin API routes check it.
> - No user accounts, rate limiting, or role-based access.
> - **Do not expose admin credentials in client-side code.** The password is checked server-side only.
> - Replace with a proper authentication system (e.g., NextAuth.js / Clerk) before production.

## Project Folder Structure

```
ministore/
├── app/                      # Next.js App Router
│   ├── layout.jsx            # Root layout (Navbar, Footer, CartProvider)
│   ├── page.jsx              # Homepage
│   ├── globals.css           # Tailwind imports + base styles
│   ├── cart/
│   │   └── page.jsx          # Shopping cart
│   ├── checkout/
│   │   └── page.jsx          # Checkout page
│   ├── order/
│   │   └── [orderNumber]/
│   │       └── page.jsx      # Order confirmation
│   ├── products/
│   │   ├── page.jsx          # Product listing (search/filter/sort)
│   │   └── [slug]/
│   │       └── page.jsx      # Product details
│   ├── api/
│   │   ├── products/
│   │   │   ├── route.js      # GET list / POST create
│   │   │   └── [id]/
│   │   │       └── route.js  # GET / PUT / DELETE single product
│   │   ├── orders/
│   │   │   ├── route.js      # POST create / GET list
│   │   │   └── [id]/
│   │   │       └── route.js  # GET / PUT update status
│   │   └── admin/
│   │       ├── login/
│   │       │   └── route.js  # Admin login (sets session cookie)
│   │       ├── logout/
│   │       │   └── route.js  # Admin logout
│   │       └── stats/
│   │           └── route.js  # Dashboard stats
│   └── admin/
│       ├── login/
│       │   └── page.jsx      # Admin login (outside the guard)
│       └── (protected)/
│           ├── layout.jsx    # Admin layout + auth guard
│           ├── page.jsx      # Dashboard stats
│           ├── orders/
│           │   └── page.jsx  # Order management
│           └── products/
│               └── page.jsx  # Product management (add/edit/delete)
├── components/               # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── ProductPurchaseControls.jsx
│   └── SectionHeader.jsx
├── context/                  # React Context
│   └── CartContext.jsx       # Cart state + localStorage persistence
├── lib/                      # Utilities
│   ├── db.js                 # Reusable MongoDB connection
│   ├── adminStats.js         # Dashboard numbers
│   ├── serialize.js          # Plain data for Client Components
│   └── adminAuth.js          # Simple admin auth (dev only)
├── models/                   # Mongoose models
│   ├── Product.js
│   └── Order.js
├── scripts/
│   └── seed.js               # Seed script for sample products
├── public/                   # Static assets
├── .env.example              # Environment variable template
├── .env.local                # Your local env (create from example)
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Future Improvements

- Replace simple admin auth with NextAuth.js, Clerk, or a proper session-based auth system.
- Integrate a real payment gateway (Stripe, PayPal) instead of simulated checkout.
- Add user accounts, login, and order history.
- Add image upload for products (via Cloudflare R2 / S3 / Uploadthing).
- Add product reviews and ratings.
- Add email notifications (Resend / Nodemailer) on order placement.
- Add pagination for product listings and admin order tables.
- Add more sorting/filtering options (by rating, newest, on sale).
- Add a wishlist feature.
- Add server-side caching (Redis) for frequently accessed data.
- Add automated tests (Jest / React Testing Library / Playwright).
- Deploy to Vercel with a production MongoDB instance.

## License

MIT