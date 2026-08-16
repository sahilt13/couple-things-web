import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
// From a top-level `lib/`, not from inside `api/`.
//
// It started life as `api/_email.ts` — Vercel does not route files whose names
// begin with an underscore, so that looked like the tidy place for a helper.
// The deployed function then crashed before it could respond: a 500 with no
// JSON body at all, which is what a module failing at load looks like from the
// browser. Locally under `vercel dev` it resolved fine, so the difference is
// the production bundling step.
//
// `couple-things-api` has been doing it this way since the start — `api/*.ts`
// importing `../lib/*` — and that deploys and runs, so this follows the shape
// already proven in production rather than a second guess at the underscore
// convention.
import { sendWelcomeEmail } from '../lib/email';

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

  // TEMPORARY DIAGNOSTIC — remove once the production failure is understood.
  //
  // Tracks how far the handler got, and is returned in the error body so it can
  // be read from the browser instead of the Vercel log viewer. A stage name is
  // a location, not a message: no exception text, no values, no credentials —
  // so this does not undo A3 (raw `error.message` must never reach the client).
  let stage = 'start';

  try {
    // Takes the first candidate that is actually an HTTPS URL.
    //
    // The Supabase Vercel integration creates several overlapping variables —
    // SUPABASE_URL, NEXT_PUBLIC_SUPABASE_URL, plus key variants — and at least
    // one of them here held something that is not a URL at all, which made
    // `createClient` throw with "Invalid supabaseUrl". That threw INSIDE the
    // try below, so it surfaced as a generic save failure and looked like a
    // database problem rather than a configuration one.
    //
    // Checking the shape rather than trusting the name means a wrong value in
    // one variable no longer takes the endpoint down, and the log below names
    // exactly what was wrong.
    // Cleaned before it is judged. `vercel env pull` writes values wrapped in
    // double quotes, and depending on how the process is started those quotes
    // can survive into the value — so `"https://x.supabase.co"` arrives with
    // literal quote characters and matches nothing.
    const clean = (v?: string) => (v ?? '').trim().replace(/^["']|["']$/g, '');

    // http OR https. Supabase's own validator accepts both, and requiring
    // https here was stricter than the library it feeds.
    const looksLikeUrl = (v: string) => /^https?:\/\/./.test(v);

    const urlCandidates = [
      ['SUPABASE_URL', clean(process.env.SUPABASE_URL)],
      ['NEXT_PUBLIC_SUPABASE_URL', clean(process.env.NEXT_PUBLIC_SUPABASE_URL)],
    ] as const;

    const picked = urlCandidates.find(([, v]) => looksLikeUrl(v));
    const supabaseUrl = picked?.[1];

    // No silent fallback to the anon key. If the service-role key is missing in
    // production, inserts would fail against RLS in a way that looks like a
    // client bug — fail loudly here instead.
    const supabaseKey = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);

    if (!supabaseUrl || !supabaseKey) {
      // Enough shape to identify the fault, none of the value. Length and
      // whether a scheme is present separates "empty" from "quoted" from
      // "wrong thing entirely" without putting credentials in a log.
      const shape = urlCandidates
        .map(([name, v]) =>
          `${name}={len:${v.length},scheme:${v.includes('://') ? v.split('://')[0] : 'none'}}`
        )
        .join(' ');

      console.error(
        '[beta-signup] misconfigured:',
        shape,
        `SUPABASE_SERVICE_ROLE_KEY=${supabaseKey ? 'set' : 'unset'}`
      );

      res.status(500).json({
        error: 'Signup is temporarily unavailable. Please try again later.',
        stage: 'config',
        // Shapes only — lengths and schemes, never values. Safe to surface,
        // and it is the whole point of being able to debug from the browser
        // rather than from the Vercel log viewer.
        shape,
        keySet: Boolean(supabaseKey),
      });
      return;
    }

    stage = 'client';
    const supabase = createClient(supabaseUrl, supabaseKey);

    stage = 'insert';
    const { error } = await supabase
      .from('beta_signups')
      .insert([{ email }]);

    if (error) {
      // Ignore unique constraint violation if they already signed up
      if (error.code !== '23505') {
        // The Postgres error CODE is safe to surface — it is a five-character
        // classification like 42501 (insufficient privilege, i.e. RLS) or
        // 42P01 (table missing). It carries no data and it is the difference
        // between guessing and knowing.
        (error as any).__stage = 'insert';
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
    stage = 'email';
    await sendWelcomeEmail(email.trim().toLowerCase());

    stage = 'done';
    res.status(200).json({ success: true, message: 'Joined beta successfully!' });
  } catch (error: any) {
    console.error(`Error saving beta signup [stage=${stage}]:`, error);
    // If the DB is not connected locally, pretend it worked so the frontend can
    // still be exercised in development.
    if (process.env.VERCEL_ENV !== 'production' && !process.env.SUPABASE_URL) {
      console.log('Mocking successful DB save since Supabase is missing in dev mode');
      res.status(200).json({ success: true, message: 'Joined beta successfully! (Mocked)' });
      return;
    }
    // Never echo the raw error to the client (A3). `stage` is a location and
    // `code` is a Postgres error class — neither carries data or credentials.
    res.status(500).json({
      error: 'Could not save your signup. Please try again.',
      stage: error?.__stage ?? stage,
      code: typeof error?.code === 'string' ? error.code : undefined,
    });
  }
}
