// import React, { useState, useEffect } from 'react';
// import './Account.css';

// const Account = () => {
//   const [formType, setFormType] = useState('signin');

//   useEffect(() => {
//     const container = document.getElementById('particles');
//     const particleCount = 15;
//     for (let i = 0; i < particleCount; i++) {
//       const particle = document.createElement('div');
//       particle.className = 'particle';
//       particle.style.left = Math.random() * 100 + '%';
//       particle.style.animationDelay = Math.random() * 8 + 's';
//       particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//       container.appendChild(particle);
//     }
//   }, []);

//   const switchForm = (type) => {
//     setFormType(type);
//   };

//   const handleSignIn = (e) => {
//     e.preventDefault();
//     console.log('Sign in form submitted');
//   };

//   const handleSignUp = (e) => {
//     e.preventDefault();
//     console.log('Sign up form submitted');
//   };

//   return (
//     <div className="account-page">
//       <div className="particles-container" id="particles"></div>

//       <div className="glow-lines">
//         <div className="glow-line"></div>
//         <div className="glow-line"></div>
//         <div className="glow-line"></div>
//       </div>

//       <div className="login-container">
//         <div className="brand-header">
//           <h1 className="brand-title">GlamAura</h1>
//           <p className="brand-subtitle">Luxury • Fashion • Exclusive</p>
//         </div>

//         <div className="toggle-section">
//           <button className={`toggle-btn ${formType === 'signin' ? 'active' : ''}`} onClick={() => switchForm('signin')}>Sign In</button>
//           <button className={`toggle-btn ${formType === 'signup' ? 'active' : ''}`} onClick={() => switchForm('signup')}>Sign Up</button>
//         </div>

//         <div className="form-wrapper">
//           <form className={`form ${formType === 'signin' ? 'active' : ''}`} onSubmit={handleSignIn}>
//             <div className="input-group">
//               <input type="email" className="input-field" placeholder="Email or Username" required />
//             </div>
//             <div className="input-group">
//               <input type="password" className="input-field" placeholder="Password" required />
//             </div>
//             <a href="#" className="forgot-password">Forgot Password?</a>
//             <button type="submit" className="submit-btn">Sign In</button>
//           </form>

//           <form className={`form ${formType === 'signup' ? 'active' : ''}`} onSubmit={handleSignUp}>
//             <div className="input-group">
//               <input type="text" className="input-field" placeholder="Full Name" required />
//             </div>
//             <div className="input-group">
//               <input type="email" className="input-field" placeholder="Email" required />
//             </div>
//             <div className="input-group">
//               <input type="password" className="input-field" placeholder="Password" required />
//             </div>
//             <div className="input-group">
//               <input type="password" className="input-field" placeholder="Confirm Password" required />
//             </div>
//             <button type="submit" className="submit-btn">Sign Up</button>
//           </form>
//         </div>

//         <div className="social-section">
//           <div className="divider">
//             <span className="divider-text">Or continue with</span>
//           </div>
//           <div className="social-buttons">
//             <div className="social-btn" title="Continue with Google">
//               <svg viewBox="0 0 24 24">
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//             </div>
//             <div className="social-btn" title="Continue with Facebook">
//               <svg viewBox="0 0 24 24">
//                 <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//               </svg>
//             </div>
//           </div>
//         </div>

//         <div className="bottom-text">
//           {formType === 'signin' ? (
//             <>Don't have an account? <a href="#" onClick={() => switchForm('signup')}>Sign up</a></>
//           ) : (
//             <>Already have an account? <a href="#" onClick={() => switchForm('signin')}>Sign in</a></>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;



// import React, { useState, useEffect } from 'react';
// import './Account.css';

// const Account = () => {
//   const [formType, setFormType] = useState('signin');

//   useEffect(() => {
//     const container = document.getElementById('account-particles');
//     const particleCount = 15;
//     for (let i = 0; i < particleCount; i++) {
//       const particle = document.createElement('div');
//       particle.className = 'account-particle';
//       particle.style.left = Math.random() * 100 + '%';
//       particle.style.animationDelay = Math.random() * 8 + 's';
//       particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//       container.appendChild(particle);
//     }
//   }, []);

//   const switchForm = (type) => {
//     setFormType(type);
//   };

//   const handleSignIn = (e) => {
//     e.preventDefault();
//     console.log('Sign in form submitted');
//   };

//   const handleSignUp = (e) => {
//     e.preventDefault();
//     console.log('Sign up form submitted');
//   };

//   return (
//     <div className="account-page">
//       <div className="account-particles-container" id="account-particles"></div>

//       <div className="account-glow-lines">
//         <div className="account-glow-line"></div>
//         <div className="account-glow-line"></div>
//         <div className="account-glow-line"></div>
//       </div>

