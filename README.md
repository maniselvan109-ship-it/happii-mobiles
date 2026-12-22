# HAPPII MOBILES & PHOTO FRAMES — Full-Stack E-Commerce & Service Platform

A complete, production-ready full-stack website and business management application built for **HAPPII MOBILES & PHOTO FRAMES** (Masanapuram, Tamil Nadu, India).

- **Location**: Masanapuram Bus Stop Opp., Kadaladi Main Road, Tamil Nadu — 623120.
- **WhatsApp / Contact**: +91 8248633903 (918248633903)
- **Primary Business Lines**:
  1. Mobile Service, Screen & Hardware Repair
  2. Custom Photo Frames & Gift Printing Studio
  3. Flex & Banner Printing with live Sq.Ft Calculator
  4. Mobile Accessories & 9D Tempered Glass
  5. Digital & e-Sevai citizen services

---

## 1. Key Features

### 🌟 Customer-Facing Features
- **Modern Festive & Premium Branding**: Deep purple hero sections, magenta/fuchsia accents, and golden offer highlights inspired by Tamil Nadu business branding and festive celebration posters.
- **English-Only Interface**: Clear English titles, descriptions and navigation throughout the website.
- **Dedicated Custom Photo Frame Studio (`/photo-frames`)**:
  - Live preview of frame styles (Teak Wood, Acrylic LED, Multi-photo Collage, Royal Gold).
  - Sizes from `6x8` to `20x30 inch`.
  - Photo upload with MIME validation & 15MB limit.
  - Live calculation with automatic discount application.
- **Interactive Flex & Banner Estimator (`/flex-printing`)**:
  - Transparent square foot calculation: $\text{Width} \times \text{Height} \times \text{Quantity} \times \text{Rate} + \text{Design Cost}$.
  - Material options: Normal Flex, Heavy Star Flex, Backlit Glow Sign, and Vinyl.
- **Mobile Repair Booking (`/book-repair` & `/mobile-service`)**:
  - Categorized repair issues (Screen combo, battery, charging port, water damage, software).
  - "Starting from" pricing with diagnostic transparency.
  - Generates unique reference code (`REP-YYYYMMDD-XXX`).
- **Product Catalog & Search (`/products`, `/accessories`)**:
  - Instant category filtering, price sorting, and live search.
  - Product detail pages (`/products/[slug]`) with image gallery, variant selectors, stock availability badges, and related recommendations.
- **Customer Accounts (`/account`)**:
  - Customer registration and sign-in with hashed passwords and a separate HTTP-only session cookie.
  - Account page with recent orders associated with the customer's email address.
- **Full Slide-Over Cart (`CartDrawer`)**:
  - Free delivery progress indicator (Free over ₹500).
  - Instant WhatsApp checkout.
- **WhatsApp Click-to-Chat Integration**:
  - Every order, repair request, and quotation generates a structured, prefilled WhatsApp message conforming strictly to the requested business format.
  - Orders are safely recorded in the database **before** WhatsApp opens.
  - Orders are marked as `Awaiting WhatsApp Confirmation` until confirmed by the store.
- **Public Order Tracking (`/track-order`)**:
  - Lookup by Order ID + secure random token or verified phone number.
  - Customer phone numbers and addresses are masked to preserve privacy.
  - Progress timeline with timestamped event history.

---

### 🛡️ Secure Admin Dashboard (`/admin`)
- **Real Database Metrics**: Live counts of total orders, awaiting WhatsApp confirmation, active repairs, flex quotations, low-stock warnings, and gross sales.
- **Product & Category CRUD (`/admin/products`, `/admin/categories`)**:
  - Multi-image uploads stored in `public/uploads/` with unguessable filenames.
  - SKU, cost price (private for shop owner), selling price, and offer price.
  - Product variants (color, size, model) with price differentials.
  - Quick-add catalog categories for photo frames, mobile accessories, wedding/birthday/death/kaathu kuthu/house warming/shop-name flex, and lighting boards with or without a panel.
