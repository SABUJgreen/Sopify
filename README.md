# Digital Heroes Store (Next.js + Express + MongoDB)

This project mirrors the Shopify store requirements in a custom stack: Next.js storefront + Express API + MongoDB.

## Structure
- `client` Next.js storefront
- `server` Express + MongoDB API

## Quick Start
1. Set environment variables
- Copy `server/.env.example` to `server/.env` and set your MongoDB connection.
- For demo without MongoDB, set `USE_IN_MEMORY=true`.

2. Install dependencies
- `cd server && npm install`
- `cd client && npm install`

3. Seed (optional)
- `cd server && npm run seed`

4. Run
- `cd server && npm run dev`
- `cd client && npm run dev`

Store password: `Test@123`

## Pages
- Home, Shop All, Collections, About, Contact, FAQ, Shipping & Returns, Privacy, Terms, Track Order, Cart, Checkout

## Notes
- Product data is aligned with the PDF requirements (3–10 products, branding, trust badges, testimonials, full customer journey).
- Images are local SVG placeholders in `client/public/images`.
