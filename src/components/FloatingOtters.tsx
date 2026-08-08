import React from 'react';

const otters = [
  // Top right, near the heading (formerly on the left)
  { src: '/images/welcome-otters.png', top: '5%', right: '4%', width: '180px', delay: '0s', positionClass: 'otter-top-right' },
  // Mid left, just above the jars
  { src: '/images/drama-otter.png', top: '45%', left: '6%', width: '160px', delay: '2s', positionClass: 'otter-mid-left' },
  // Bottom left, near the jars
  { src: '/images/gender-otter.png', top: '70%', left: '6%', width: '180px', delay: '1s', positionClass: 'otter-bottom-left' },
  // Bottom right, near the jars
  { src: '/images/notifications-otter.png', top: '80%', right: '6%', width: '170px', delay: '3s', positionClass: 'otter-bottom-right' },
];

const FloatingOtters = () => {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      zIndex: 0
    }}>
      {otters.map((otter, i) => (
        <img
          key={i}
          className={`mobile-otter ${otter.positionClass}`}
          src={otter.src}
          alt="Floating Otter"
          style={{
            position: 'absolute',
            top: otter.top,
            left: otter.left,
            right: otter.right,
            width: otter.width,
            objectFit: 'contain',
            opacity: 0.9,
            animation: `float 6s ease-in-out infinite alternate ${otter.delay}`
          }}
        />
      ))}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px) rotate(-5deg); }
            100% { transform: translateY(-20px) rotate(5deg); }
          }
        `}
      </style>
    </div>
  );
};

export default FloatingOtters;
