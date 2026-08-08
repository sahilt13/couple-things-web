import React from 'react';
import InteractiveJars from './InteractiveJars';

const FeatureHighlights = () => {
  return (
    <section style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>What makes it work</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Couple Things isn't just a todo list. It's designed specifically to balance the load and foster appreciation.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '32px', alignItems: 'stretch', flexWrap: 'wrap' }}>
        
        {/* Left Column: Two smaller cards */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div className="glass" style={{ padding: '32px', flex: 1, transition: 'transform 0.2s ease' }} 
               onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
               onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(224, 86, 253, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
              <span style={{ fontSize: '24px' }}>⚖️</span>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>Balance the Load</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Visual jars automatically track who is carrying the mental and physical load of household chores. Prevent burnout before it happens.
            </p>
          </div>

          <div className="glass" style={{ padding: '32px', flex: 1, transition: 'transform 0.2s ease' }}
               onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
               onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 196, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
              <span style={{ fontSize: '24px' }}>🎭</span>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>Understand Each Other</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Daily mood logging helps you understand where your partner is at before you even walk through the door.
            </p>
          </div>

        </div>

        {/* Right Column: Interactive Jars */}
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <InteractiveJars />
        </div>

      </div>
    </section>
  );
};

export default FeatureHighlights;
