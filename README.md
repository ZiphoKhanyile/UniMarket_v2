<div align="center">
<img src="docs/banner.svg" alt="UniMarket — student-only campus marketplace. Node, Express, Supabase, face-api.js." width="100%">
</div>

# UniMarket

> A full-stack campus marketplace web application built for Mangosuthu University of Technology (MUT) students to buy and sell items safely within the university community.

---

## Quick start

**Live demo:** https://unimarket-frontend.onrender.com/

Run it locally (Node 18+ and a Supabase project):

```bash
git clone https://github.com/ZiphoKhanyile/UniMarket_v2.git
cd UniMarket_v2/backend
npm install
cp .env.example .env     # fill in the values below
npm run dev              # API on http://localhost:3000/api
```

| Variable | Purpose |
| :-- | :-- |
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_KEY` | Service-role key. **Server only**, never in the frontend |
| `JWT_SECRET` | Long random string used to sign session tokens |
| `PORT` | API port (defaults to 3000) |
| `CLIENT_ORIGIN` | Frontend origin allowed by CORS (for example your Live Server URL) |

Then serve the `frontend/` folder with a static server (VS Code **Live Server** works) and open `login.html`.


---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Definition](#2-problem-definition)
3. [System Architecture](#3-system-architecture)
4. [Technologies Used](#4-technologies-used)
5. [Features](#5-features)
6. [Learning Units Covered](#6-learning-units-covered)
7. [API Endpoints](#7-api-endpoints)
8. [Database Schema](#8-database-schema)
9. [Security](#9-security)
10. [Entrepreneurship & Reflection](#10-entrepreneurship--reflection)
11. [Group Members](#11-group-members)
12. [Submission Details](#12-submission-details)

---

## 1. Project Overview

UniMarket is a student-only peer-to-peer marketplace designed specifically for MUT students. It allows students to list items for sale, browse available listings, arrange campus meetups, leave reviews, and authenticate securely using either a password or biometric Face ID. The system is built as a full-stack web application using Node.js, Express, Supabase (PostgreSQL), and Vanilla JavaScript.

---

## 2. Problem Definition

University students frequently need to buy and sell second-hand goods such as textbooks, clothing,electronics, stationery, as well as start a business to make extra income. However, general-purpose platforms like Facebook Marketplace or Gumtree present several problems in a campus context:

- No student identity verification, making transactions risky
- No campus-specific meetup coordination
- No trust system built around an institutional community

**UniMarket** solves this by providing a secure, verified, campus-focused marketplace where:
- Only registered MUT students can buy and sell
- Student identity is verified via student card barcode scanning during signup
- Biometric Face ID provides a second, password-free login method
- Meetup slots are tied to known campus venues

**Intended users:** MUT students (as buyers and sellers) and university administrators.

---

## 3. System Architecture

```
┌─────────────────────────────────────────────────┐
│                FRONTEND (Browser)               │
│   HTML + CSS + Vanilla JS + Bootstrap 5         │
│   Pages: Login, Signup, Catalogue, Listing,     │
│           Buy, Review, Activity, Admin          │
│   javascript/api.js — central API helper        │
└──────────────────┬──────────────────────────────┘
                   │  HTTP REST API calls
                   ▼
┌─────────────────────────────────────────────────┐
│           BACKEND (Node.js / Express)           │
│   server.js → Routes → Controllers              │
│   Middleware: JWT Auth, Helmet, Rate Limiting   │
│   Input validation: Joi                         │
└──────────────────┬──────────────────────────────┘
                   │  Supabase JS Client (service role)
                   ▼
