import React from 'react';

const AppScreenshots = () => {
  const screenshots = [1, 4, 5, 6, 2, 3];

  return (
    <section style={{ padding: '80px 0', textAlign: 'center' }}>
      <h3 className="section-title" style={{ marginBottom: '40px' }}>See it in action</h3>
      
      {/* Horizontal Scroll Container */}
      <div 
        className="horizontal-scroll-container hide-scrollbar" 
        style={{ 
          display: 'flex', 
          gap: '32px', 
          overflowX: 'auto', 
          padding: '0 40px 40px 40px', 
          justifyContent: 'flex-start',
          scrollSnapType: 'x mandatory',
          maxWidth: '862px',
          margin: '0 auto'
        }}
      >
        {screenshots.map((item) => (
          <div 
            key={item} 
            className="mobile-screenshot-card" 
            style={{ 
              width: '196px', 
              height: '420px', 
              flexShrink: 0,
              borderRadius: '28px',
              border: '8px solid #1a1a1a',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              backgroundColor: '#000',
              scrollSnapAlign: 'center'
            }}
          >
            {/* iPhone Notch */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '84px',
              height: '16px',
              backgroundColor: '#1a1a1a',
              borderBottomLeftRadius: '12px',
              borderBottomRightRadius: '12px',
              zIndex: 10
            }}></div>
            
            <img 
              src={`/${item}.PNG`} 
              alt={`App Screenshot ${item}`} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }} 
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default AppScreenshots;
