DROP POLICY IF EXISTS "Anyone can send a quote request" ON public.quote_requests;
CREATE POLICY "Anyone can send a quote request" ON public.quote_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 100
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND length(btrim(service)) BETWEEN 1 AND 100
  AND length(btrim(description)) BETWEEN 1 AND 3000
  AND (business_name IS NULL OR length(business_name) <= 150)
  AND (whatsapp IS NULL OR length(whatsapp) <= 40)
  AND (budget IS NULL OR length(budget) <= 60)
);
DROP POLICY IF EXISTS "Anyone can send a discovery questionnaire" ON public.discovery_requests;
CREATE POLICY "Anyone can send a discovery questionnaire" ON public.discovery_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 100
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND length(btrim(business)) BETWEEN 1 AND 2000
  AND length(btrim(challenge)) BETWEEN 1 AND 2000
  AND length(btrim(goals)) BETWEEN 1 AND 2000
  AND (tried IS NULL OR length(tried) <= 2000)
  AND (improve IS NULL OR length(improve) <= 2000)
  AND (link IS NULL OR length(link) <= 300)
);