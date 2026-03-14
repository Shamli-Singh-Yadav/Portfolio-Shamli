CREATE TABLE public.resume_downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  downloaded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip_address TEXT,
  user_agent TEXT,
  referrer TEXT,
  city TEXT,
  region TEXT,
  country TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION
);

ALTER TABLE public.resume_downloads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (no auth required for tracking)
CREATE POLICY "Allow anonymous inserts" ON public.resume_downloads
  FOR INSERT TO anon WITH CHECK (true);

-- No select/update/delete for anon
CREATE POLICY "No public read" ON public.resume_downloads
  FOR SELECT TO anon USING (false);