import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Form from './components/Form';
import FormRef from './components/FormRef';
import FormState from './components/FormState';

const App = () => {
  const navStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #e9ecef',
    fontFamily: 'sans-serif'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#333',
    fontWeight: 'bold',
    padding: '8px 16px',
    borderRadius: '4px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
  };

  return (
    <Router>
      <header>
        <nav style={navStyle}>
          <Link to="/" id="form-link" style={linkStyle}>
            Layout Only
          </Link>
          <Link to="/form-ref" id="form-ref-link" style={linkStyle}>
            useRef Form
          </Link>
          <Link to="/form-state" id="form-state-link" style={linkStyle}>
            useState Form
          </Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/form-ref" element={<FormRef />} />
          <Route path="/form-state" element={<FormState />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;