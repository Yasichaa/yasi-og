# Supabase Setup Guide for Chroma

To use Supabase as your database, follow these steps:

## 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com/) and sign in.
2. Create a new project.
3. Once the project is created, go to **Project Settings** -> **API**.
4. Copy the **Project URL** and **anon public** key.

## 2. Update Configuration
Open `supabase-config.js` in your project and replace the placeholders:
```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_PROJECT_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

## 3. Create the Database Table
Go to the **SQL Editor** in your Supabase dashboard and run the following command to create the `users` table:

```sql
-- Create users table
CREATE TABLE users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT, -- For admin login
  results TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable row level security (optional for simple project)
-- For now, let's just allow all access to keep it simple for your demo
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all access (Only for demo/development!)
CREATE POLICY "Public Access" ON users FOR ALL USING (true);
```

## 4. Test it!
1. Open `index.html` in your browser.
2. Enter your name and click "Get Started".
3. Complete the quiz.
4. Check the **Admin Panel** to see your data stored in Supabase!
