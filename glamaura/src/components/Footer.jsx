// // // import React from 'react';
// // // import { Link } from 'react-router-dom';
// // // import './Footer.css';

// // // const Footer = () => {
// // //   return (
// // //     <footer className="footer-container text-white relative overflow-hidden">
// // //       {/* Decorative glowing background */}
// // //       <div className="footer-glow-circle top-0 left-0"></div>
// // //       <div className="footer-glow-circle bottom-0 right-0"></div>

// // //       <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 z-10 relative">
// // //         {/* Logo & About */}
// // //         <div>
// // //           <h1 className="footer-logo text-2xl font-bold shimmer-text">GlamAura</h1>
// // //           <p className="text-gray-400 mt-2 text-sm">Personalized AI styling to elevate your fashion journey.</p>
// // //         </div>

// // //         {/* Quick Links */}
// // //         <div>
// // //           <h2 className="footer-heading">Quick Links</h2>
// // //           <ul className="space-y-2 text-sm text-gray-300">
// // //             <li><Link to="/" className="footer-link">Home</Link></li>
// // //             <li><Link to="/looklence" className="footer-link">LookLence</Link></li>
// // //             <li><Link to="/reviews" className="footer-link">Reviews</Link></li>
// // //             <li><Link to="/contact" className="footer-link">Contact</Link></li>
// // //           </ul>
// // //         </div>

// // //         {/* Support */}
// // //         <div>
// // //           <h2 className="footer-heading">Support</h2>
// // //           <ul className="space-y-2 text-sm text-gray-300">
// // //             <li><a href="#" className="footer-link">FAQ</a></li>
// // //             <li><a href="#" className="footer-link">Privacy Policy</a></li>
// // //             <li><a href="#" className="footer-link">Terms & Conditions</a></li>
// // //           </ul>
// // //         </div>

// // //         {/* Socials */}
// // //         <div>
// // //           <h2 className="footer-heading">Follow Us</h2>
// // //           <div className="flex gap-4 mt-3">
// // //             <a href="#" className="footer-icon"><i className="fab fa-instagram"></i></a>
// // //             <a href="#" className="footer-icon"><i className="fab fa-twitter"></i></a>
// // //             <a href="#" className="footer-icon"><i className="fab fa-youtube"></i></a>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Bottom Copyright */}
// // //       <div className="text-center text-sm text-gray-500 mt-6 pb-4 relative z-10">
// // //         © {new Date().getFullYear()} GlamAura. All Rights Reserved.
// // //       </div>
// // //     </footer>
// // //   );
// // // };

// // // export default Footer;


// // import React, { useEffect } from 'react';
// // import './Footer.css';
// // import { Link } from 'react-router-dom';

// // const Footer = () => {
// //   useEffect(() => {
// //     const observer = new IntersectionObserver(
// //       entries => {
// //         entries.forEach(entry => {
// //           if (entry.isIntersecting) {
// //             entry.target.classList.add('footer-fade-in');
// //             observer.unobserve(entry.target);
// //           }
// //         });
// //       },
// //       { threshold: 0.1 }
// //     );

// //     document.querySelectorAll('.footer-section').forEach(el => observer.observe(el));
// //   }, []);

// //   return (
// //     <footer className="footer-container text-white px-6 py-10">
// //       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
// //         {/* Logo and About */}
// //         <div className="footer-section">
// //           <h2 className="footer-logo shimmer-text">GlamAura</h2>
// //           <p className="text-sm text-gray-400 mt-2">
// //             Personalized fashion powered by AI. Elevate your style with GlamAura.
// //           </p>
// //         </div>

// //         {/* Quick Links */}
// //         <div className="footer-section">
// //           <h3 className="footer-title">Quick Links</h3>
// //           <ul className="space-y-2 text-sm text-gray-300">
// //             <li><Link to="/" className="footer-link">Home</Link></li>
// //             <li><Link to="/looklence" className="footer-link">LookLence</Link></li>
// //             <li><Link to="/reviews" className="footer-link">Reviews</Link></li>
// //             <li><Link to="/contact" className="footer-link">Contact</Link></li>
// //           </ul>
// //         </div>

// //         {/* Support */}
// //         <div className="footer-section">
// //           <h3 className="footer-title">Support</h3>
// //           <ul className="space-y-2 text-sm text-gray-300">
// //             <li><a href="#" className="footer-link">Privacy Policy</a></li>
// //             <li><a href="#" className="footer-link">Terms & Conditions</a></li>
// //             <li><a href="#" className="footer-link">Help & FAQ</a></li>
// //           </ul>
// //         </div>

// //         {/* Socials */}
// //         <div className="footer-section">
// //           <h3 className="footer-title">Connect</h3>
// //           <div className="flex gap-4 mt-3">
// //             <a href="#" className="footer-icon"><i className="fab fa-instagram"></i></a>
// //             <a href="#" className="footer-icon"><i className="fab fa-twitter"></i></a>
// //             <a href="#" className="footer-icon"><i className="fab fa-youtube"></i></a>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Bottom Text */}
// //       <div className="mt-8 text-center text-sm text-gray-500 footer-section">
// //         © {new Date().getFullYear()} GlamAura. All rights reserved.
// //       </div>
// //     </footer>
// //   );
// // };

