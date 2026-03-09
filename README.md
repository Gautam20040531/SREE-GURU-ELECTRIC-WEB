# ⚡ SREE GURU ELECTRIC — Premium eCommerce Website

> **A Samsung × Apple × Amazon hybrid premium eCommerce website for electrical & electronics products.**

## 🏪 Brand Details
- **Shop Name:** SREE GURU ELECTRIC
- **Location:** Sarada Pally (Amtala), Duttapukur, North 24 Pgs
- **Theme:** Electric Blue (#0057FF), Deep Green, White, Soft Grey
- **Font:** Inter (Google Fonts)

---

## ✅ Completed Features

### 🖥️ Frontend (HTML5 + CSS3 + Vanilla JavaScript)

#### 1. Homepage (`index.html`)
- **Glassmorphism Sticky Navbar** — Logo, search bar, category dropdown, cart icon, user auth, mobile responsive
- **Hero Slider** — 3-slide auto-rotating hero with premium gradient backgrounds, smooth transitions
- **Animated Marquee Banner** — Scrolling promotional messages
- **Category Section** — 6 category cards with hover lift + gradient animations
- **Featured Products** — Handpicked product cards with dynamic loading
- **Promotional Banners** — Grid layout promo cards (Smart Home, Premium Fans, LED Lighting)
- **All Products Section** — Full product grid with:
  - Category filter tabs
  - Sort by (price, rating, discount)
  - 30 demo products across 6 categories
- **Trust Section** — Free delivery, genuine products, easy returns, 24/7 support
- **Premium Footer** — 4-column layout with links, contact info, social media
- **WhatsApp Floating Button** — Direct chat integration
- **Scroll-to-Top Button** — Smooth scroll with visibility toggle
- **Product Quick View Modal** — Full product details in overlay modal
- **Toast Notifications** — Success/error/warning toasts

#### 2. Authentication
- **Login Page** (`login.html`) — Glassmorphism card, email/password validation, demo credentials shown
- **Register Page** (`register.html`) — Full registration form, password confirmation, duplicate email check

#### 3. Cart Page (`cart.html`)
- Update quantity (+/-)
- Remove items
- Auto-calculated subtotal, discount, GST (18%), total
- Proceed to checkout button
- Empty cart state with CTA

#### 4. Checkout Page (`checkout.html`)
- Full address form (name, phone, email, address, city, PIN, state, landmark)
- 3 Payment options (UPI, Card, COD) with radio-style selection
- Order summary sidebar with item list
- **Order success overlay animation** with order ID

#### 5. Admin Dashboard (`dashboard.html`)
- **Secure access** — Admin role check, redirects non-admins
- **Overview Panel** — Total products, orders, revenue, pending orders (stat cards)
- **Product Management** — Full product table with delete functionality
- **Add Product Form** — Complete form to add new products to inventory
- **Order Management** — View all orders, filter by status, update status (Pending → Delivered)
- **User Management** — View users, block/unblock functionality

### 🎨 UI/UX Features
- ✅ Smooth scroll animations (Intersection Observer)
- ✅ Card hover lift effects with premium shadows
- ✅ Button glow hover effects
- ✅ Glassmorphism navbar with backdrop blur
- ✅ Gradient text effects
- ✅ Loading skeleton animations
- ✅ Page transition fade-in
- ✅ Preloader animation with bolt icon
- ✅ Fully responsive (Mobile + Tablet + Desktop)
- ✅ Professional micro-interactions
- ✅ Toast notification system

---

## 📄 Page URIs

| Page | Path | Description |
|------|------|-------------|
| Home | `index.html` | Main store page with all sections |
| Login | `login.html` | User login page |
| Register | `register.html` | New user registration |
| Cart | `cart.html` | Shopping cart management |
| Checkout | `checkout.html` | Order placement with address & payment |
| Dashboard | `dashboard.html` | Admin panel (requires admin login) |

---

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@sreeguruelectric.com | admin123 |
| **Customer** | demo@example.com | demo123 |

---

## 📦 Product Categories (30 Products)

| Category | Count | Sample Brands |
|----------|-------|---------------|
| Ceiling Fans | 5 | Havells, Orient, Crompton, Atomberg, Bajaj |
| LED Lights | 6 | Philips, Syska, Wipro, Havells, Surya |
| Switches & Boards | 5 | Legrand, Havells, Schneider, Anchor, GM |
| Electronics Gadgets | 5 | Realme, boAt, Portronics, Ambrane, Noise |
| Electrical Accessories | 5 | Cona, Havells, Polycab, Anchor, Finolex |
| Premium Smart Devices | 4 | Wipro, Atomberg, Philips, Syska |

---

## 🗄️ Data Models

### Products Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique product ID |
| name | text | Product name |
| category | text | Product category |
| price | number | Original price (INR) |
| discount | number | Discount percentage |
| rating | number | Star rating (1-5) |
| reviews | number | Number of reviews |
| image | text | Product image URL |
| description | text | Product description |
| stock | number | Available stock |
| featured | bool | Featured flag |
| brand | text | Product brand |

### Users Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | User ID |
| name | text | Full name |
| email | text | Email address |
| password | text | Password |
| phone | text | Phone number |
| role | text | customer / admin |
| blocked | bool | Blocked status |
| address | text | Delivery address |

### Orders Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Order ID |
| user_id | text | User reference |
| customer_name | text | Customer name |
| customer_email | text | Customer email |
| customer_phone | text | Customer phone |
| address | text | Delivery address |
| items | text | JSON cart items |
| subtotal | number | Subtotal amount |
| gst | number | GST amount |
| total | number | Total amount |
| payment_method | text | UPI/Card/COD |
| status | text | Order status |

---

## 🚀 Storage & API

- **Data Persistence:** RESTful Table API (`tables/{table_name}`)
- **Cart Storage:** localStorage (client-side)
- **Auth Session:** localStorage (client-side)
- **Wishlist:** localStorage (client-side)

---

## 🔧 Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, Grid, Flexbox, glassmorphism, animations
- **Vanilla JavaScript** — No frameworks, pure DOM manipulation
- **Inter Font** — Google Fonts
- **Font Awesome 6** — Icons
- **RESTful Table API** — Data persistence

---

## 📝 Features Not Yet Implemented

- Real payment gateway integration (Razorpay structure is ready)
- Order email notifications
- Product image upload in dashboard
- Product edit functionality (currently only add/delete)
- Order invoice/receipt PDF generation
- Forgot password recovery flow
- Product reviews & ratings by users
- Address book management
- Order tracking with timeline

---

## 🚧 Recommended Next Steps

1. **Integrate Razorpay** — Replace demo payment with live Razorpay checkout
2. **Add product edit** — Inline editing or modal form for product updates
3. **Email notifications** — Integrate email service for order confirmations
4. **Image upload** — Add image upload capability in admin dashboard
5. **Order tracking** — Add shipment tracking with timeline UI
6. **User reviews** — Allow customers to rate and review products
7. **Analytics dashboard** — Add charts for sales trends and revenue graphs
8. **SEO optimization** — Add meta tags, structured data, sitemap
