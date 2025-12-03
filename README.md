# Amina Clinic Website

A modern clinic website with integrated e-commerce built with React + Vite, Tailwind CSS, shadcn/ui, and Supabase.

## Features

- 🏥 **Landing Page**: Hero section, services, doctors, testimonials, contact form
- 🛒 **E-commerce**: Browse and purchase eyeglasses, eye drops, and medical supplies
- 🔐 **Authentication**: Email/password and Google OAuth
- 📦 **Order Management**: Order history and tracking
- 👨‍💼 **Admin Panel**: Product and testimonial management
- 📱 **Responsive Design**: Mobile-first approach

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Urbanist font
- **UI Components**: shadcn/ui v3
- **Routing**: React Router 7
- **State Management**: Zustand (cart), TanStack Query (server state)
- **Backend**: Supabase (Auth, Database, Storage)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account

### Installation

1. **Clone or navigate to the project**:
   ```bash
   cd "c:\Users\PC\Desktop\Projects\Amina Clinic"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Supabase**:
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Copy your project URL and anon key
   - Run the SQL migration found in `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor

4. **Configure environment variables**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Edit `.env` and add your Supabase credentials:
     ```
     VITE_SUPABASE_URL=your_supabase_project_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

5. **Configure Google OAuth (Optional)**:
   - In Supabase Dashboard → Authentication → Providers → Google
   - Enable Google provider
   - Add your Google OAuth credentials
   - Add authorized redirect URL: `http://localhost:5173/auth/callback`

6. **Run the development server**:
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── landing/         # Hero, Services, Doctors, Testimonials, Contact
│   ├── ProtectedRoute.tsx
│   └── AdminRoute.tsx
├── pages/
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── ProductList.tsx
│   ├── ProductDetail.tsx
│   ├── Checkout.tsx
│   ├── OrderHistory.tsx
│   ├── OrderConfirmation.tsx
│   └── admin/
│       ├── Dashboard.tsx
│       └── ProductManagement.tsx
├── contexts/
│   └── AuthContext.tsx
├── store/
│   └── cartStore.ts
├── lib/
│   ├── supabase.ts
│   └── utils.ts
└── types/
    └── index.ts
```

## Database Schema

The project uses Supabase PostgreSQL with the following tables:

- `profiles` - User profiles
- `categories` - Product categories
- `products` - Product catalog
- `orders` - Customer orders
- `order_items` - Order line items
- `testimonials` - Customer testimonials
- `admins` - Admin users
- `settings` - App settings

All tables have Row Level Security (RLS) policies enabled.

## Admin Panel Access

To create an admin user:

1. Sign up for an account through the website
2. Get your user ID from Supabase Dashboard → Authentication → Users
3. Run this SQL in Supabase SQL Editor:
   ```sql
   INSERT INTO admins (user_id, email)
   VALUES ('your-user-id-here', 'your-email@example.com');
   ```
4. Log out and log back in to access the admin panel at `/admin`

## Design

The design is based on the [Bee Energy Hive](https://bee-energy-hive.vercel.app/) template:
- **Font**: Urbanist (Google Fonts)
- **Color Palette**: Warm beige tones (#F7F4E9 primary background)
- **Style**: Clean, modern, professional

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Next Steps

### To Complete E-commerce Features:

1. Implement full product listing page with category filters
2. Build product detail page with image gallery
3. Create checkout flow with shipping form
4. Build order history page
5. Implement admin product management (CRUD)

### To Add Payment:

1. Choose a payment provider (Stripe, PayPal, etc.)
2. Install payment SDK
3. Create payment intent in checkout
4. Handle payment webhooks
5. Update order status after payment

## License

This project was created for Amina Clinic.

## Support

For issues or questions, please contact the development team.
