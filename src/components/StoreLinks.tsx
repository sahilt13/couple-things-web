import React from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// Destinations — the only thing to edit here.
//
// The two platforms are at different stages, and the labels say so.
//
// Android is a real Play Store listing. iOS is a TestFlight invite, which is
// NOT the App Store: it opens in Apple's TestFlight app, requires that app to
// be installed, and is a beta programme rather than a public release. Labelling
// it "Download on the App Store" would be a straightforward lie to anyone who
// tapped it, so it is labelled as what it is.
//
// Two things to remember about the TestFlight link specifically:
//   - Public links are capped at 10,000 testers.
//   - Builds expire 90 days after upload. When the current build expires the
//     link stops working until a new build is submitted, so this needs a look
//     whenever a build ages out.
//
// Swap IOS_URL for an `https://apps.apple.com/app/id…` URL and change the two
// labels once the App Store review is through.
// ─────────────────────────────────────────────────────────────────────────────
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.couplethings.mobile';
const PLAY_SUB = 'Get it on';
const PLAY_LABEL = 'Google Play';

const IOS_URL = 'https://testflight.apple.com/join/PanxPahf';
const IOS_SUB = 'Join the iOS beta on';
const IOS_LABEL = 'TestFlight';

type BadgeProps = {
  href: string;
  icon: string;
  label: string;
  sub: string;
};

const StoreBadge = ({ href, icon, label, sub }: BadgeProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="glass"
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '10px 20px 10px 14px',
      borderRadius: '999px',
      textDecoration: 'none',
      color: 'inherit',
      transition: 'transform 0.2s ease, border-color 0.2s ease',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
    }}
  >
    <img
      src={icon}
      alt=""
      aria-hidden="true"
      width={34}
      height={34}
      style={{ display: 'block', borderRadius: '8px' }}
    />
    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2, textAlign: 'left' }}>
      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{sub}</span>
      <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{label}</span>
    </span>
  </a>
);

const StoreLinks = () => {
  // Nothing to show at all if neither is live — an empty row would just leave
  // a gap under the form.
  if (!PLAY_STORE_URL && !IOS_URL) return null;

  return (
    <div
      style={{
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginTop: '40px',
      }}
    >
      {IOS_URL && (
        <StoreBadge href={IOS_URL} icon="/appstore.png" label={IOS_LABEL} sub={IOS_SUB} />
      )}
      {PLAY_STORE_URL && (
        <StoreBadge href={PLAY_STORE_URL} icon="/playstore.png" label={PLAY_LABEL} sub={PLAY_SUB} />
      )}
    </div>
  );
};

export default StoreLinks;
