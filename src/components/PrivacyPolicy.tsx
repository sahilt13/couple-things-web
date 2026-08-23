import React from 'react';

interface LegalPageProps {
  onNavigateHome: () => void;
}

const PrivacyPolicy: React.FC<LegalPageProps> = ({ onNavigateHome }) => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 24px 80px', color: 'var(--text-primary)' }}>
      <div style={{ marginBottom: '32px' }}>
        <button 
          onClick={onNavigateHome}
          className="btn btn-secondary"
          style={{ padding: '8px 16px', fontSize: '0.9rem', marginBottom: '24px', cursor: 'pointer' }}
        >
          ← Back to Weave
        </button>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 800, marginBottom: '8px' }} className="gradient-text">
          Privacy Policy
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          <strong>Effective Date:</strong> July 29, 2026 | <strong>App:</strong> Weave: Shared Life Planner (formerly CoupleThings: Life Planner) | <strong>Provider:</strong> Productivity Genius
        </p>
      </div>

      <div className="glass" style={{ padding: '36px', borderRadius: '24px', lineHeight: 1.7, fontSize: '1rem', color: 'var(--text-secondary)' }}>
        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            1. Overview & Our Commitment
          </h2>
          <p>
            At <strong>Productivity Genius</strong> ("we", "us", "our"), we respect your privacy and are committed to protecting the personal data of couples using <strong>Weave: Shared Life Planner</strong> ("the App"). This Privacy Policy explains what information we collect, how it is used, how it is stored, and your rights regarding your data.
          </p>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            2. Information We Collect
          </h2>
          <p style={{ marginBottom: '12px' }}>We collect only the essential information needed to provide shared household task tracking and AI weekly reflections:</p>
          <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>Account & Authentication Information:</strong> Your email address, used exclusively for passwordless magic code sign-in via InstantDB.</li>
            <li><strong>Profile & Household Data:</strong> Display name, avatar color choice, and household invite links created to pair with your partner.</li>
            <li><strong>Household Task Data:</strong> Task titles, origination tags (<em>"I noticed this"</em> vs <em>"I'm doing this"</em>), execution assignments, category labels (Fun Things / Boring Things), priority settings, mental and physical load scores, and notes.</li>
            <li><strong>Emotional Mood Logs:</strong> Optional emoji mood logs submitted to help tailor your AI weekly briefing.</li>
            <li><strong>Device & Analytics Identifiers:</strong> Expo Push Notification tokens (used to send manual "nudges" and task updates) and anonymized telemetry events via PostHog to analyze app stability and fix crashes.</li>
          </ul>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            3. How We Use Your Information
          </h2>
          <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>To synchronize household tasks and mood tracking in real-time between paired partners.</li>
            <li>To generate personalized, non-competitive AI weekly briefings using Google Gemini API based on your selected "Drama Level" preference.</li>
            <li>To deliver partner "nudge" push notifications when requested inside the App.</li>
            <li>To monitor app performance, diagnose technical issues, and improve features.</li>
          </ul>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            4. AI Processing & Third-Party Service Providers
          </h2>
          <p style={{ marginBottom: '12px' }}>
            <strong>We never sell your personal data to third parties or advertisers.</strong> We utilize trusted infrastructure providers to operate the App securely:
          </p>
          <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>InstantDB:</strong> Encrypted cloud database and passwordless authentication platform.</li>
            <li><strong>Google Gemini API (via Vercel proxy):</strong> Anonymized task activity and mood logs are processed to generate weekly relationship summaries. Data is not stored by Google for model training.</li>
            <li><strong>Expo Push Services:</strong> Secure relay of push notification payloads to Apple APNs and Google FCM.</li>
            <li><strong>PostHog Analytics:</strong> Privacy-focused product analytics and error tracking.</li>
          </ul>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            5. Data Retention & Account Deletion
          </h2>
          <p style={{ marginBottom: '12px' }}>
            You maintain complete ownership of your household data. You can delete your account and remove all stored household tasks, mood logs, and profile records at any time:
          </p>
          <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>In-App Deletion:</strong> Go to <em>Account Settings ➔ Delete Account</em> within Weave.</li>
            <li><strong>Manual Request:</strong> Email us at <a href="mailto:privacy@productivitygenius.app" style={{ color: 'var(--color-purple)' }}>privacy@productivitygenius.app</a> and we will purge your records within 30 days.</li>
          </ul>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            6. Security & Children's Privacy
          </h2>
          <p style={{ marginBottom: '12px' }}>
            All network communication is transmitted via HTTPS / TLS encryption. Local client storage is secured using OS-level keychains (SecureStore and MMKV).
          </p>
          <p>
            Weave is intended for cohabiting couples and adults over 17. We do not knowingly collect personal data from children under 13.
          </p>
        </section>

        <section style={{ padding: 0, margin: 0 }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            7. Contact Us
          </h2>
          <p>
            If you have questions regarding this Privacy Policy or data requests, please contact:
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>Productivity Genius</strong><br />
            Email: <a href="mailto:privacy@productivitygenius.app" style={{ color: 'var(--color-purple)' }}>privacy@productivitygenius.app</a> / <a href="mailto:support@productivitygenius.app" style={{ color: 'var(--color-purple)' }}>support@productivitygenius.app</a><br />
            Website: <a href="https://weave.productivitygenius.app" style={{ color: 'var(--color-purple)' }}>weave.productivitygenius.app</a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
