// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import { FiArrowLeft, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

// const SignIn = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Authentication logic here
//     navigate('/');
//   };

//   // Handle Google Sign In
//   const handleGoogleSignIn = () => {
//     // Navigate to Google OAuth or open in new tab
//     window.open('https://accounts.google.com/signin', '_blank');
//     // Alternatively, you can use your own Google OAuth implementation
//     // For production, use proper Google OAuth 2.0
//   };

//   // Handle Facebook Sign In
//   const handleFacebookSignIn = () => {
//     // Navigate to Facebook login or open in new tab
//     window.open('https://www.facebook.com/login', '_blank');
//     // Alternatively, you can use Facebook SDK
//     // For production, use proper Facebook OAuth 2.0
//   };

//   return (
//     <div className="signin-page">
//       <Header />
      
//       <div className="back-home" onClick={() => navigate('/')}>
//         <FiArrowLeft /> Back to Home
//       </div>

//       <div className="auth-page-container">
//         <div className="auth-card-enhanced">
//           <div className="auth-header">
//             <div className="auth-logo">Swiggy Clone</div>
//             <div className="auth-subtitle">Welcome Back</div>
//           </div>
          
//           <div className="auth-body">
//             <form onSubmit={handleSubmit}>
//               <div className="auth-form-group">
//                 <label className="auth-label">
//                   <FiMail style={{ marginRight: '8px' }} />
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   className="auth-input"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email"
//                   required
//                 />
//               </div>
              
//               <div className="auth-form-group">
//                 <label className="auth-label">
//                   <FiLock style={{ marginRight: '8px' }} />
//                   Password
//                 </label>
//                 <div style={{ position: 'relative' }}>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     className="auth-input"
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Enter your password"
//                     required
//                     style={{ paddingRight: '50px' }}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     style={{
//                       position: 'absolute',
//                       right: '15px',
//                       top: '50%',
//                       transform: 'translateY(-50%)',
//                       background: 'none',
//                       border: 'none',
//                       color: 'var(--swiggy-gray)',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     {showPassword ? <FiEyeOff /> : <FiEye />}
//                   </button>
//                 </div>
//               </div>
              
//               <div style={{ 
//                 display: 'flex', 
//                 justifyContent: 'space-between', 
//                 alignItems: 'center', 
//                 marginBottom: '25px' 
//               }}>
//                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
//                   <input type="checkbox" />
//                   <span style={{ fontSize: '14px', color: 'var(--swiggy-gray)' }}>Remember me</span>
//                 </label>
//                 <Link to="/forgot-password" style={{ 
//                   fontSize: '14px', 
//                   color: 'var(--swiggy-orange)', 
//                   textDecoration: 'none' 
//                 }}>
//                   Forgot Password?
//                 </Link>
//               </div>
              
//               <button type="submit" className="auth-btn">
//                 Sign In
//               </button>
              
//               <div style={{ 
//                 textAlign: 'center', 
//                 margin: '25px 0', 
//                 position: 'relative',
//                 color: 'var(--swiggy-gray)'
//               }}>
//                 <span style={{ background: 'white', padding: '0 15px' }}>or continue with</span>
//                 <div style={{ 
//                   position: 'absolute', 
//                   top: '50%', 
//                   left: 0, 
//                   right: 0, 
//                   height: '1px', 
//                   background: '#E8E8E8', 
//                   zIndex: -1 
//                 }} />
//               </div>
              
//               <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
//                 <button 
//                   type="button" 
//                   onClick={handleGoogleSignIn}
//                   style={{
//                     flex: 1,
//                     padding: '14px',
//                     border: '2px solid #E8E8E8',
//                     borderRadius: '10px',
//                     background: 'white',
//                     fontSize: '15px',
//                     fontWeight: '600',
//                     cursor: 'pointer',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: '10px',
//                     transition: 'all 0.3s'
//                   }}
//                   onMouseEnter={(e) => e.currentTarget.style.borderColor = '#4285F4'}
//                   onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E8E8E8'}
//                 >
//                   <img 
//                     src="https://www.google.com/favicon.ico" 
//                     alt="Google" 
//                     width="20" 
//                     height="20" 
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg';
//                     }}
//                   />
//                   Google
//                 </button>
//                 <button 
//                   type="button" 
//                   onClick={handleFacebookSignIn}
//                   style={{
//                     flex: 1,
//                     padding: '14px',
//                     border: '2px solid #E8E8E8',
//                     borderRadius: '10px',
//                     background: 'white',
//                     fontSize: '15px',
//                     fontWeight: '600',
//                     cursor: 'pointer',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: '10px',
//                     transition: 'all 0.3s'
//                   }}
//                   onMouseEnter={(e) => e.currentTarget.style.borderColor = '#1877F2'}
//                   onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E8E8E8'}
//                 >
//                   <img 
//                     src="https://www.facebook.com/favicon.ico" 
//                     alt="Facebook" 
//                     width="20" 
//                     height="20" 
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = 'https://upload.wikimedia.org/wikipedia/commons/b/b9/2023_Facebook_icon.svg';
//                     }}
//                   />
//                   Facebook
//                 </button>
//               </div>
              
