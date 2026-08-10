import React from 'react';
import BetaForm from './BetaForm';
import StoreLinks from './StoreLinks';

const CallToAction = () => {
  return (
    <section style={{ 
      padding: '120px 24px', 
      textAlign: 'center',
      position: 'relative',
      marginTop: '60px'
    }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(139,120,255,0.15) 0%, rgba(0,0,0,0) 70%)',
        zIndex: -1
      }} />

      <h2 className="section-title">
        Ready to evolve your <span className="gradient-text">relationship?</span>
      </h2>
      <p className="subtitle-regular" style={{ maxWidth: '600px', margin: '0 auto 48px' }}>
        Join the beta and be the first to experience a healthier, more organized, and deeply communicative way to manage life together.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <BetaForm />
      </div>

      {/* Below the form, not above it. The waitlist is still the primary ask
          while the apps are new — these are for people who would rather just
          install it now. */}
      <StoreLinks />
    </section>
  );
};

export default CallToAction;
