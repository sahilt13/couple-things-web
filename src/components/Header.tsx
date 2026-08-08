import React from 'react';

const Header = () => {
  return (
    <header style={{ 
      display: 'flex', 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '0px',
      padding: '16px 24px 40px',
      position: 'relative',
      zIndex: 10
    }}>
      <img 
        className="logo-img"
        src="/images/logo.png" 
        alt="Couple Things Logo" 
        style={{ width: '160px', height: '160px', objectFit: 'contain', transform: 'translateY(-12px)' }} 
      />
      {/* Pacifico, matching the app. The old negative letter/word spacing is
          gone — those values were tightening a heavy sans, and a script is
          already joined; squeezing it collides the letterforms. */}
      <h1 className="logo-text" style={{
        fontSize: '3.5rem',
        margin: 0,
        marginLeft: '-24px' /* Negative margin to eat into the logo's transparent space */
      }}>
        Couple Things
      </h1>
    </header>
  );
};

export default Header;
