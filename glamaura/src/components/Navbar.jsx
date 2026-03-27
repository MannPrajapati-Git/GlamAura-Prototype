// // import { useState } from "react";
// // import { Link } from "react-router-dom";
// // import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

// // function Navbar() {
// //   const [isOpen, setIsOpen] = useState(false);

// //   const navLinks = [
// //     { name: "Home", path: "/" },
// //     { name: "FitFinder", path: "/fitfinder" },
// //     { name: "GlamStore", path: "/glamstore" },
// //     { name: "AuraMatch", path: "/auramatch" },
// //     { name: "Meet the Makers", path: "/about" },
// //     { name: "Let's Connect", path: "/contact" },
// //     { name: "Chatroom", path: "/chatroom" },
// //   ];

// //   return (
// //     <nav className="bg-black text-yellow-400 sticky top-0 z-50 shadow-xl">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex justify-between items-center h-16">
// //           {/* Logo / Brand Name */}
// //           <div className="text-2xl font-extrabold tracking-wide glow-text">
// //             Glam<span className="text-yellow-500">Aura</span>
// //           </div>

// //           {/* Desktop Menu */}
// //           <div className="hidden md:flex space-x-6 text-lg">
// //             {navLinks.map((link) => (
// //               <Link
// //                 key={link.name}
// //                 to={link.path}
// //                 className="transition-all duration-300 hover:text-yellow-300 hover:underline underline-offset-8"
// //               >
// //                 {link.name}
// //               </Link>
// //             ))}
// //           </div>

// //           {/* Mobile Menu Toggle */}
// //           <div className="md:hidden">
// //             <button
// //               onClick={() => setIsOpen(!isOpen)}
// //               className="focus:outline-none"
// //             >
// //               {isOpen ? (
// //                 <XMarkIcon className="h-6 w-6 text-yellow-400" />
// //               ) : (
// //                 <Bars3Icon className="h-6 w-6 text-yellow-400" />
// //               )}
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Mobile Dropdown */}
// //       {isOpen && (
// //         <div className="md:hidden px-4 pb-4 space-y-3 bg-black text-yellow-400">
// //           {navLinks.map((link) => (
// //             <Link
// //               key={link.name}
// //               to={link.path}
// //               className="block transition-all duration-300 hover:text-yellow-300 hover:pl-2"
// //               onClick={() => setIsOpen(false)}
// //             >
// //               {link.name}
// //             </Link>
// //           ))}
// //         </div>
// //       )}
// //     </nav>
// //   );
// // }

// // export default Navbar;


// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { name: "Home", path: "/home" },
//     { name: "FitFinder", path: "/fitfinder" },
//     { name: "GlamStore", path: "/glamstore" },
//     { name: "AuraMatch", path: "/auramatch" },
//     { name: "Meet the Makers", path: "/meet" },
//     { name: "Let's Connect", path: "/contact" },
//     { name: "Chatroom", path: "/chatroom", special: true },
//   ];

//   return (
//     <nav className="fixed top-0 w-full z-50 bg-black bg-opacity-90 backdrop-blur-md shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo */}
//           <div className="flex-shrink-0">
//             <Link to="/" className="text-2xl font-extrabold logo-text">
//               GlamAura
//             </Link>
//           </div>

//           {/* Desktop nav */}
//           <div className="hidden md:flex space-x-6 items-center">
//             {navLinks.map((link) =>
//               link.special ? (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   className="px-4 py-2 rounded-full bg-yellow-400 text-black font-semibold shadow-md transition-all duration-300 hover:shadow-yellow-400/70 hover:bg-yellow-300"
//                 >
//                   {link.name}
//                 </Link>
//               ) : (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   className="relative text-yellow-300 hover:text-yellow-400 font-medium transition duration-300 nav-link"
//                 >
//                   {link.name}
//                   <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
//                 </Link>
//               )
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-yellow-400 focus:outline-none"
//             >
//               {isOpen ? (
//                 <svg
//                   className="w-6 h-6"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               ) : (
//                 <svg
//                   className="w-6 h-6"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M4 6h16M4 12h16M4 18h16"
//                   />
//                 </svg>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile menu */}
//       {isOpen && (
//         <div className="md:hidden bg-black bg-opacity-95 backdrop-blur-lg px-4 pt-4 pb-6 space-y-3">
//           {navLinks.map((link) =>
//             link.special ? (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className="block px-4 py-2 rounded-full bg-yellow-400 text-black font-semibold shadow-md text-center"
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             ) : (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className="block text-yellow-300 hover:text-yellow-400 px-4 py-2 font-medium transition"
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             )
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="fixed top-0 w-full z-50 bg-black bg-opacity-90 backdrop-blur-md shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo */}
//           <Link to="/" className="logo-text">GlamAura</Link>

