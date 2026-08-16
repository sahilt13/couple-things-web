import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

// ── Email, inlined ──────────────────────────────────────────────────────────
//
// This lived in `api/_email.ts`, then `lib/email.ts`, and BOTH crashed the
// deployed function with FUNCTION_INVOCATION_FAILED.
//
// The cause: this project's package.json sets `"type": "module"`, so Node
// resolves these files as ESM, and ESM requires an explicit file extension on
// relative imports. `'../lib/email'` is not resolvable — `'../lib/email.js'`
// would be. couple-things-api gets away with extensionless relative imports
// only because it is `"type": "commonjs"`.
//
// Inlined rather than fixing the extension, because a single endpoint does not
// need a second file and this removes the whole class of problem. If this ever
// grows enough to warrant splitting out, remember the extension.

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

const FROM = 'Couple Things <hello@couplethings.productivitygenius.app>';
const REPLY_TO = 'support@productivitygenius.app';

// The normal store listing URL — how closed testing works: a tester on the list
// installs from the ordinary listing page. Same URL as the button in
// StoreLinks.tsx, so the site and the email agree.
//
// While the track is closed, anyone not on the tester list sees "item not
// found" here rather than anything explanatory.
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.couplethings.mobile';
const IOS_URL = 'https://testflight.apple.com/join/PanxPahf';

const BUTTON = (href: string, label: string) =>
  `<a href="${href}" style="display:inline-block;background:#1378D6;color:#FFFFFF;text-decoration:none;padding:12px 28px;border-radius:999px;font-weight:600;margin:8px 8px 8px 0">${label}</a>`;

/**
 * Welcomes a new waitlist signup.
 *
 * This body is a byte-for-byte copy of `betaWelcomeEmail` in
 * couple-things-api/lib/email.ts, which the partner invite uses. The two are
 * separate Vercel deployments and cannot share code, so ANY wording change has
 * to be made in both files or the two journeys drift apart.
 *
 * Never throws. The caller has already stored the signup by this point, and an
 * email failure must not turn a successful signup into an error.
 */
export async function sendWelcomeEmail(to: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;

  if (!key) {
    console.error('[email] RESEND_API_KEY is not set — no welcome email sent');
    return;
  }

  const html = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;color:#141414;line-height:1.65;font-size:15px">

  <p style="margin:0 0 16px">Hey there! 👋</p>

  <p style="margin:0 0 16px">
    First off—thank you. Seriously. Building an app from scratch is a bit like
    trying to assemble IKEA furniture in the dark without instructions, and
    having you here to help test the waters means the absolute world to me.
  </p>

  <p style="margin:0 0 16px">
    Welcome to the exclusive, highly unpolished, but very much loved
    <strong>Couple Things: Life Planner</strong> beta! 🥂
  </p>

  <p style="margin:0 0 16px">
    We built Couple Things because managing a life together shouldn't feel like
    a corporate chore. Between trying to remember who bought the groceries last,
    whose turn it is to plan date night, and keeping track of all the tiny,
    beautiful moments in between—We wanted a single place that just... got it.
    No spreadsheets. No sterile to-do lists. Just a quirky, colorful space
    designed for you and your partner.
  </p>

  <p style="margin:0 0 16px">
    So, what's the goal here? <strong>We need you to use it. Abuse it. Break it.</strong>
  </p>

  <p style="margin:0 0 16px">
    Log your moods (yes, even the grumpy ones). Throw things into your shared
    Jars. Check off your tasks. We want you to poke around and tell me exactly
    what feels amazing, what feels confusing, and what makes you want to throw
    your phone across the room.
  </p>

  <p style="margin:0 0 12px"><strong>Here's how to get started:</strong></p>
  <ol style="margin:0 0 20px;padding-left:20px">
    <li style="margin-bottom:6px">Download TestFlight from the App Store (it's Apple's official app for betas).</li>
    <li style="margin-bottom:6px">Tap the link below on your phone to install Couple Things.</li>
    <li>Invite your partner, and start exploring!</li>
  </ol>

  <div style="margin:0 0 24px">
    ${BUTTON(IOS_URL, 'Apple App Store')}
    ${BUTTON(PLAY_URL, 'Google Play Store')}
  </div>

  <p style="margin:0 0 16px">
    If you run into a bug, if the app crashes, or if you just have a wild idea
    for a feature that would make your life easier—hit reply to this email.
    We read every single one.
  </p>

  <p style="margin:0 0 16px">
    Thank you for being one of our very first users. Let's build something
    awesome together.
  </p>

  <p style="margin:0 0 4px">Cheers (and happy planning!),</p>
  <p style="margin:0 0 2px"><strong>Nikki &amp; Sahil</strong></p>
  <p style="margin:0;color:#5C5C5C;font-size:13px">Creators, Couple Things</p>
</div>`;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: [to],
        reply_to: REPLY_TO,
        subject: 'Welcome to the Couple Things beta 🥂',
        html,
      }),
    });

    if (!response.ok) {
      console.error('[email] welcome send failed with status', response.status);
    }
  } catch (e) {
    console.error('[email] welcome request failed:', e);
  }
}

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