//       <div className="account-login-container">
//         <div className="account-brand-header">
//           <h1 className="account-brand-title">GlamAura</h1>
//           <p className="account-brand-subtitle">Luxury • Fashion • Exclusive</p>
//         </div>

//         <div className="account-toggle-section">
//           <button className={`account-toggle-btn ${formType === 'signin' ? 'active' : ''}`} onClick={() => switchForm('signin')}>Sign In</button>
//           <button className={`account-toggle-btn ${formType === 'signup' ? 'active' : ''}`} onClick={() => switchForm('signup')}>Sign Up</button>
//         </div>

//         <div className="account-form-wrapper">
//           <form className={`account-form ${formType === 'signin' ? 'active' : ''}`} onSubmit={handleSignIn}>
//             <div className="account-input-group">
//               <input type="email" className="account-input-field" placeholder="Email or Username" required />
//             </div>
//             <div className="account-input-group">
//               <input type="password" className="account-input-field" placeholder="Password" required />
//             </div>
//             <a href="#" className="account-forgot-password">Forgot Password?</a>
//             <button type="submit" className="account-submit-btn">Sign In</button>
//           </form>

//           <form className={`account-form ${formType === 'signup' ? 'active' : ''}`} onSubmit={handleSignUp}>
//             <div className="account-input-group">
//               <input type="text" className="account-input-field" placeholder="Full Name" required />
//             </div>
//             <div className="account-input-group">
//               <input type="email" className="account-input-field" placeholder="Email" required />
//             </div>
//             <div className="account-input-group">
//               <input type="password" className="account-input-field" placeholder="Password" required />
//             </div>
//             <div className="account-input-group">
//               <input type="password" className="account-input-field" placeholder="Confirm Password" required />
//             </div>
//             <button type="submit" className="account-submit-btn">Sign Up</button>
//           </form>
//         </div>

//         <div className="account-social-section">
//           <div className="account-divider">
//             <span className="account-divider-text">Or continue with</span>
//           </div>
//           <div className="account-social-buttons">
//             <div className="account-social-btn" title="Continue with Google">
//               <svg viewBox="0 0 24 24">
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//             </div>
//             <div className="account-social-btn" title="Continue with Facebook">
//               <svg viewBox="0 0 24 24">
//                 <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//               </svg>
//             </div>
//           </div>
//         </div>

//         <div className="account-bottom-text">
//           {formType === 'signin' ? (
//             <>Don't have an account? <a href="#" onClick={() => switchForm('signup')}>Sign up</a></>
//           ) : (
//             <>Already have an account? <a href="#" onClick={() => switchForm('signin')}>Sign in</a></>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;



// import React, { useState, useEffect } from 'react';
// import './Account.css';

// const Account = () => {
//   const [formType, setFormType] = useState('signin');

//   useEffect(() => {
//     const container = document.getElementById('account-particles');
//     const particleCount = 15;
//     for (let i = 0; i < particleCount; i++) {
//       const particle = document.createElement('div');
//       particle.className = 'account-particle';
//       particle.style.left = Math.random() * 100 + '%';
//       particle.style.animationDelay = Math.random() * 8 + 's';
//       particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//       container.appendChild(particle);
//     }
//   }, []);

//   const switchForm = (type) => {
//     setFormType(type);
//   };

//   const handleSignIn = (e) => {
//     e.preventDefault();
//     console.log('Sign in form submitted');
//   };

//   const handleSignUp = (e) => {
//     e.preventDefault();
//     console.log('Sign up form submitted');
//   };

//   return (
//     <div className="account-page">
//       <div className="account-particles-container" id="account-particles"></div>

//       <div className="account-glow-lines">
//         <div className="account-glow-line"></div>
//         <div className="account-glow-line"></div>
//         <div className="account-glow-line"></div>
//       </div>

//       <div className="account-login-container">
//         {/* Brand Header (centered using inline style) */}
//         <div style={{ textAlign: 'center', marginBottom: '28px' }}>
//           <h1 className="account-brand-title">GlamAura</h1>
//           <p className="account-brand-subtitle">Luxury • Fashion • Exclusive</p>
//         </div>

//         {/* Toggle Buttons */}
//         <div className="account-toggle-section">
//           <button
//             className={`account-toggle-btn ${formType === 'signin' ? 'active' : ''}`}
//             onClick={() => switchForm('signin')}
//           >
//             Sign In
//           </button>
//           <button
//             className={`account-toggle-btn ${formType === 'signup' ? 'active' : ''}`}
//             onClick={() => switchForm('signup')}
//           >
//             Sign Up
//           </button>
//         </div>

