// Couple Things — Website transactional email
//
// Lives OUTSIDE `api/` deliberately. It was `api/_email.ts` first, on the basis
// that Vercel does not route underscore-prefixed files — which is true, but the
// deployed function then crashed at load and returned a 500 with no body.
// Helpers belong in a top-level `lib/`, which is what couple-things-api does
// and what demonstrably deploys.
//
// Required Vercel env var:
//   RESEND_API_KEY   from the Resend dashboard (KEEP SECRET)
//
// A near-duplicate of `lib/email.ts` in couple-things-api, because the two are
// separate deployments and neither can import from the other. If the sender
// address or brand ever changes, both need editing.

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
