import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FiArrowLeft, FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    password: false,
    confirmPassword: false
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Name validation
  const validateName = (name) => {
    if (!name.trim()) return 'Name is required';
    if (name.length > 16) return 'Name length should be less than 16 characters';
    if (/[^a-zA-Z\s]/.test(name)) return 'Name should not contain special characters';
    return '';
  };

  // Email validation - must end with @gmail.com and max 30 chars
  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required';
    if (email.length > 30) return 'Email must be less than 30 characters';
    if (!email.toLowerCase().endsWith('@gmail.com')) return 'Email must end with @gmail.com';
    return '';
  };

  // Phone validation
  const validatePhone = (phone) => {
    if (!phone.trim()) return 'Phone number is required';
    if (/[^0-9]/.test(phone)) return 'Only digits are allowed';
    if (phone.length !== 10) return 'Phone number should be exactly 10 digits';
    if (phone[0] === '0') return 'Phone number should not start with zero';
    return '';
  };

  // Password validation - length <12, at least 1 special char, 1 digit, no spaces
  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (/\s/.test(password)) return 'Password should not contain spaces';
    if (password.length > 12) return 'Password must be less than 12 characters';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'Password must contain at least 1 special character';
    if (!/\d/.test(password)) return 'Password must contain at least 1 digit';
    return '';
  };

  // Confirm password validation
  const validateConfirmPassword = (confirmPassword, password) => {
    if (!confirmPassword) return 'Please confirm your password';
    if (confirmPassword !== password) return 'Passwords do not match';
    return '';
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    let error = '';
    switch (field) {
      case 'name':
        error = validateName(formData.name);
        break;
      case 'email':
        error = validateEmail(formData.email);
        break;
      case 'phone':
        error = validatePhone(formData.phone);
        break;
      case 'password':
        error = validatePassword(formData.password);
        if (formData.confirmPassword) {
          setErrors(prev => ({
            ...prev,
            confirmPassword: validateConfirmPassword(formData.confirmPassword, formData.password)
          }));
        }
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(formData.confirmPassword, formData.password);
        break;
      default:
        break;
    }
    
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // For phone field, only allow digits
    let processedValue = value;
    if (name === 'phone') {
      processedValue = value.replace(/[^0-9]/g, '');
    }
    
    // Update form data
    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Validate confirm password when password changes
    if (name === 'password' && formData.confirmPassword) {
      const confirmError = validateConfirmPassword(formData.confirmPassword, processedValue);
      setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
    }

    // Validate confirm password field itself
    if (name === 'confirmPassword' && touched.confirmPassword) {
      const confirmError = validateConfirmPassword(processedValue, formData.password);
      setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
    }
  };

  const validateAllFields = () => {
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      phone: validatePhone(formData.phone),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.confirmPassword, formData.password)
    };
    
    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true
    });
    
    // Check if there are any errors
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    
    // Validate all fields
    const isValid = validateAllFields();
    
    if (!isValid) {
      // Show alert for the first error found
      const firstError = Object.values(errors).find(error => error);
      if (firstError) {
        alert(`Error: ${firstError}`);
      }
      return;
    }
    
    // If all validations pass
    console.log('Registration successful:', formData);
    alert('Account created successfully! Redirecting to login...');
    navigate('/signin');
  };

  // Check if button should be enabled
  const isFormValid = () => {
    return formData.name && 
           formData.email && 
           formData.phone && 
           formData.password && 
           formData.confirmPassword;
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
                  Full Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  className={`auth-input ${errors.name && (touched.name || submitAttempted) ? 'auth-input-error' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={() => handleBlur('name')}
                  placeholder="Enter your full name (max 16 chars, no special chars)"
                  maxLength={16}
                  required
                />
                {errors.name && (touched.name || submitAttempted) && (
                  <div className="auth-error-message">
                    <FiAlertCircle style={{ marginRight: '5px' }} />
                    {errors.name}
                  </div>
                )}
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiMail style={{ marginRight: '8px' }} />
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className={`auth-input ${errors.email && (touched.email || submitAttempted) ? 'auth-input-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur('email')}
                  placeholder="Enter email ending with @gmail.com (max 30 chars)"
                  maxLength={30}
                  required
                />
                {errors.email && (touched.email || submitAttempted) && (
                  <div className="auth-error-message">
                    <FiAlertCircle style={{ marginRight: '5px' }} />
                    {errors.email}
                  </div>
                )}
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiPhone style={{ marginRight: '8px' }} />
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  className={`auth-input ${errors.phone && (touched.phone || submitAttempted) ? 'auth-input-error' : ''}`}
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={() => handleBlur('phone')}
                  placeholder="Enter 10-digit number (no spaces, not starting with 0)"
                  maxLength={10}
                  required
                />
                {errors.phone && (touched.phone || submitAttempted) && (
                  <div className="auth-error-message">
                    <FiAlertCircle style={{ marginRight: '5px' }} />
                    {errors.phone}
                  </div>
                )}
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiLock style={{ marginRight: '8px' }} />
                  Password <span className="required">*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className={`auth-input ${errors.password && (touched.password || submitAttempted) ? 'auth-input-error' : ''}`}
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={() => handleBlur('password')}
                    placeholder="Password (max 12 chars, 1 special char, 1 digit, no spaces)"
                    maxLength={12}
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
                      cursor: 'pointer',
                      zIndex: 2
                    }}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && (touched.password || submitAttempted) && (
                  <div className="auth-error-message">
                    <FiAlertCircle style={{ marginRight: '5px' }} />
                    {errors.password}
                  </div>
                )}
              </div>
              
              <div className="auth-form-group">
                <label className="auth-label">
                  <FiLock style={{ marginRight: '8px' }} />
                  Confirm Password <span className="required">*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className={`auth-input ${errors.confirmPassword && (touched.confirmPassword || submitAttempted) ? 'auth-input-error' : ''}`}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={() => handleBlur('confirmPassword')}
                    placeholder="Confirm your password"
                    maxLength={12}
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
                      cursor: 'pointer',
                      zIndex: 2
                    }}
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.confirmPassword && (touched.confirmPassword || submitAttempted) && (
                  <div className="auth-error-message">
                    <FiAlertCircle style={{ marginRight: '5px' }} />
                    {errors.confirmPassword}
                  </div>
                )}
              </div>
              
              <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    required 
                    style={{ marginTop: '3px' }} 
                  />
                  <span style={{ fontSize: '14px', color: 'var(--swiggy-gray)', lineHeight: '1.4' }}>
                    I agree to the <Link to="/terms" style={{ color: 'var(--swiggy-orange)' }}>Terms & Conditions</Link> and <Link to="/privacy" style={{ color: 'var(--swiggy-orange)' }}>Privacy Policy</Link>
                  </span>
                </label>
              </div>
              
              <button 
                type="submit" 
                className="auth-btn"
              >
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