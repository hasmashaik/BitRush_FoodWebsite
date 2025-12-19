import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FiArrowLeft, FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    // Registration logic here
    navigate('/signin');
  };

  return (
    <div className="signup-page">
      <Header />
      
      <div className="back-home" onClick={() => navigate('/')}>
        <FiArrowLeft /> Back to Home
      </div>

      <div className="auth-page-container">
        <div className="auth-card-enhanced">
          <div className="auth-header">
            <div className="auth-logo">Swiggy Clone</div>
            <div className="auth-subtitle">Create Your Account</div>
          </div>
          
          <div className="auth-body">
            <form onSubmit={handleSubmit}>
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiUser style={{ marginRight: '8px' }} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  className="auth-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiMail style={{ marginRight: '8px' }} />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  className="auth-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiPhone style={{ marginRight: '8px' }} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  className="auth-input"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiLock style={{ marginRight: '8px' }} />
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="auth-input"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    style={{ paddingRight: '50px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--swiggy-gray)',
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiLock style={{ marginRight: '8px' }} />
                  Confirm Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className="auth-input"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    style={{ paddingRight: '50px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--swiggy-gray)',
                      cursor: 'pointer'
                    }}
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
              
              <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" required style={{ marginTop: '3px' }} />
                  <span style={{ fontSize: '14px', color: 'var(--swiggy-gray)', lineHeight: '1.4' }}>
                    I agree to the <Link to="/terms" style={{ color: 'var(--swiggy-orange)' }}>Terms & Conditions</Link> and <Link to="/privacy" style={{ color: 'var(--swiggy-orange)' }}>Privacy Policy</Link>
                  </span>
                </label>
              </div>
              
              <button type="submit" className="auth-btn">
                Create Account
              </button>
              
              <div className="auth-footer" style={{ marginTop: '25px' }}>
                Already have an account? <Link to="/signin" className="auth-link">Sign In</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      {/* <Footer /> */}
    </div>
  );
};

export default SignUp;