- **Order Management & Fulfillment (`/admin/orders`, `/admin/orders/[id]`)**:
  - Order status pipeline: `ORDER_CREATED` → `AWAITING_WHATSAPP_CONFIRMATION` → `CONFIRMED` → `PROCESSING` → `IN_PROGRESS` → `READY_FOR_PICKUP` → `OUT_FOR_DELIVERY` → `DELIVERED` → `CANCELLED`.
  - Timestamped audit log on every status update.
  - Direct WhatsApp button for admin to notify customer with status updates.
  - Immutable order item snapshots (subsequent product price changes never alter existing orders).
- **Mobile Repairs Manager (`/admin/repairs`)**:
  - Track device diagnostics, estimated cost, final bill, and technician notes.
- **Custom Photo Frame Gallery (`/admin/frame-orders`)**:
  - Inspect customer-uploaded high-res images with instant download links.
- **Flex Quotations Manager (`/admin/flex-quotations`)**:
  - Review dimensions, total square feet, and proof approvals.
- **Promotions & Offers (`/admin/promotions`)**:
  - Manage live seasonal coupons (`CHRISTMAS15`, `NEWYEAR15`, `FREESHIELD`) and holiday offer banners.
- **Inventory & Stock Adjustments (`/admin/inventory`)**:
  - Track low-stock items and record stock intake/outgoing logs.
- **Customer Directory (`/admin/customers`)**:
  - Patrons list with direct WhatsApp conversation links.
- **Master Store Settings (`/admin/settings`)**:
  - Update shop phone, WhatsApp number, flex sq.ft rates, delivery charges, announcement bar, and UPI IDs without touching code.
- **Website Themes (`/admin/appearance`)**:
  - Choose and apply one of 10 storefront color presets, including Tamil festival themes such as Pongal, Puthandu, Deepavali, Navaratri, Thaipusam, Vinayagar Chathurthi, and Ayudha Pooja.

---

## 2. Tech Stack

- **Framework**: Next.js 14 (App Router) & TypeScript
- **Styling**: Tailwind CSS with custom festive purple/magenta/gold palette
- **Icons**: Lucide React
- **ORM & Database**: Prisma ORM with SQLite for zero-config local dev & PostgreSQL schema for production (`prisma/schema.postgresql.prisma`)
- **Authentication**: JWT session verification with bcrypt password hashing, HTTP-only cookies, and rate-limited brute force protection
- **Forms & Validation**: Zod validation & React Hook Form concepts

---

## 3. Quick Start & Local Setup

### Prerequisites
- Node.js LTS (v18.x or v20.x or v24.x)
- npm or pnpm

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default `.env` configuration:
```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="happii-super-secret-jwt-key-2026-secure-token-918248633903"
NEXT_PUBLIC_SHOP_NAME="HAPPII MOBILES & PHOTO FRAMES"
NEXT_PUBLIC_WHATSAPP_NUMBER="918248633903"
NEXT_PUBLIC_PHONE="+91 8248633903"
NEXT_PUBLIC_LOCATION="Masanapuram Bus Stop Opp., Tamil Nadu, India"
```

### Step 3: Initialize Database & Seed Demo Data
```bash
npx prisma generate
npx prisma db push
node prisma/seed.js
```

### Step 4: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 4. Admin and Customer Login

- **Admin Login URL**: `/admin/login`
- **Email**: `admin@happii.com`
- **Password**: `AdminPassword@2026`
- **Customer Login / Registration**: `/account`

The admin credentials above are for local demo seeding only. Set `ADMIN_INITIAL_PASSWORD` before seeding to choose the initial admin password. Customer accounts are self-registered at `/account` and cannot use the admin login.

---

## 5. Automated Tests

Run the test suite:
```bash
node test/acceptance.test.js
```
The test suite verifies:
1. Admin authentication & bcrypt hash security
2. Product creation & category relations
3. Order placement & prefilled WhatsApp URL generation
4. Immutable price snapshots (existing orders stay unchanged when products are edited)
5. Timestamped order status audit logs
6. Repair booking generation
7. Square-foot calculation logic for flex printing

---

## 6. Production Deployment to PostgreSQL

To deploy to Supabase, Neon, Railway, or AWS RDS:
1. Update `DATABASE_URL` in `.env` with your PostgreSQL connection string:
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres?schema=public"
   ```
2. Push the schema to PostgreSQL:
   ```bash
   npx prisma db push --schema=prisma/schema.postgresql.prisma
   node prisma/seed.js
   ```
3. Run the Next.js production build:
   ```bash
   npm run build
   npm start
   ```
