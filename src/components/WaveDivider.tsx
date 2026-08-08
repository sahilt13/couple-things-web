import React from 'react';

interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

const WaveDivider: React.FC<WaveDividerProps> = ({ topColor, bottomColor, flip = false }) => {
  return (
    <div style={{ 
      width: '100%', 
      overflow: 'hidden', 
      lineHeight: 0,
      backgroundColor: topColor,
      transform: flip ? 'rotate(180deg)' : 'none',
      position: 'relative',
      zIndex: 5
    }}>
      <svg 
        viewBox="0 0 1200 120" 
        preserveAspectRatio="none" 
        style={{ 
          display: 'block', 
          width: 'calc(100% + 1.3px)', 
          height: '60px', /* Reduced height for subtlety */
          transform: 'scaleX(1.5)' /* Smooth out the curve */
        }}
      >
        <path 
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,192.39,101.4c61.56-18.1,114-41.6,129-45z" 
          fill={bottomColor}
        ></path>
      </svg>
    </div>
  );
};

export default WaveDivider;