// // export default Footer;


// import React, { useEffect } from 'react';
// import './Footer.css';
// import { Link, useNavigate } from 'react-router-dom';

// const Footer = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       entries => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('footer-fade-in');
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     document.querySelectorAll('.footer-section').forEach(el => observer.observe(el));
//   }, []);

//   return (
//     <footer className="footer-container text-white px-6 py-10 bg-black">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
//         {/* Left: Logo & Tagline */}
//         <div className="footer-section">
//           <h2 className="footer-logo shimmer-text text-2xl font-bold">GlamAura</h2>
//           <p className="text-sm text-gray-400 mt-2">
//             Elevate Your Style with AI
//           </p>
//         </div>

//         {/* Right: Links & Review Button */}
//         <div className="footer-section text-right">
//           <h3 className="footer-title mb-2">Pages</h3>
//           <ul className="space-y-2 text-sm text-gray-300 mb-4">
//             <li><Link to="/" className="footer-link">Home</Link></li>
//             <li><Link to="/looklence" className="footer-link">LookLence</Link></li>
//             <li><Link to="/contact" className="footer-link">Contact</Link></li>
//           </ul>
//           <button
//             onClick={() => navigate('/reviews')}
//             className="bg-yellow-400 text-black font-semibold py-2 px-5 rounded-full text-sm hover:bg-yellow-300 transition"
//           >
//             Read Reviews
//           </button>
//         </div>
//       </div>

//       {/* Bottom Text */}
//       <div className="mt-8 text-center text-sm text-gray-500 footer-section">
//         © {new Date().getFullYear()} GlamAura. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// import React, { useEffect } from 'react';
// import './Footer.css';
// import { Link, useNavigate } from 'react-router-dom';

// const Footer = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       entries => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('footer-fade-in');
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     document.querySelectorAll('.footer-section').forEach(el => observer.observe(el));
//   }, []);

//   return (
//     <footer className="footer-container text-white px-6 py-10 bg-black">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-center md:text-left">
        
//         {/* Left: Logo & Tagline */}
//         <div className="footer-section text-center md:text-left">
//           <h2 className="footer-logo shimmer-text text-2xl font-bold">GlamAura</h2>
//           <p className="text-sm text-gray-400 mt-2">
//             Elevate Your Style with AI
//           </p>
//         </div>

//         {/* Center: Page Links */}
//         <div className="footer-section text-center">
//           <h3 className="footer-title mb-2">Pages</h3>
//           <ul className="space-y-2 text-sm text-gray-300">
//             <li><Link to="/" className="footer-link">Home</Link></li>
//             <li><Link to="/fitfinder" className="footer-link">FitFinder</Link></li>
//             <li><Link to="/looklence" className="footer-link">LookLence</Link></li>
//             <li><Link to="/contact" className="footer-link">Contact</Link></li>
//           </ul>
//         </div>

//         {/* Right: Reviews Button */}
//         <div className="footer-section text-center md:text-right">
//           <h3 className="footer-title mb-2">Explore</h3>
//           <button
//             onClick={() => navigate('/reviews')}
//             className="bg-yellow-400 text-black font-semibold py-3 px-5 rounded-md text-sm hover:bg-yellow-300 transition"
//           >
//             Read Reviews
//           </button>
//         </div>
//       </div>

//       {/* Bottom Text */}
//       <div className="mt-8 text-center text-sm text-gray-500 footer-section">
//         © {new Date().getFullYear()} GlamAura. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React, { useEffect } from 'react';
import './Footer.css';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('footer-fade-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.footer-section').forEach(el => observer.observe(el));
  }, []);

  return (
    <footer className="footer-container text-white px-6 py-10 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-center md:text-left">
        
        {/* Left: Logo & Tagline */}
        <div className="footer-section text-center md:text-left">
          <h2 className="footer-logo shimmer-text text-2xl font-bold">GlamAura</h2>
          <p className="text-sm text-gray-400 mt-2">
            Elevate Your Style with AI
          </p>
        </div>

        {/* Center: Page Links */}
        <div className="footer-section text-center">
          <h3 className="footer-title mb-2">Pages</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {/* <li><Link to="/home" className="footer-link">Home</Link></li> */}
            <li><Link to="/fitfinder" className="footer-link">FitFinder</Link></li>
            <li><Link to="/looklence" className="footer-link">LookLence</Link></li>
            <li><Link to="/contactus" className="footer-link">Contact</Link></li>
          </ul>
        </div>

        {/* Right: Reviews Button */}
        <div className="footer-section text-center md:text-right">
          <h3 className="footer-title mb-2">Explore</h3>
          <button
            onClick={() => navigate('/reviews')}
            className="bg-yellow-400 text-black font-semibold py-3 px-5 rounded-md text-sm hover:bg-yellow-300 transition cursor-pointer"
          >
            Read Reviews
          </button>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-8 text-center text-sm text-gray-500 footer-section">
        © {new Date().getFullYear()} GlamAura. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