//           {/* Desktop Links */}
//           <div className="hidden md:flex space-x-6 items-center">
//             <Link to="/home" className="nav-link">Home</Link>
//             <Link to="/fitfinder" className="nav-link">FitFinder</Link>
//             <Link to="/glamstore" className="nav-link">GlamStore</Link>
//             <Link to="/auramatch" className="nav-link">AuraMatch</Link>
//             <Link to="/aboutus" className="nav-link">Meet the Makers</Link>
//             <Link to="/contact" className="nav-link">Let's Connect</Link>
//             <Link to="/chatroom" className="gold-glow">Chatroom</Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-glam-gold focus:outline-none"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 {isOpen ? (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 ) : (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 )}
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-black bg-opacity-95 p-4 space-y-2">
//           <Link to="/home" className="block nav-link">Home</Link>
//           <Link to="/fitfinder" className="block nav-link">FitFinder</Link>
//           <Link to="/glamstore" className="block nav-link">GlamStore</Link>
//           <Link to="/auramatch" className="block nav-link">AuraMatch</Link>
//           <Link to="/aboutus" className="block nav-link">Meet the Makers</Link>
//           <Link to="/contact" className="block nav-link">Let's Connect</Link>
//           <Link to="/chatroom" className="block gold-glow text-center">Chatroom</Link>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const location = useLocation();

//   // Close mobile menu when route changes
//   React.useEffect(() => {
//     setIsOpen(false);
//   }, [location.pathname]);

//   return (
//     <nav className="fixed top-0 w-full z-50 bg-black bg-opacity-90 backdrop-blur-md shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo */}
//           <Link to="/" className="logo-text text-2xl font-bold">GlamAura</Link>

//           {/* Desktop Links */}
//           <div className="hidden md:flex space-x-6 items-center">
//             <Link to="/home" className="nav-link">Home</Link>
//             <Link to="/fitfinder" className="nav-link">FitFinder</Link>
//             <Link to="/looklence" className="nav-link">LookLence</Link>
//             <Link to="/reviews" className="nav-link">Reviews</Link>
//             <Link to="/contactus" className="nav-link">ContactUs</Link>
//             <Link to="/login" className="gold-glow">Login</Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-glam-gold focus:outline-none"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 {isOpen ? (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 ) : (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 )}
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-black bg-opacity-95 p-4 space-y-2">
//           <Link to="/home" className="block nav-link">Home</Link>
//           <Link to="/fitfinder" className="block nav-link">FitFinder</Link>
//           <Link to="/looklence" className="block nav-link">Looklence</Link>
//           <Link to="/reviews" className="block nav-link">Reviews</Link>
//           <Link to="/login" className="block gold-glow text-center">Login</Link>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;



import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black bg-opacity-90 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="logo-text text-2xl font-bold"> GlamAura</Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/home" className="nav-link">Home</Link>
            <Link to="/fitfinder" className="nav-link">FitFinder</Link>
            <Link to="/looklence" className="nav-link">LookLence</Link>
            <Link to="/reviews" className="nav-link">Reviews</Link>
            <Link to="/contactus" className="nav-link">ContactUs</Link>
            <Link to="/login" className="gold-glow">Login</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-glam-gold focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black bg-opacity-95 p-4 space-y-2">
          <Link to="/home" className="block nav-link">Home</Link>
          <Link to="/fitfinder" className="block nav-link">FitFinder</Link>
          <Link to="/looklence" className="block nav-link">Looklence</Link>
          <Link to="/reviews" className="block nav-link">Reviews</Link>
          <Link to="/contactus" className="block nav-link">ContactUs</Link> {/* 👈 Added this */}
          <Link to="/login" className="block gold-glow text-center">Login</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