┌─────────────────────────────────────────────────┐
│         DATABASE (Supabase / PostgreSQL)        │
│   Tables: students, products, categories,       │
│           reviews, product_images,              │
│           meetup_slots, face_descriptors        │
└─────────────────────────────────────────────────┘
```

### Project Folder Structure

```
UniMarket_v2/
├── frontend/          # HTML pages
├── css/               # Stylesheets per page
├── javascript/        # Client-side JS + api.js helper
├── images/            # Static assets
├── backend/
│   ├── server.js      # Express entry point
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── db.js      # Supabase client
│   ├── routes/        # Route definitions
│   ├── controllers/   # Business logic
│   └── middleware/    # Auth guard, error handler
└── README.md
```

---

## 4. Technologies Used

| Layer       | Technology                         | Justification                                           |
|-------------|------------------------------------|---------------------------------------------------------|
| Frontend    | HTML5, CSS3, Vanilla JS            | Lightweight, no framework overhead, fast to load        |
| Styling     | Bootstrap 5, Custom CSS            | Responsive grid, pre-built components, mobile-friendly  |
| Backend     | Node.js, Express.js                | Fast non-blocking I/O, large ecosystem, REST-ready      |
| Database    | Supabase (PostgreSQL)              | Managed DB + Auth + Storage, real-time capable          |
| Auth        | Supabase Auth + JWT                | Secure session tokens, stateless API authentication     |
| AI Feature  | face-api.js (vladmandic build)     | Client-side face recognition — no external API needed   |
| Barcode     | ZXing-js                           | In-browser student card barcode verification            |
| Validation  | Joi                                | Server-side schema validation on all API inputs         |
| Security    | Helmet, express-rate-limit, CORS   | Industry-standard Express security hardening            |

---

## 5. Features

- Student registration with multi-step verification (form → student card barcode → face scan)
- Password login with account lockout after 3 failed attempts
- Face ID login using live webcam and face-api.js biometric matching
- Browse and search the campus product catalogue by category or keyword
- Create product listings with images, price, category, and campus meetup slots
- View and purchase available listings
- Leave star ratings and written reviews on products
- Activity dashboard showing personal listings and transaction history
- Admin panel for managing users and listings
- Rate limiting on all API endpoints to prevent abuse

---

## 6. Learning Units Covered

| Learning Unit                              | Where Demonstrated                                        |
|--------------------------------------------|-----------------------------------------------------------|
| Web foundations & server-side (Node.js)    | `backend/server.js`, Express app config, async handlers   |
| Client–server communication & REST APIs    | `/api/products`, `/api/reviews`, `/api/auth`, `/api/users`|
| UX design & responsive interfaces          | Bootstrap 5 layouts, mobile drawer nav, custom CSS        |
| Full-stack integration                     | `api.js` → Express routes → Supabase → JSON response      |
| Database design & data handling            | 7 relational tables, full CRUD on products and reviews    |
| Intelligent web features                   | Face ID login via face-api.js, barcode verification       |
| Natural language / image processing        | Face descriptor extraction from uploaded student card     |
| Security & deployment readiness            | Helmet, JWT, rate limiting, `.env` config, CORS           |

---

## 7. API Endpoints

All endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint         | Auth    | Description           |
|--------|------------------|---------|-----------------------|
| POST   | /auth/signup     | None    | Register new student  |
| POST   | /auth/login      | None    | Login, receive JWT    |

### Products

| Method | Endpoint          | Auth    | Description           |
|--------|-------------------|---------|-----------------------|
| GET    | /products         | None    | Get all listings      |
| GET    | /products/:id     | None    | Get single listing    |
| POST   | /products         | Student | Create listing        |
| PUT    | /products/:id     | Student | Update listing        |
| DELETE | /products/:id     | Student | Remove listing        |

### Reviews

| Method | Endpoint              | Auth    | Description              |
|--------|-----------------------|---------|--------------------------|
| GET    | /reviews/:productId   | None    | Get reviews for product  |
| POST   | /reviews              | Student | Submit a review          |
| DELETE | /reviews/:id          | Student | Delete own review        |

### Users

| Method | Endpoint               | Auth    | Description         |
|--------|------------------------|---------|---------------------|
| GET    | /users/me              | Student | My profile          |
| GET    | /users/activity        | Student | My listings         |

### Admin

| Method | Endpoint                   | Auth  | Description      |
|--------|----------------------------|-------|------------------|
| GET    | /users/admin/stats         | Admin | Dashboard stats  |
| GET    | /users/admin/users         | Admin | All users        |
| DELETE | /users/admin/users/:id     | Admin | Delete a user    |

---

## 8. Database Schema

The database consists of 7 tables:

| Table              | Purpose                                          |
|--------------------|--------------------------------------------------|
| `students`         | Registered user profiles and roles               |
| `products`         | Item listings created by students                |
| `categories`       | Product categories (Textbooks, Electronics, etc.)|
| `product_images`   | Image storage paths linked to products           |
| `reviews`          | Star ratings and comments on products            |
| `meetup_slots`     | Campus venue and time slots for handover         |
| `face_descriptors` | Stored face embeddings for Face ID login         |

---

## 9. Security

The following security measures are implemented:

- **JWT authentication** — all protected routes require a valid signed token
- **Helmet.js** — sets secure HTTP response headers automatically
- **Rate limiting** — max 100 requests per 15 minutes per IP; stricter 10 requests per 15 minutes on auth routes
- **Input validation** — all API inputs validated with Joi before reaching the database
- **CORS** — only the configured frontend origin is allowed to call the API
- **Environment variables** — sensitive keys stored in `.env`, never committed to GitHub
- **Account lockout** — frontend blocks login for 5 minutes after 3 failed attempts
- **Service role isolation** — Supabase service key used only on the server, never exposed to the browser

---

## 10. Entrepreneurship & Reflection

### Challenges Encountered

- Integrating face-api.js with Supabase storage for face descriptor persistence required careful handling of `Float32Array` serialisation to JSON and back.
- Designing a clean separation between the frontend (which originally called Supabase directly) and the new Node.js backend API layer without breaking existing functionality.
- Managing CORS configuration correctly between the Live Server frontend origin and the Express backend.
- Implementing multi-step signup (form → barcode → face scan) while maintaining a smooth user experience.

### Lessons Learned

- Server-side validation with Joi is essential even when the frontend already validates input — never trust the client.
- The Supabase service role key must never be exposed to the browser; the backend acts as a secure intermediary.
- Rate limiting and account lockout are straightforward to implement but significantly improve security posture.
- Separating concerns into routes, controllers, and middleware makes the codebase much easier to maintain and debug.

### Scaling & Sustainability

UniMarket has real potential as a digital product. It could be scaled into a SaaS platform offered to universities across South Africa and beyond. Possible revenue models include:

- A small platform fee (2–3%) on completed transactions
- Premium sponsored listing slots for campus vendors and local businesses
- White-labelled versions licensed to other universities or student unions
- Partnerships with courier services for off-campus deliveries

The Supabase backend scales automatically with usage. The Express API can be containerised with Docker and deployed to cloud platforms such as Railway, Render, or a university's own infrastructure with minimal configuration changes.

---

## 11. Group Members

| Surname and Initials | Student Number |
|----------------------|----------------|
| AN. Khomo            | 22407383       |
| KA. Manzini          | 22416153       |
| ZT. Khanyile         | 22320153       |
| N. Masinga           | 22426770       |
| J. Macuacua          | 22329264       |

**Subject:** Internet Programming 2 (ITNP300/ITPR300)  
**Department:** Information and Communication Technology (ICT)  
**Qualification:** Diploma in Information Technology:Software Development 
**Institution:** Mangosuthu University of Technology  
**Lecturer:** Mr X Piyose  

---

## 12. Submission Details

**GitHub Repository:** [ZiphoKhanyile/UniMarket_v2](https://github.com/ZiphoKhanyile/UniMarket_v2)  
**Lecturer collaborator:** [@xpiyose](https://github.com/xpiyose)  
project link (hosted) : https://unimarket-frontend.onrender.com/
**Due Date:** 26 June 2026
