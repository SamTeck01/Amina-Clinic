# Amina Clinic Website Setup Instructions

## Quick Start

You now have a working Amina Clinic website running at **http://localhost:5173**! 🎉

## What's Working Now

✅ Landing page with all sections (Hero, Services, Doctors, Testimonials, Contact)  
✅ Responsive navigation bar with cart icon  
✅ Login and Signup pages (Email + Google OAuth ready)  
✅ Beautiful Bee Energy Hive-inspired design  
✅ Project structure and routing  

## Next: Connect to Su Supabase

To enable authentication and the database:

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details and create

### 2. Run the Database Migration

1. In your Supabase project dashboard, click **SQL Editor** (left sidebar)
2. Click **+ New Query**
3. Copy the entire content from `supabase/migrations/001_initial_schema.sql`
4. Paste it into the SQL editor
5. Click **RUN**

This will create all tables, security policies, and sample testimonials.

### 3. Get Your Supabase Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy your:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### 4. Add to Environment Variables

1. Open the `.env` file in your project (it's in `c:\Users\PC\Desktop\Projects\Amina Clinic`)
2. Replace the placeholders:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
3. Save the file

### 5. Restart the Dev Server

Stop the current server (Ctrl+C) and run:
```bash
npm run dev
```

## Enable Google OAuth (Optional)

1. In Supabase: **Authentication** → **Providers** → **Google**
2. Enable Google provider
3. Follow Supabase instructions to get Google OAuth credentials
4. Add redirect URL: `http://localhost:5173/auth/callback`

## Create Your First Admin

After setting up Supabase and creating an account:

1. Sign up on your website
2. Go to Supabase → **Authentication** → **Users**
3. Copy your user ID
4. Run in SQL Editor:
   ```sql
   INSERT INTO admins (user_id, email)
   VALUES ('your-user-id', 'your-email@example.com');
   ```
5. -Log out and log back in
6. Visit `/admin` to access the admin panel

## What's Next

The foundation is complete! Here's what you can do next:

### Phase 1: Add Products
- Use the admin panel (once you're an admin) to add products
- Or manually insert via SQL:
  ```sql
  INSERT INTO products (category_id, name, description, price, stock, image_url)
  VALUES (
    (SELECT id FROM categories WHERE slug = 'eyeglasses'),
    'Classic Prescription Glasses',
    'High-quality frames with prescription lenses',
    149.99,
    50,
    'https://via.placeholder.com/400'
  );
  ```

### Phase 2: Complete E-commerce Pages
The placeholder pages need to be built:
- Product listing with filters
- Product detail page
- Shopping cart checkout
- Order history

### Phase 3: Polish & Deploy
- Add real images
- Fine-tune styling
- Deploy to Vercel/Netlify

## Troubleshooting

**"Missing Supabase environment variables" error?**
- Make sure you created the `.env` file and added your credentials
- Restart the dev server after adding variables

**Can't log in?**
- Check that you ran the SQL migration
- Verify your Supabase credentials in `.env`
- Check browser console for errors

**Admin panel not showing?**
- Make sure you added yourself to the `admins` table
- Log out and log back in after becoming an admin

## Need Help?

Check the full `README.md` for detailed documentation!
