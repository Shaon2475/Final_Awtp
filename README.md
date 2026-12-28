## Author

**Name:** Md. Salauddin Shaon
**ID:** 23-54463-3
**Course:** Advanced Web Technology Programming








# Product Inventory Dashboard

A responsive product inventory dashboard built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** and **Axios**. It connects to a **NestJS + PostgreSQL** REST API and demonstrates CSR, SSR and SSG side by side.

Built step by step across four labs:

| Lab | Topic | What was built |
|-----|-------|----------------|
| 01 | Components and Routing | Pages, `ProductCard`, Navbar, dynamic routes, `not-found` |
| 02 | API with Axios | Full CRUD with GET, POST, PATCH, PUT and DELETE |
| 03 | Tailwind CSS | Responsive layout, brand colors, dark mode, skeleton loaders |
| 04 | CSR, SSR and SSG | Three rendering strategies compared on the same data |

---

## Features

- **Browse products** with newest first, loading skeletons, error and empty states
- **Search** products by keyword
- **Filter by category** (category names with spaces are URL-encoded)
- **Product details** with all fields and a clear "Product not found" message on 404
- **Create** products with a reusable `ProductForm` and backend validation messages
- **Edit** a product with PUT (all editable fields)
- **Quick update** price and stock with PATCH
- **Toggle** active or inactive without reloading the page
- **Delete** with a confirmation prompt
- **Dashboard stats**: total products, active products, total stock
- **Responsive**: 1 column on mobile, 2 on tablet, 3 on desktop, with a collapsible mobile menu
- **Dark mode** with a saved preference and no hydration warning
- **Low stock** badge (stock below 10) and dimmed inactive products
- **Rendering demo** page comparing CSR, SSR and SSG

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16, React, TypeScript |
| Styling | Tailwind CSS v4 |
| HTTP client | Axios (async/await with try/catch) |
| Backend | NestJS, TypeORM |
| Database | PostgreSQL |

---

## Prerequisites

- Node.js **20.9 or newer**
- PostgreSQL, installed and running
- The NestJS Product Inventory API (Mid Lab Task 04)

---

## Getting Started

### 1. Start the backend

In the NestJS project, `src/main.ts` must listen on port **4000** and allow CORS from the frontend:

```ts
app.enableCors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
});
await app.listen(4000);
```

Then run it:

```bash
npm install
npm run start:dev
```

### 2. Start the frontend

```bash
cd product-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Production build (needed for the rendering demo)

```bash
npm run build
npm run start
```

The backend must be running **before** the build, because static pages fetch data while building.

---

## API Endpoints

Base URL: `http://localhost:4000`

Every response has the shape `{ message, count?, data }`. The product data is inside `data`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | All products, newest first |
| GET | `/products/search?keyword=` | Search by keyword |
| GET | `/products/category/:cat` | Products in a category |
| GET | `/products/:id` | One product |
| POST | `/products` | Create a product |
| PATCH | `/products/:id` | Partial update (for example price and stock) |
| PUT | `/products/:id` | Replace all editable fields |
| PATCH | `/products/:id/toggle` | Toggle active or inactive |
| DELETE | `/products/:id` | Delete a product |

### Product fields

| Field | Type | Notes |
|-------|------|-------|
| `id` | number | Auto-generated |
| `name` | string | Required |
| `description` | string or null | Optional |
| `price` | number | Required, must be positive. The API can send it as text, so the app uses `Number()` |
| `stock` | number | Optional, minimum 0, defaults to 0 |
| `category` | string | Required |
| `isActive` | boolean | Defaults to `true` |
| `createdAt`, `updatedAt` | string | Set by the backend |

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home with live stats |
| `/products` | Product list with search, category links and an Add Product button |
| `/products/new` | Create a product |
| `/products/[id]` | Details, price and stock update, toggle, edit link |
| `/products/[id]/edit` | Edit a product |
| `/products/category/[category]` | Products in one category |
| `/rendering` | Links to the three rendering demos |
| `/rendering/csr` | Client-Side Rendering |
| `/rendering/ssr` | Server-Side Rendering |
| `/rendering/ssg` | Static Site Generation |
| `/about` | About the project |
| `/help` | Help |

---

## Rendering Demo (CSR vs SSR vs SSG)

All three pages load the same products with Axios. Test them only in a **production build**, because development mode makes every page behave like SSR.

| | CSR | SSR | SSG |
|---|---|---|---|
| Where data is fetched | Browser, after the page loads | Server, on every request | Server, once at build time |
| Build route symbol | `○` | `ƒ` | `○` |
| Product names in View Source | No (only "Loading...") | Yes | Yes |
| `/products` request in Network tab | Visible (sent by the browser) | Not visible | Not visible |
| Time shown on refresh | Changes | Changes | Stays at build time |

**CSR** shows "Loading..." first, so a search engine or a user on a slow connection sees an empty page until the data arrives. **SSR** and **SSG** send the finished HTML with the first response.

---

## Project Structure

```
product-dashboard/
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   ├── not-found.tsx
    │   ├── about/
    │   ├── help/
    │   ├── products/
    │   │   ├── page.tsx
    │   │   ├── new/
    │   │   ├── category/[category]/
    │   │   └── [id]/
    │   │       ├── page.tsx
    │   │       └── edit/
    │   └── rendering/
    │       ├── page.tsx
    │       ├── csr/
    │       ├── ssr/
    │       └── ssg/
    ├── custom_components/
    │   ├── Navbar.tsx
    │   ├── ThemeToggle.tsx
    │   ├── Button.tsx
    │   ├── Alert.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductList.tsx
    │   ├── ProductForm.tsx
    │   ├── PriceStockForm.tsx
    │   └── RenderInfo.tsx
    ├── lib/
    │   └── api.ts
    └── types/
        └── product.ts
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

---

## Notes

- All requests use **Axios** with `async/await` and `try/catch`. Errors are shown on screen, and backend validation messages (which can be an array) are joined into one readable alert.
- PUT requests send only editable fields. Sending `id`, `createdAt` or `updatedAt` makes the backend answer 400.
- Dark mode uses a `dark` class on the `<html>` tag. The saved theme is restored before the first paint.

---