//         {/* Forms */}
//         <div className="account-form-wrapper">
//           {/* Sign In Form */}
//           <form className={`account-form ${formType === 'signin' ? 'active' : ''}`} onSubmit={handleSignIn}>
//             <div className="account-input-group">
//               <input type="email" className="account-input-field" placeholder="Email or Username" required />
//             </div>
//             <div className="account-input-group">
//               <input type="password" className="account-input-field" placeholder="Password" required />
//             </div>
//             <a href="#" className="account-forgot-password">Forgot Password?</a>
//             <button type="submit" className="account-submit-btn">Sign In</button>
//           </form>

//           {/* Sign Up Form */}
//           <form className={`account-form ${formType === 'signup' ? 'active' : ''}`} onSubmit={handleSignUp}>
//             <div className="account-input-group">
//               <input type="text" className="account-input-field" placeholder="Full Name" required />
//             </div>
//             <div className="account-input-group">
//               <input type="email" className="account-input-field" placeholder="Email" required />
//             </div>
//             <div className="account-input-group">
//               <input type="password" className="account-input-field" placeholder="Password" required />
//             </div>
//             <div className="account-input-group">
//               <input type="password" className="account-input-field" placeholder="Confirm Password" required />
//             </div>
//             <button type="submit" className="account-submit-btn">Sign Up</button>
//           </form>
//         </div>

//         {/* Social Section (layout fixed here) */}
//         <div className="account-social-section" style={{ marginTop: '40px' }}>
//           <div className="account-divider">
//             <span className="account-divider-text">Or continue with</span>
//           </div>
//           <div className="account-social-buttons" style={{ justifyContent: 'center', display: 'flex', gap: '16px' }}>
//             <div className="account-social-btn" title="Continue with Google">
//               <svg viewBox="0 0 24 24" style={{ width: '24px', height: '24px', fill: '#FFD700' }}>
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//             </div>
//             <div className="account-social-btn" title="Continue with Facebook">
//               <svg viewBox="0 0 24 24" style={{ width: '24px', height: '24px', fill: '#FFD700' }}>
//                 <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//               </svg>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Text */}
//         <div className="account-bottom-text" style={{ marginTop: '30px' }}>
//           {formType === 'signin' ? (
//             <>Don't have an account? <a href="#" onClick={() => switchForm('signup')}>Sign up</a></>
//           ) : (
//             <>Already have an account? <a href="#" onClick={() => switchForm('signin')}>Sign in</a></>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;



// import React, { useState, useEffect } from 'react';

// const Account = () => {
//   const [isSignIn, setIsSignIn] = useState(true);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });

//   // Create floating particles
//   useEffect(() => {
//     const createParticles = () => {
//       const container = document.getElementById('particles');
//       if (!container) return;
      
//       // Clear existing particles
//       container.innerHTML = '';
      
//       const particleCount = 15;
//       for (let i = 0; i < particleCount; i++) {
//         const particle = document.createElement('div');
//         particle.className = 'particle';
//         particle.style.left = Math.random() * 100 + '%';
//         particle.style.animationDelay = Math.random() * 8 + 's';
//         particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//         container.appendChild(particle);
//       }
//     };

//     createParticles();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (isSignIn) {
//       console.log('Sign in:', { email: formData.email, password: formData.password });
//       // Add your sign-in logic here
//     } else {
//       console.log('Sign up:', formData);
//       // Add your sign-up logic here
//     }
//   };

//   const switchForm = (formType) => {
//     setIsSignIn(formType === 'signin');
//     // Reset form data when switching
//     setFormData({
//       fullName: '',
//       email: '',
//       password: '',
//       confirmPassword: ''
//     });
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative font-poppins">
//       {/* Floating particles container */}
//       <div id="particles" className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"></div>

//       {/* Glow lines */}
//       <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20">
//         <div className="glow-line absolute top-1/5 left-0 w-full h-px"></div>
//         <div className="glow-line absolute top-3/5 right-0 w-4/5 h-px"></div>
//         <div className="glow-line absolute top-4/5 left-0 w-3/5 h-px"></div>
//       </div>

//       {/* Main container */}
//       <div className="login-container relative z-30 w-full max-w-lg mx-4 p-12 rounded-3xl">
//         {/* Brand Header */}
//         <div className="text-center mb-12">
//           <h1 className="brand-title text-5xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text mb-3 tracking-wider font-urbanist">
//             GlamAura
//           </h1>
//           <p className="text-yellow-50 text-sm tracking-widest uppercase opacity-90 font-light">
//             Luxury • Fashion • Exclusive
//           </p>
//         </div>

