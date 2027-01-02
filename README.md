<div align="center">
<img src="docs/banner.svg" alt="UniMarket, the student-only campus marketplace. React, Vite, Supabase, Bootstrap." width="100%">

**[Live demo](#live-demo)** &nbsp;·&nbsp; **[Portfolio case study](https://zipho-portfolio.netlify.app)** &nbsp;·&nbsp; **[Demo video](#demo-video)**

</div>

**UniMarket** is a peer-to-peer marketplace for students at Mangosuthu University of Technology (MUT). Students list items, book a campus meet-up and pay cash when they meet. It was built as a group academic project.

## The problem

Students often buy and sell textbooks, electronics and clothing through informal group chats, where it is hard to know who you are dealing with, whether an item is still available, or where to meet.

## The solution

UniMarket keeps trading **inside the campus community**. Sign-up asks for an MUT email address, every order books a meet-up slot at a set campus spot, and an admin can moderate listings, complaints and users.

## Live demo

**Link:** _add your deployed link here_

| Email | Password |
| :-- | :-- |
| `demo.viewer@live.mut.ac.za` | `DemoView!2027` |

Choose **Student** on the login page and use **Password** sign-in. This is a shared demo account, so please don't enter personal information.

## Screenshots

_Screenshots use demo data._

| | |
| :-: | :-: |
| ![Login page](docs/screenshots/1_login.png)<br>**Login** | ![Sign-up form](docs/screenshots/2_signup.png)<br>**Sign-up** |
| ![Product catalogue](docs/screenshots/3_catalogue.png)<br>**Catalogue** | ![Meet-up slot checkout](docs/screenshots/4_buy.png)<br>**Checkout with meet-up slots** |
| ![Sell an item form](docs/screenshots/5_sell.png)<br>**Sell an item** | ![My activity page](docs/screenshots/6_activity.png)<br>**My activity** |
| ![Identity verification](docs/screenshots/7_verification.png)<br>**Student verification** | ![Admin dashboard](docs/screenshots/8_admin.png)<br>**Admin dashboard** |

<!-- To add a screenshot: save it in docs/screenshots/ and add a cell like
![Description](docs/screenshots/your-file.png)<br>**Caption** -->

## Demo video

A short walkthrough video is coming soon.

## Features

- **Student sign-up** with an MUT email address.
- **Catalogue with search**, seller ratings and community flagging.
- **Listings** with images, categories and campus meet-up slots.
- **Orders** that book a slot and update stock in one database transaction.
- **Order chat and ratings** between buyer and seller.
- **Activity page** to manage listings, orders and complaints.
- **Admin dashboard** for users, listings, complaints and flagged items.

## Architecture

<div align="center">
<img src="docs/architecture.svg" alt="Architecture diagram: the browser runs a React app that talks to Supabase for authentication, a PostgreSQL database with row-level security, and image storage." width="100%">
</div>

**How the pieces fit**

- **React and Vite** build a single-page app, with React Router handling the pages.
- **Supabase** provides authentication, the PostgreSQL database, image storage and Realtime for chat.
- **Database functions** place orders and record flags, so those checks don't rely on the browser.

### Security

| Concern | Approach |
| :-- | :-- |
| Data access | Row-Level Security on the database tables |
| Passwords | Handled by Supabase Auth |
| Secrets | Only the public anon key is used in the browser |
| Double booking | Rows are locked while an order is placed |

**Known limitations:** email addresses are not confirmed at sign-up, signed-in users can read other students' profile details, and Face ID login is not available yet.

## Tech stack

| Layer | Tools |
| :-- | :-- |
| Frontend | React 19, Vite, React Router |
| Styling | Bootstrap 5, CSS |
| Backend | Supabase: PostgreSQL, Auth, Storage, Realtime |
| Verification | Tesseract.js, face-api |

## My role

_Describe the parts you built._ This was a group project; the React version is based on [Kevin Asanda Manzini's repository](https://github.com/KevinAsanda/UniMarket_v2).

## Run it locally

```bash
git clone https://github.com/ZiphoKhanyile/UniMarket_v2
cd UniMarket_v2
npm install
cp .env.example .env.local      # add your Supabase URL and anon key
npm run dev
```

In a new Supabase project, run `supabase/unimarket_v2_database.sql` in the SQL Editor and turn **Confirm email** off.

## Contact

Email [Khanyilezipho1@gmail.com](mailto:Khanyilezipho1@gmail.com).

<div align="center"><sub>Maintained by <a href="https://github.com/ZiphoKhanyile">Zipho Khanyile</a> · Durban, South Africa</sub></div>
