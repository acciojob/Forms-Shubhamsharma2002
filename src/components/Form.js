import React from 'react';
import Card from './Card';

const Form = () => {
  const inputGroupStyle = {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column'
  };

  const inputStyle = {
    padding: '8px 12px',
    marginTop: '4px',
    borderRadius: '4px',
    border: '1px solid #ccc'
  };

  return (
    <Card title="Standard Form (Layout Only)">
      <form id="info-form">
        <div style={inputGroupStyle}>
          <label htmlFor="full_name">Full Name</label>
          <input type="text" id="full_name" placeholder="John Doe" />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="john@example.com" />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="••••••••" />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="password_confirmation">Password Confirmation</label>
          <input type="password" id="password_confirmation" placeholder="••••••••" />
        </div>

        <button 
          type="submit" 
          style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Submit
        </button>
      </form>
    </Card>
  );
};

export default Form;