//         {/* Toggle Section */}
//         <div className="toggle-section relative mb-10 flex rounded-3xl p-2 overflow-hidden">
//           <button
//             className={`toggle-btn flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-400 relative overflow-hidden ${
//               isSignIn 
//                 ? 'active bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-lg transform -translate-y-0.5 scale-105' 
//                 : 'text-yellow-50 hover:text-yellow-300'
//             }`}
//             onClick={() => switchForm('signin')}
//           >
//             Sign In
//           </button>
//           <button
//             className={`toggle-btn flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-400 relative overflow-hidden ${
//               !isSignIn 
//                 ? 'active bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-lg transform -translate-y-0.5 scale-105' 
//                 : 'text-yellow-50 hover:text-yellow-300'
//             }`}
//             onClick={() => switchForm('signup')}
//           >
//             Sign Up
//           </button>
//         </div>

//         {/* Form Wrapper */}
//         <div className="relative min-h-96 mb-8">
//           {/* Sign In Form */}
//           <form
//             className={`form absolute top-0 left-0 right-0 transition-all duration-600 ${
//               isSignIn 
//                 ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
//                 : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
//             }`}
//             onSubmit={handleSubmit}
//           >
//             <div className="space-y-6">
//               <div className="input-group">
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className="input-field w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400 focus:bg-white/12 focus:shadow-lg focus:shadow-yellow-400/20 transition-all duration-300"
//                   placeholder="Email or Username"
//                   required
//                 />
//               </div>
//               <div className="input-group">
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className="input-field w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400 focus:bg-white/12 focus:shadow-lg focus:shadow-yellow-400/20 transition-all duration-300"
//                   placeholder="Password"
//                   required
//                 />
//               </div>
//               <div className="text-right -mt-2 mb-8">
//                 <a
//                   href="#"
//                   className="forgot-password text-yellow-400 text-sm font-medium hover:text-yellow-300 transition-all duration-300 relative"
//                 >
//                   Forgot Password?
//                 </a>
//               </div>
//               <button
//                 type="submit"
//                 className="submit-btn w-full py-5 rounded-2xl bg-yellow-400/10 backdrop-blur-md border-2 border-yellow-400 text-yellow-50 font-bold text-lg hover:text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600 hover:shadow-lg hover:shadow-yellow-400/40 hover:-translate-y-1 transition-all duration-400 relative overflow-hidden"
//               >
//                 Sign In
//               </button>
//             </div>
//           </form>

//           {/* Sign Up Form */}
//           <form
//             className={`form absolute top-0 left-0 right-0 transition-all duration-600 ${
//               !isSignIn 
//                 ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
//                 : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
//             }`}
//             onSubmit={handleSubmit}
//           >
//             <div className="space-y-6">
//               <div className="input-group">
//                 <input
//                   type="text"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleInputChange}
//                   className="input-field w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400 focus:bg-white/12 focus:shadow-lg focus:shadow-yellow-400/20 transition-all duration-300"
//                   placeholder="Full Name"
//                   required
//                 />
//               </div>
//               <div className="input-group">
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className="input-field w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400 focus:bg-white/12 focus:shadow-lg focus:shadow-yellow-400/20 transition-all duration-300"
//                   placeholder="Email"
//                   required
//                 />
//               </div>
//               <div className="input-group">
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className="input-field w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400 focus:bg-white/12 focus:shadow-lg focus:shadow-yellow-400/20 transition-all duration-300"
//                   placeholder="Password"
//                   required
//                 />
//               </div>
//               <div className="input-group">
//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleInputChange}
//                   className="input-field w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400 focus:bg-white/12 focus:shadow-lg focus:shadow-yellow-400/20 transition-all duration-300"
//                   placeholder="Confirm Password"
//                   required
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="submit-btn w-full py-5 rounded-2xl bg-yellow-400/10 backdrop-blur-md border-2 border-yellow-400 text-yellow-50 font-bold text-lg hover:text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600 hover:shadow-lg hover:shadow-yellow-400/40 hover:-translate-y-1 transition-all duration-400 relative overflow-hidden"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </form>
//         </div>

//         {/* Social Login Section */}
//         <div className="social-section my-10">
//           <div className="divider flex items-center mb-6">
//             <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//             <span className="px-5 text-yellow-50 text-sm uppercase tracking-wide font-light">
//               Or continue with
//             </span>
//             <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//           </div>
          
//           <div className="flex justify-center gap-4">
//             <button
//               type="button"
//               className="social-btn w-14 h-14 bg-white/8 backdrop-blur-md border border-yellow-400/20 rounded-full flex items-center justify-center hover:border-yellow-400 hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 relative overflow-hidden"
//               title="Continue with Google"
//             >
//               <svg className="w-6 h-6 fill-yellow-400" viewBox="0 0 24 24">
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//             </button>
            
