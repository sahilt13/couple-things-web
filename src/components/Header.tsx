import React from 'react';
import { WeaveLockup } from './WeaveLockup';

// The otter PNG and the "Couple Things" <h1> are gone, and with them the
// negative margin that used to claw back the transparent space around the
// artwork. The lockup is a single flex row with a real gap, so nothing has to
// be nudged.
const Header = () => {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px 24px 40px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Semantically the page's h1, visually the lockup. Screen readers get
          the brand name from the text inside it; the mark is aria-hidden. */}
      <h1 style={{ margin: 0 }}>
        <WeaveLockup size={88} />
      </h1>
    </header>
  );
};

export default Header;
