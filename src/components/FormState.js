import React, { useState } from 'react';
import Card from './Card';

const FormState = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    password_confirmation: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Form Submitted (useState):', formData);

    if (formData.password !== formData.password_confirmation) {
      alert('Passwords do not match!');
      return;
    }

    alert(`Form submitted via useState for ${formData.full_name}`);
  };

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
    <Card title="Form Handling via useState">
      <form id="info-form" onSubmit={handleSubmit}>
        <div style={inputGroupStyle}>
          <label htmlFor="full_name">Full Name</label>
          <input 
            type="text" 
            id="full_name" 
            value={formData.full_name} 
            onChange={handleChange} 
            style={inputStyle} 
            required 
          />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            value={formData.email} 
            onChange={handleChange} 
            style={inputStyle} 
            required 
          />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="password">Password</label>
          <input 
            type="password" 
            id="password" 
            value={formData.password} 
            onChange={handleChange} 
            style={inputStyle} 
            required 
          />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="password_confirmation">Password Confirmation</label>
          <input 
            type="password" 
            id="password_confirmation" 
            value={formData.password_confirmation} 
            onChange={handleChange} 
            style={inputStyle} 
            required 
          />
        </div>

        <button 
          type="submit" 
          style={{ width: '100%', padding: '10px', backgroundColor: '#6f42c1', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Submit
        </button>
      </form>
    </Card>
  );
};

export default FormState;