//             <button
//               type="button"
//               className="social-btn w-14 h-14 bg-white/8 backdrop-blur-md border border-yellow-400/20 rounded-full flex items-center justify-center hover:border-yellow-400 hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 relative overflow-hidden"
//               title="Continue with Facebook"
//             >
//               <svg className="w-6 h-6 fill-yellow-400" viewBox="0 0 24 24">
//                 <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Bottom Text */}
//         <div className="text-center text-yellow-50 text-sm">
//           {isSignIn ? (
//             <>
//               Don't have an account?{' '}
//               <button
//                 type="button"
//                 onClick={() => switchForm('signup')}
//                 className="text-yellow-400 font-semibold hover:text-yellow-300 transition-all duration-300 relative"
//               >
//                 Sign up
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{' '}
//               <button
//                 type="button"
//                 onClick={() => switchForm('signin')}
//                 className="text-yellow-400 font-semibold hover:text-yellow-300 transition-all duration-300 relative"
//               >
//                 Sign in
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;



// import React, { useState, useEffect } from 'react';

// const Account = () => {
//   const [isSignIn, setIsSignIn] = useState(true);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });

//   useEffect(() => {
//     const createParticles = () => {
//       const container = document.getElementById('particles');
//       if (!container) return;

//       container.innerHTML = '';
//       const particleCount = 15;
//       for (let i = 0; i < particleCount; i++) {
//         const particle = document.createElement('div');
//         particle.className = 'particle';
//         particle.style.left = Math.random() * 100 + '%';
//         particle.style.animationDelay = Math.random() * 8 + 's';
//         particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//         container.appendChild(particle);
//       }
//     };

//     createParticles();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (isSignIn) {
//       console.log('Sign in:', { email: formData.email, password: formData.password });
//     } else {
//       console.log('Sign up:', formData);
//     }
//   };

//   const switchForm = (formType) => {
//     setIsSignIn(formType === 'signin');
//     setFormData({
//       fullName: '',
//       email: '',
//       password: '',
//       confirmPassword: ''
//     });
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative font-poppins pt-24">
//       <div id="particles" className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"></div>

//       <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20">
//         <div className="glow-line absolute top-1/5 left-0 w-full h-px"></div>
//         <div className="glow-line absolute top-3/5 right-0 w-4/5 h-px"></div>
//         <div className="glow-line absolute top-4/5 left-0 w-3/5 h-px"></div>
//       </div>

//       <div className="login-container relative z-30 w-full max-w-lg mx-4 p-12 rounded-3xl">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text mb-3 tracking-wider font-urbanist">
//             GlamAura
//           </h1>
//           <p className="text-yellow-50 text-sm tracking-widest uppercase opacity-90 font-light">
//             Luxury • Fashion • Exclusive
//           </p>
//         </div>

//         <div className="toggle-section relative mb-10 flex rounded-3xl p-2 overflow-hidden">
//           <button
//             className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-400 relative overflow-hidden ${
//               isSignIn 
//                 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-lg transform -translate-y-0.5 scale-105' 
//                 : 'text-yellow-50 hover:text-yellow-300'
//             }`}
//             onClick={() => switchForm('signin')}
//           >
//             Sign In
//           </button>
//           <button
//             className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-400 relative overflow-hidden ${
//               !isSignIn 
//                 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-lg transform -translate-y-0.5 scale-105' 
//                 : 'text-yellow-50 hover:text-yellow-300'
//             }`}
//             onClick={() => switchForm('signup')}
//           >
//             Sign Up
//           </button>
//         </div>

//         <div className="relative min-h-96 mb-8">
//           {/* Sign In */}
//           <form
//             className={`absolute top-0 left-0 right-0 transition-all duration-600 ${
//               isSignIn ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
//             }`}
//             onSubmit={handleSubmit}
//           >
//             <div className="space-y-6">
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400"
//                 placeholder="Email or Username"
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400"
//                 placeholder="Password"
//                 required
//               />
//               <div className="text-right -mt-2 mb-8">
//                 <a href="#" className="text-yellow-400 text-sm font-medium hover:text-yellow-300">
//                   Forgot Password?
//                 </a>
//               </div>
//               <button
//                 type="submit"
//                 className="w-full py-5 rounded-2xl bg-yellow-400/10 border-2 border-yellow-400 text-yellow-50 font-bold hover:text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600"
//               >
//                 Sign In
//               </button>
//             </div>
//           </form>

//           {/* Sign Up */}
//           <form
//             className={`absolute top-0 left-0 right-0 transition-all duration-600 ${
//               !isSignIn ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
//             }`}
//             onSubmit={handleSubmit}
//           >
//             <div className="space-y-6">
//               <input
//                 type="text"
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={handleInputChange}
//                 className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400"
//                 placeholder="Full Name"
//                 required
//               />
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400"
//                 placeholder="Email"
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400"
//                 placeholder="Password"
//                 required
//               />
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleInputChange}
//                 className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400"
//                 placeholder="Confirm Password"
//                 required
//               />
//               <button
//                 type="submit"
//                 className="w-full py-5 rounded-2xl bg-yellow-400/10 border-2 border-yellow-400 text-yellow-50 font-bold hover:text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </form>
//         </div>