//               <div className="auth-footer">
//                 Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
      
//      {/* <Footer /> */}
//     </div>
//   );
// };

// export default SignIn;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FiArrowLeft, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Authentication logic here
    navigate('/');
  };

  // Handle Google Sign In
  const handleGoogleSignIn = () => {
    // Correct Google sign-in URL
    window.open('https://accounts.google.com/', '_blank');
  };

  // Handle Facebook Sign In
  const handleFacebookSignIn = () => {
    // Correct Facebook login URL
    window.open('https://www.facebook.com/login.php', '_blank');
  };

  return (
    <div className="signin-page">
      <Header />
      
      <div className="back-home" onClick={() => navigate('/')}>
        <FiArrowLeft /> Back to Home
      </div>

      <div className="auth-page-container">
        <div className="auth-card-enhanced">
          <div className="auth-header">
            <div className="auth-logo">Swiggy Clone</div>
            <div className="auth-subtitle">Welcome Back</div>
          </div>
          
          <div className="auth-body">
            <form onSubmit={handleSubmit}>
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
                    placeholder="Enter your password"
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
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '25px' 
              }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" />
                  <span style={{ fontSize: '14px', color: 'var(--swiggy-gray)' }}>Remember me</span>
                </label>
                <Link to="/forgot-password" style={{ 
                  fontSize: '14px', 
                  color: 'var(--swiggy-orange)', 
                  textDecoration: 'none' 
                }}>
                  Forgot Password?
                </Link>
              </div>
              
              <button type="submit" className="auth-btn">
                Sign In
              </button>
              
              <div style={{ 
                textAlign: 'center', 
                margin: '25px 0', 
                position: 'relative',
                color: 'var(--swiggy-gray)'
              }}>
                <span style={{ background: 'white', padding: '0 15px' }}>or continue with</span>
                <div style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: 0, 
                  right: 0, 
                  height: '1px', 
                  background: '#E8E8E8', 
                  zIndex: -1 
                }} />
              </div>
              
              <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                <button 
                  type="button" 
                  onClick={handleGoogleSignIn}
                  style={{
                    flex: 1,
                    padding: '14px',
                    border: '2px solid #E8E8E8',
                    borderRadius: '10px',
                    background: 'white',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease',
                    color: '#4285F4'
                  }}
                  className="social-btn google-btn"
                >
                  <div style={{
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img 
                      src="https://www.google.com/favicon.ico" 
                      alt="Google" 
                      width="20" 
                      height="20"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        // Show text G as fallback
                        const parent = e.target.parentElement;
                        parent.innerHTML = '<span style="color: #4285F4; font-weight: bold; font-size: 16px;">G</span>';
                      }}
                    />
                  </div>
                  Google
                </button>
                <button 
                  type="button" 
                  onClick={handleFacebookSignIn}
                  style={{
                    flex: 1,
                    padding: '14px',
                    border: '2px solid #E8E8E8',
                    borderRadius: '10px',
                    background: 'white',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease',
                    color: '#1877F2'
                  }}
                  className="social-btn facebook-btn"
                >
                  <div style={{
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img 
                      src="https://www.facebook.com/favicon.ico" 
                      alt="Facebook" 
                      width="20" 
                      height="20"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        // Show text f as fallback
                        const parent = e.target.parentElement;
                        parent.innerHTML = '<span style="color: #1877F2; font-weight: bold; font-size: 16px;">f</span>';
                      }}
                    />
                  </div>
                  Facebook
                </button>
              </div>
              
              <div className="auth-footer">
                Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
      
     {/* <Footer /> */}
    </div>
  );
};

export default SignIn;