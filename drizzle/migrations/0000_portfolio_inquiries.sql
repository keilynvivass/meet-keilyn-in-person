CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  business_name text CHECK (char_length(business_name) <= 150),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  whatsapp text CHECK (char_length(whatsapp) <= 40),
  service text NOT NULL CHECK (char_length(service) <= 100),
  budget text CHECK (char_length(budget) <= 60),
  description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 3000)
);
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a quote request" ON public.quote_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.discovery_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  business text NOT NULL CHECK (char_length(business) BETWEEN 1 AND 2000),
  challenge text NOT NULL CHECK (char_length(challenge) BETWEEN 1 AND 2000),
  goals text NOT NULL CHECK (char_length(goals) BETWEEN 1 AND 2000),
  tried text CHECK (char_length(tried) <= 2000),
  improve text CHECK (char_length(improve) <= 2000),
  link text CHECK (char_length(link) <= 300)
);
GRANT INSERT ON public.discovery_requests TO anon, authenticated;
GRANT ALL ON public.discovery_requests TO service_role;
ALTER TABLE public.discovery_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a discovery questionnaire" ON public.discovery_requests FOR INSERT TO anon, authenticated WITH CHECK (true);