//         {/* Social Logins */}
//         <div className="my-10">
//           <div className="flex items-center mb-6">
//             <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//             <span className="px-5 text-yellow-50 text-sm uppercase tracking-wide font-light">Or continue with</span>
//             <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//           </div>
//           <div className="flex justify-center gap-4">
//             <button className="w-14 h-14 bg-white/8 border border-yellow-400/20 rounded-full flex items-center justify-center hover:border-yellow-400">
//               <svg className="w-6 h-6 fill-yellow-400" viewBox="0 0 24 24">
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//             </button>
//             <button className="w-14 h-14 bg-white/8 border border-yellow-400/20 rounded-full flex items-center justify-center hover:border-yellow-400">
//               <svg className="w-6 h-6 fill-yellow-400" viewBox="0 0 24 24">
//                 <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;



// import React, { useState, useEffect } from 'react';

// const Account = () => {
//   const [isSignIn, setIsSignIn] = useState(true);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });

//   useEffect(() => {
//     const createParticles = () => {
//       const container = document.getElementById('particles');
//       if (!container) return;
//       container.innerHTML = '';
//       const particleCount = 15;
//       for (let i = 0; i < particleCount; i++) {
//         const particle = document.createElement('div');
//         particle.className = 'particle';
//         particle.style.left = Math.random() * 100 + '%';
//         particle.style.animationDelay = Math.random() * 8 + 's';
//         particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//         container.appendChild(particle);
//       }
//     };

//     createParticles();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (isSignIn) {
//       console.log('Sign in:', { email: formData.email, password: formData.password });
//     } else {
//       console.log('Sign up:', formData);
//     }
//   };

//   const switchForm = (formType) => {
//     setIsSignIn(formType === 'signin');
//     setFormData({
//       fullName: '',
//       email: '',
//       password: '',
//       confirmPassword: ''
//     });
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative font-poppins pt-24">
//       <div id="particles" className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"></div>

//       <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20">
//         <div className="glow-line absolute top-1/5 left-0 w-full h-px"></div>
//         <div className="glow-line absolute top-3/5 right-0 w-4/5 h-px"></div>
//         <div className="glow-line absolute top-4/5 left-0 w-3/5 h-px"></div>
//       </div>

//       <div className="login-container relative z-30 w-full max-w-lg mx-4 p-12 rounded-3xl border-2 border-yellow-500 shadow-[0_0_60px_rgba(255,215,0,0.3)] animate-fade-in-up">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-black text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text mb-3 tracking-wider font-urbanist animate-fade-in-up">
//             GlamAura
//           </h1>
//           <p className="text-yellow-50 text-sm tracking-widest uppercase opacity-90 font-light">
//             Luxury • Fashion • Exclusive
//           </p>
//         </div>

//         <div className="toggle-section relative mb-10 flex rounded-3xl p-2 overflow-hidden">
//           <button
//             className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-400 relative overflow-hidden ${
//               isSignIn 
//                 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-md transform -translate-y-0.5 scale-105' 
//                 : 'text-yellow-50 hover:text-yellow-300'
//             }`}
//             onClick={() => switchForm('signin')}
//           >
//             Sign In
//           </button>
//           <button
//             className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-400 relative overflow-hidden ${
//               !isSignIn 
//                 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-md transform -translate-y-0.5 scale-105' 
//                 : 'text-yellow-50 hover:text-yellow-300'
//             }`}
//             onClick={() => switchForm('signup')}
//           >
//             Sign Up
//           </button>
//         </div>

//         <div className="relative min-h-96 mb-8 transition-all duration-500">
//           <form
//             className={`absolute top-0 left-0 right-0 transition-all duration-600 ${
//               isSignIn ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
//             }`}
//             onSubmit={handleSubmit}
//           >
//             <div className="space-y-6">
//               <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400" placeholder="Email or Username" required />
//               <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400" placeholder="Password" required />
//               <div className="text-right -mt-2 mb-8">
//                 <a href="#" className="text-yellow-400 text-sm font-medium hover:text-yellow-300">
//                   Forgot Password?
//                 </a>
//               </div>
//               <button type="submit" className="w-full py-5 rounded-2xl bg-yellow-400/10 border-2 border-yellow-400 text-yellow-50 font-bold hover:text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600">
//                 Sign In
//               </button>
//             </div>
//           </form>

