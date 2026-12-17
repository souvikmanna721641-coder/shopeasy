# ShopEasy – E-Commerce Application (Internship MVP)

A beginner-friendly full-stack shopping application based on the supplied internship scope document. It uses HTML, CSS and vanilla JavaScript on the frontend, Node.js/Express for REST APIs, SQLite for storage, bcrypt for password hashing and JWT for authentication.

## Requirements
- Node.js 18 or newer
- npm

## Setup
1. Extract the project ZIP and open the `shopeasy` folder in VS Code.
2. Open a terminal in that folder and run `npm install`.
3. Copy `.env.example` to `.env` and change `JWT_SECRET` and the admin password.
4. Run `npm run init-db` to create the SQLite database and insert sample categories, 15 products and the admin user.
5. Run `npm start`.
6. Open `http://localhost:3000` in your browser.

The SQLite database is created at `server/shopeasy.db` automatically. `npm run init-db` can be run again safely; it adds seed products only if the product table is empty.

## Initial administrator login
- Email: `admin@shopeasy.com`
- Password: `Admin@123`

Change these values in `.env` before using the application. The credentials above are for local development only.

## Main features
- Customer registration and login; bcrypt password hashes and JWT tokens.
- Product catalogue, search, category filter, pagination and price sorting.
- Customer cart with quantity and stock validation.
- Checkout with validated shipping fields and Cash on Delivery.
- Order creation uses a SQLite transaction, stores purchase-time unit prices, reduces stock and clears the cart.
- Customer order history and order detail.
- Admin product/category management, all-order view, status update and dashboard counts.
- Responsive layout for mobile and desktop.

## API overview
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Login | Current user |
| GET | `/api/products` | Public | List/search/filter/sort/page products |
| GET | `/api/products/:id` | Public | Product detail |
| POST/PUT/DELETE | `/api/products[/ :id]` | Admin | Product management |
| GET | `/api/categories` | Public | List categories |
| POST/PUT/DELETE | `/api/categories[/ :id]` | Admin | Category management |
| GET/POST | `/api/cart` | Customer | View/add cart item |
| PUT/DELETE | `/api/cart/:itemId` | Customer | Update/remove cart item |
| POST | `/api/orders` | Customer | Checkout/place order |
| GET | `/api/orders` | Customer | My orders |
| GET | `/api/orders/:id` | Owner/Admin | Order details |
| GET | `/api/admin/orders` | Admin | All orders |
| PATCH | `/api/admin/orders/:id/status` | Admin | Update status |
| GET | `/api/admin/stats` | Admin | Dashboard counts |

Prices are stored as integer paise in SQLite to avoid floating-point currency errors. The frontend displays INR.

## Project structure
```text
shopeasy/
├── server/
│   ├── app.js
│   ├── db.js
│   ├── schema.sql
│   └── seed.js
├── public/
│   ├── css/style.css
│   ├── js/app.js
│   └── index.html
├── .env.example
├── package.json
└── README.md
```

## Notes / limitations
- This is an educational MVP, not a production payment or commerce platform.
- Only Cash on Delivery is implemented; no Razorpay/Stripe integration, email/SMS, GST, courier integration, seller accounts, wishlist or reviews.
- Product images use external image URLs. Replace them with your own permitted image URLs if needed.
- For production, add stronger rate limiting, CSRF strategy where applicable, security headers, stricter validation, HTTPS, backups and a production-grade secret manager.
- The internship document asks students to understand and explain their own code. Use this project as a learning base and test each API in Postman before your viva.
