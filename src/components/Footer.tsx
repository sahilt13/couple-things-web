import React from 'react';

interface FooterProps {
  onNavigatePrivacy?: () => void;
  onNavigateTerms?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigatePrivacy, onNavigateTerms }) => {
  return (
    <footer style={{
      padding: '40px 24px',
      textAlign: 'center',
      borderTop: '1px solid var(--border-color)',
      marginTop: '80px',
      color: 'var(--text-muted)'
    }}>
      <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>
        © {new Date().getFullYear()} CoupleThings by Productivity Genius. All rights reserved.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '12px', fontSize: '0.85rem' }}>
        <a 
          href="/privacy" 
          onClick={(e) => {
            if (onNavigatePrivacy) {
              e.preventDefault();
              onNavigatePrivacy();
            }
          }}
          style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
        >
          Privacy Policy
        </a>
        <span>•</span>
        <a 
          href="/terms" 
          onClick={(e) => {
            if (onNavigateTerms) {
              e.preventDefault();
              onNavigateTerms();
            }
          }}
          style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
        >
          Terms of Service
        </a>
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Making couples otterly in love, one task at a time. 🦦
      </p>
    </footer>
  );
};

export default Footer;