//           <form
//             className={`absolute top-0 left-0 right-0 transition-all duration-600 ${
//               !isSignIn ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
//             }`}
//             onSubmit={handleSubmit}
//           >
//             <div className="space-y-6">
//               <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400" placeholder="Full Name" required />
//               <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400" placeholder="Email" required />
//               <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400" placeholder="Password" required />
//               <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} className="w-full py-5 px-6 rounded-2xl bg-white/8 backdrop-blur-md border border-yellow-400/20 text-white placeholder-yellow-50/80 focus:outline-none focus:border-yellow-400" placeholder="Confirm Password" required />
//               <button type="submit" className="w-full py-5 rounded-2xl bg-yellow-400/10 border-2 border-yellow-400 text-yellow-50 font-bold hover:text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600">
//                 Sign Up
//               </button>
//             </div>
//           </form>
//         </div>

//         <div className="mt-16">
//           <div className="flex items-center mb-6">
//             <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//             <span className="px-5 text-yellow-50 text-sm uppercase tracking-wide font-light">Or continue with</span>
//             <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//           </div>
//           <div className="flex justify-center gap-4">
//             <button className="w-14 h-14 bg-white/8 border border-yellow-400/20 rounded-full flex items-center justify-center hover:border-yellow-400">
//               {/* Google icon */}
//             </button>
//             <button className="w-14 h-14 bg-white/8 border border-yellow-400/20 rounded-full flex items-center justify-center hover:border-yellow-400">
//               {/* Facebook icon */}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;


// import React, { useState, useEffect } from 'react';
// import './Account.css'; // make sure this file is linked properly

// const Account = () => {
//   const [isSignIn, setIsSignIn] = useState(true);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });

