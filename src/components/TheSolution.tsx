import React from 'react';

const TheSolution = () => {
  return (
    <section style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 className="section-title gradient-text">
          Teamwork, minus the tension.
        </h2>
        <p className="subtitle-regular" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          This isn't just another boring to-do list where tasks go to die. It's a holistic system designed to help your relationship evolve mindfully, healthily, and collaboratively.
        </p>
      </div>

      <div className="horizontal-scroll-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', maxWidth: '1100px', margin: '0 auto' }}>

        {/* Card 1 */}
        <div className="glass mobile-solution-card" style={{ padding: '40px', transition: 'transform 0.2s ease', textAlign: 'left' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <img src="/images/notifications-otter.png" alt="Manage Life Together" style={{ width: '140px', height: '140px', objectFit: 'contain' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Manage Life Together</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.1rem' }}>
            From scrubbing the bathroom to booking international flights, put it all in the app. Having one combined space to track chores, bills, and date nights means no more forgetting, no more "I thought you booked that," and definitely no more arguing over who did what. It's life management made simple.
          </p>
        </div>

        {/* Card 2 */}
        <div className="glass mobile-solution-card" style={{ padding: '40px', transition: 'transform 0.2s ease', textAlign: 'left' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <img src="/images/welcome-otters.png" alt="See the Effort" style={{ width: '140px', height: '140px', objectFit: 'contain' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>See the Effort</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.1rem' }}>
            Every completed task—no matter how massive or small—drops a beautifully satisfying physics ball into your partner's jar. It’s an instant, visual representation of who is carrying the physical and mental load this week. It makes it undeniably clear when your partner desperately needs a break, or when they deserve a massive "thank you."
          </p>
        </div>

        {/* Card 3 */}
        <div className="glass mobile-solution-card" style={{ padding: '40px', transition: 'transform 0.2s ease', textAlign: 'left' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <img src="/images/drama-otter.png" alt="Moods & AI Mediation" style={{ width: '140px', height: '140px', objectFit: 'contain' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Moods & AI Mediation</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.1rem' }}>
            Check in on each other's emotional bandwidth with daily mood logging. Had a terrible Tuesday? Your partner will know to bring home takeout before they even walk in the door. Plus, our AI mediator steps in to summarize your week, squash petty friction, and remind you both to appreciate the little things that keep your relationship thriving.
          </p>
        </div>

      </div>
    </section>
  );
};

export default TheSolution;
