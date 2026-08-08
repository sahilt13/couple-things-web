import React from 'react';
import InteractiveJars from './InteractiveJars';
import FloatingOtters from './FloatingOtters';

const HeroSection = () => {
  return (
    <section className="hero-section" style={{ 
      minHeight: '80vh', 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      position: 'relative',
      zIndex: 10,
      paddingTop: '40px',
      textAlign: 'center'
    }}>
      
      {/* Background glowing orbs (Optimized for Safari/iOS using radial-gradient instead of heavy filter: blur) */}
      <div style={{
        position: 'absolute', top: '10%', left: '20%', width: '600px', height: '600px', transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(139,120,255,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: -1
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '20%', width: '800px', height: '800px', transform: 'translate(50%, 50%)',
        background: 'radial-gradient(circle, rgba(255,94,126,0.1) 0%, rgba(0,0,0,0) 70%)', zIndex: -1
      }} />

      {/* Floating Otters scoped to Hero */}
      <FloatingOtters />

      {/* Hero Content */}
      <div className="hero-content animate-fade-in" style={{ maxWidth: '800px', zIndex: 1, marginBottom: '60px' }}>
        <h1 className="hero-title">
          Live in harmony. <br />
          <span className="gradient-text">Grow together.</span>
        </h1>
        
        <p className="subtitle-regular" style={{ maxWidth: '650px', margin: '0 auto 16px' }}>
          Moving in together is amazing... right up until you have to coordinate holiday flights, split the internet bill, and remember who was supposed to book the dinner reservation.
        </p>
        <p className="subtitle-regular" style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Couple Things is the ultimate app for modern partners to share the mental load of life. Manage everything from daily chores to epic vacations, track your moods, and visibly celebrate your everyday wins—without the nagging.
        </p>
      </div>

      {/* The Physics Jars as the interactive Hero element */}
      <div style={{ zIndex: 2, width: '100vw', display: 'flex', justifyContent: 'center', overflowX: 'hidden' }}>
        <div className="mobile-scale-jars">
          <InteractiveJars />
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
