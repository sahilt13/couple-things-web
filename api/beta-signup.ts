import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import { sendWelcomeEmail } from './_email';

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = 5; // max 5 requests per minute per IP

  const record = rateLimitMap.get(ip);
  if (!record) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (now - record.timestamp > windowMs) {
    // Reset window
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (record.count >= maxRequests) {
    return false; // Rate limited
  }

  record.count += 1;
  return true;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS setup
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const { email } = req.body || {};

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    res.status(400).json({ error: 'Valid email is required' });
    return;
  }

  const ip = (req.headers['x-forwarded-for'] as string) || req.socket?.remoteAddress || 'unknown';
  if (!checkRateLimit(ip)) {
    res.status(429).json({ error: 'Too many requests. Please try again later.' });
    return;
  }

  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    // No silent fallback to the anon key. If the service-role key is missing in
    // production, inserts would fail against RLS in a way that looks like a
    // client bug — fail loudly here instead.
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error('[beta-signup] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not configured');
      res.status(500).json({ error: 'Signup is temporarily unavailable. Please try again later.' });
      return;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Insert the email into Supabase
    const { error } = await supabase
      .from('beta_signups')
      .insert([{ email }]);

    if (error) {
      // Ignore unique constraint violation if they already signed up
      if (error.code !== '23505') {
        throw error;
      }
    }

    // The welcome email.
    //
    // Deliberately AFTER the insert and deliberately not awaited into the
    // response contract: if Resend is down, the signup still succeeded and the
    // address is stored. Failing the request would lose the signup to fix a
    // missing email, which is the wrong way round.
    //
    // Note this fires on duplicate signups too (the 23505 path above is
    // swallowed). That is intentional — someone re-entering their address has
    // almost always lost the first email.
    await sendWelcomeEmail(email.trim().toLowerCase());

    res.status(200).json({ success: true, message: 'Joined beta successfully!' });
  } catch (error: any) {
    console.error('Error saving beta signup:', error);
    // If the DB is not connected locally, pretend it worked so the frontend can
    // still be exercised in development.
    if (process.env.VERCEL_ENV !== 'production' && !process.env.SUPABASE_URL) {
      console.log('Mocking successful DB save since Supabase is missing in dev mode');
      res.status(200).json({ success: true, message: 'Joined beta successfully! (Mocked)' });
      return;
    }
    // Never echo the raw error to the client (A3).
    res.status(500).json({ error: 'Could not save your signup. Please try again.' });
  }
}
