import React, { useRef } from 'react';
import Card from './Card';

const FormRef = () => {
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const passwordConfirmationRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      fullName: fullNameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      passwordConfirmation: passwordConfirmationRef.current.value
    };

    console.log('Form Submitted (useRef):', formData);

    if (formData.password !== formData.passwordConfirmation) {
      alert('Passwords do not match!');
      return;
    }

    alert(`Form submitted via useRef for ${formData.fullName}`);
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
    <Card title="Form Handling via useRef">
      <form id="info-form" onSubmit={handleSubmit}>
        <div style={inputGroupStyle}>
          <label htmlFor="full_name">Full Name</label>
          <input ref={fullNameRef} type="text" id="full_name" style={inputStyle} required />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="email">Email</label>
          <input ref={emailRef} type="email" id="email" style={inputStyle} required />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="password">Password</label>
          <input ref={passwordRef} type="password" id="password" style={inputStyle} required />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="password_confirmation">Password Confirmation</label>
          <input ref={passwordConfirmationRef} type="password" id="password_confirmation" style={inputStyle} required />
        </div>

        <button 
          type="submit" 
          style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Submit
        </button>
      </form>
    </Card>
  );
};

export default FormRef;