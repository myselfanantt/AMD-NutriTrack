-- Supabase Auth Integration (RBAC)

-- 1. Enable RLS on meals table
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;

-- 2. Add user_id to meals table
ALTER TABLE public.meals ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- 3. Create a Custom Roles Table (Optional, or use JWT claims)
CREATE TABLE public.user_roles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user', 'guest'))
);

-- 4. RLS Policies
-- Users can only read their own meals
CREATE POLICY "Users can view own meals" ON public.meals
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own meals
CREATE POLICY "Users can insert own meals" ON public.meals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Admins can read all meals (useful for admin dashboard)
CREATE POLICY "Admins can view all meals" ON public.meals
  FOR SELECT USING (
    (SELECT role FROM public.user_roles WHERE id = auth.uid()) = 'admin'
  );
