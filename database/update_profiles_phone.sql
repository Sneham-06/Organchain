-- 1. Add phone_number column to public.profiles table if it does not exist
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone_number text;

-- 2. Update the public.handle_new_user() trigger function to map phone_number
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, hospital_name, phone_number)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    coalesce(new.raw_user_meta_data->>'role', 'doctor'),
    new.raw_user_meta_data->>'hospital_name',
    coalesce(new.raw_user_meta_data->>'phone_number', new.phone)
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
