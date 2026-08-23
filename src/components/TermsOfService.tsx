import React from 'react';

interface LegalPageProps {
  onNavigateHome: () => void;
}

const TermsOfService: React.FC<LegalPageProps> = ({ onNavigateHome }) => {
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
          Terms of Service
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          <strong>Effective Date:</strong> July 29, 2026 | <strong>App:</strong> Weave: Shared Life Planner (formerly CoupleThings: Life Planner) | <strong>Provider:</strong> Productivity Genius
        </p>
      </div>

      <div className="glass" style={{ padding: '36px', borderRadius: '24px', lineHeight: 1.7, fontSize: '1rem', color: 'var(--text-secondary)' }}>
        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            1. Agreement to Terms
          </h2>
          <p>
            By downloading, accessing, or using <strong>Weave: Shared Life Planner</strong> ("the App"), provided by <strong>Productivity Genius</strong> ("we", "us", "our"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.
          </p>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            2. Purpose of the Service & User Conduct
          </h2>
          <p style={{ marginBottom: '12px' }}>
            Weave is a mobile life planning and invisible labor tracking application designed for cohabiting couples to foster appreciation, coordinate household tasks, and log emotional wellbeing.
          </p>
          <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>You agree to use the App in good faith for personal household coordination.</li>
            <li>You agree not to use the App to harass, abuse, or send unlawful or harmful content to your partner or others.</li>
            <li>You are responsible for maintaining confidentiality of your device and sign-in verification codes.</li>
          </ul>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            3. AI Feature Disclaimer (Weekly Briefings)
          </h2>
          <p style={{ marginBottom: '12px' }}>
            The App provides AI-generated weekly briefings utilizing Google Gemini technology based on user-entered tasks, mood logs, and selected "Drama Level" personality preferences.
          </p>
          <p style={{ backgroundColor: 'rgba(255, 94, 126, 0.1)', borderLeft: '4px solid var(--color-pink)', padding: '16px', borderRadius: '8px', color: 'var(--text-primary)' }}>
            <strong>Important Notice:</strong> AI Weekly Briefings are provided for reflection, entertainment, and communication support only. They do <strong>not</strong> constitute medical advice, psychological counseling, or professional couples therapy.
          </p>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            4. Intellectual Property
          </h2>
          <p>
            All original content, graphics, otter brand mascots, physics animations, UI design, trademarks, and code comprising Weave are the exclusive property of Productivity Genius. You are granted a limited, non-exclusive, non-transferable license to use the App for personal, non-commercial purposes.
          </p>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            5. Limitation of Liability & Warranties
          </h2>
          <p style={{ marginBottom: '12px' }}>
            The App is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express or implied.
          </p>
          <p>
            To the maximum extent permitted by applicable law, Productivity Genius shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of or inability to use the App.
          </p>
        </section>

        <section style={{ padding: 0, margin: '0 0 32px 0' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            6. Account Termination
          </h2>
          <p>
            You may terminate your account at any time by deleting your account inside the App settings or by requesting account removal at <a href="mailto:support@productivitygenius.app" style={{ color: 'var(--color-purple)' }}>support@productivitygenius.app</a>. We reserve the right to suspend or terminate accounts that violate these Terms of Service.
          </p>
        </section>

        <section style={{ padding: 0, margin: 0 }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
            7. Contact Information
          </h2>
          <p>
            For questions or support regarding these Terms of Service, please reach out to:
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>Productivity Genius</strong><br />
            Email: <a href="mailto:support@productivitygenius.app" style={{ color: 'var(--color-purple)' }}>support@productivitygenius.app</a><br />
            Website: <a href="https://weave.productivitygenius.app" style={{ color: 'var(--color-purple)' }}>weave.productivitygenius.app</a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
