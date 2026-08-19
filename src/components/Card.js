import React from 'react';

const Card = ({ children, title }) => {
  const cardStyle = {
    maxWidth: '420px',
    margin: '30px auto',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
    fontFamily: 'sans-serif'
  };

  return (
    <div style={cardStyle}>
      {title && <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>{title}</h2>}
      {children}
    </div>
  );
};

export default Card;