//   useEffect(() => {
//     const container = document.getElementById('particles');
//     if (!container) return;
//     container.innerHTML = '';
//     const particleCount = 15;
//     for (let i = 0; i < particleCount; i++) {
//       const particle = document.createElement('div');
//       particle.className = 'particle';
//       particle.style.left = Math.random() * 100 + '%';
//       particle.style.animationDelay = Math.random() * 8 + 's';
//       particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//       container.appendChild(particle);
//     }
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (isSignIn) {
//       console.log('Sign in:', { email: formData.email, password: formData.password });
//     } else {
//       console.log('Sign up:', formData);
//     }
//   };

//   return (
//     <div className="glamaura-container">
//       <div id="particles" className="particles-bg"></div>

//       <div className="glow-line absolute top-[20%] left-0 w-full h-px"></div>
//       <div className="glow-line absolute top-[60%] right-0 w-4/5 h-px"></div>
//       <div className="glow-line absolute top-[80%] left-0 w-3/5 h-px"></div>

//       <div className="login-container">
//         <div className="text-center mb-10">
//           <h1>GlamAura</h1>
//           <p>Luxury • Fashion • Exclusive</p>
//         </div>

//         {/* Toggle Buttons */}
//         <div className="toggle-section">
//           <button
//             className={isSignIn ? 'active-button' : 'inactive-button'}
//             onClick={() => setIsSignIn(true)}
//           >
//             Sign In
//           </button>
//           <button
//             className={!isSignIn ? 'active-button' : 'inactive-button'}
//             onClick={() => setIsSignIn(false)}
//           >
//             Sign Up
//           </button>
//         </div>

//         {/* Forms */}
//         <div className="glamaura-forms-container">
//           {/* Sign In Form */}
//           <form
//             className={`glamaura-form ${isSignIn ? 'show-form' : 'hide-form'}`}
//             onSubmit={handleSubmit}
//           >
//             <div className="glamaura-form-fields">
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email or Username"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 required
//               />
//               <div className="text-right">
//                 <a href="#" className="forgot-link">Forgot Password?</a>
//               </div>
//               <button type="submit" className="submit-btn">Sign In</button>
//             </div>
//           </form>

//           {/* Sign Up Form */}
//           <form
//             className={`glamaura-form ${!isSignIn ? 'show-form' : 'hide-form'}`}
//             onSubmit={handleSubmit}
//           >
//             <div className="glamaura-form-fields">
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Full Name"
//                 value={formData.fullName}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleInputChange}
//                 required
//               />
//               <button type="submit" className="submit-btn">Sign Up</button>
//             </div>
//           </form>
//         </div>

//         {/* Social Buttons */}
//         <div className="text-center mt-12">
//           <div className="mb-6 flex items-center justify-center gap-2">
//             <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//             <span className="text-sm uppercase text-yellow-50 tracking-wide">Or Continue With</span>
//             <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
//           </div>
//           <div className="flex justify-center gap-4">
//             <button className="social-btn">{/* Google icon */}</button>
//             <button className="social-btn">{/* Facebook icon */}</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;



// import React, { useState, useEffect } from 'react';
// import './Account.css';

// const Account = () => {
//   const [isSignIn, setIsSignIn] = useState(true);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });

//   useEffect(() => {
//     const container = document.getElementById('particles');
//     if (!container) return;
//     container.innerHTML = '';
//     const particleCount = 15;
//     for (let i = 0; i < particleCount; i++) {
//       const particle = document.createElement('div');
//       particle.className = 'particle';
//       particle.style.left = Math.random() * 100 + '%';
//       particle.style.animationDelay = Math.random() * 8 + 's';
//       particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
//       container.appendChild(particle);
//     }
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (isSignIn) {
//       console.log('Sign in:', { email: formData.email, password: formData.password });
//     } else {
//       console.log('Sign up:', formData);
//     }
//   };

//   return (
//     <div className="glamaura-container">
//       <div id="particles" className="particles-bg"></div>

//       <div className="glow-line absolute top-[20%] left-0 w-full h-px"></div>
//       <div className="glow-line absolute top-[60%] right-0 w-4/5 h-px"></div>
//       <div className="glow-line absolute top-[80%] left-0 w-3/5 h-px"></div>

//       <div className="login-container">
//         <div className="text-center mb-10">
//           <h1>GlamAura</h1>
//           <p>Luxury • Fashion • Exclusive</p>
//         </div>

//         {/* Toggle Buttons */}
//         <div className="toggle-section">
//           <button
//             className={isSignIn ? 'active-button' : 'inactive-button'}
//             onClick={() => setIsSignIn(true)}
//           >
//             Sign In
//           </button>
//           <button
//             className={!isSignIn ? 'active-button' : 'inactive-button'}
//             onClick={() => setIsSignIn(false)}
//           >
//             Sign Up
//           </button>
//         </div>

//         {/* Forms */}
//         <div className="glamaura-forms-container">
//           {/* Sign In Form */}
//           <form
//             className={`glamaura-form ${isSignIn ? 'show-form' : 'hide-form'}`}
//             onSubmit={handleSubmit}
//           >
//             <div className="glamaura-form-fields">
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email or Username"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 required
//               />
//               <div className="text-right">
//                 <a href="#" className="forgot-link">Forgot Password?</a>
//               </div>
//               <button type="submit" className="submit-btn">Sign In</button>
//             </div>
//           </form>

//           {/* Sign Up Form */}
//           <form
//             className={`glamaura-form ${!isSignIn ? 'show-form' : 'hide-form'}`}
//             onSubmit={handleSubmit}
//           >
//             <div className="glamaura-form-fields">
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Full Name"
//                 value={formData.fullName}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleInputChange}
//                 required
//               />
//               <button type="submit" className="submit-btn">Sign Up</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;


import React, { useState, useEffect } from 'react';
import './Account.css';

const Account = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    const container = document.getElementById('account-particles');
    if (!container) return;
    container.innerHTML = '';
    const particleCount = 15;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'account-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
      container.appendChild(particle);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignIn) {
      console.log('Sign in:', { email: formData.email, password: formData.password });
    } else {
      console.log('Sign up:', formData);
    }
  };

  return (
    <div className="account-container">
      <div id="account-particles" className="account-particles-bg"></div>

      {/* Glowing lines */}
      <div className="account-glow-line account-glow-top"></div>
      <div className="account-glow-line account-glow-mid"></div>
      <div className="account-glow-line account-glow-bottom"></div>

      <div className="account-form-box">
        <div className="account-header">
          <h1 className="account-title">GlamAura</h1>
          <p className="account-subtitle">Luxury • Fashion • Exclusive</p>
        </div>

        {/* Toggle Buttons */}
        <div className="account-toggle-section">
          <button
            className={`account-toggle-btn ${isSignIn ? 'account-active-btn' : ''}`}
            onClick={() => setIsSignIn(true)}
          >
            Sign In
          </button>
          <button
            className={`account-toggle-btn ${!isSignIn ? 'account-active-btn' : ''}`}
            onClick={() => setIsSignIn(false)}
          >
            Sign Up
          </button>
        </div>

        {/* Forms */}
        <div className="account-form-body">
          {/* Sign In Form */}
          <form
            className={`account-form ${isSignIn ? 'account-show-form' : 'account-hide-form'}`}
            onSubmit={handleSubmit}
          >
            <div className="account-form-fields">
              <input
                type="email"
                name="email"
                placeholder="Email or Username"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <div className="account-forgot-wrap">
                <a href="#" className="account-forgot-link">Forgot Password?</a>
              </div>
              <button type="submit" className="account-submit-btn">Sign In</button>
            </div>
          </form>

          {/* Sign Up Form */}
          <form
            className={`account-form ${!isSignIn ? 'account-show-form' : 'account-hide-form'}`}
            onSubmit={handleSubmit}
          >
            <div className="account-form-fields">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
              />
              <button type="submit" className="account-submit-btn">Sign Up</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Account;
