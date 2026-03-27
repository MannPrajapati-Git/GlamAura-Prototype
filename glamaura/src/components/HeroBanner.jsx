// import React from 'react';
// import './HeroBanner.css'; // if you want to keep CSS in a separate file, optional

// const HeroBanner = () => {
//   return (
//     <div className="relative min-h-screen bg-black text-white flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-20 overflow-hidden">
//       {/* Left Text Section */}
//       <div className="w-full md:w-1/2 space-y-6 z-10">
//         <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight opacity-0 animate-fade-in-left delay-200">
//           <span className="shimmer-text block">Redefine Your Style</span>
//           <span className="text-white block">With <span className="shimmer-text">AI-Powered</span></span>
//           <span className="text-white block">Fashion Tech</span>
//         </h1>

//         <p className="font-body text-gray-300 text-lg md:text-xl max-w-lg opacity-0 animate-fade-in-left delay-300">
//           Experience the perfect blend of cutting-edge technology and timeless elegance. GlamAura transforms how you discover, experience, and wear fashion.
//         </p>

//         <div className="pt-4 opacity-0 animate-fade-in-left delay-400">
//           <a
//             href="/form"
//             className="cta-button inline-block bg-glam-gold text-black font-body font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-glam-gold-light hover:shadow-[0_0_20px_rgba(250,204,21,0.6)] transform hover:scale-105"
//           >
//             Discover Your Style
//           </a>
//         </div>
//       </div>

//       {/* Right Logo Animation */}
//       <div className="w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0 opacity-0 animate-bounce-in delay-500">
//         <div className="logo-container w-64 h-64 md:w-80 md:h-80 bg-black rounded-lg p-6 flex items-center justify-center gold-border">
//           <div className="relative">
//             {/* SVG Logo */}
//             <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
//               <defs>
//                 <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//                   <stop offset="0%" stopColor="#FACC15" />
//                   <stop offset="50%" stopColor="#FEF3C7" />
//                   <stop offset="100%" stopColor="#F59E0B" />
//                 </linearGradient>
//               </defs>
//               <circle cx="100" cy="100" r="90" fill="none" stroke="url(#goldGradient)" strokeWidth="2" />
//               <circle cx="100" cy="100" r="70" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" />
//               <path d="M50,100 C50,72 72,50 100,50 C128,50 150,72 150,100 C150,128 128,150 100,150 C72,150 50,128 50,100 Z" fill="none" stroke="url(#goldGradient)" strokeWidth="2" />
//               <path d="M65,100 A35,35 0 1,1 135,100 A35,35 0 1,1 65,100" fill="url(#goldGradient)" opacity="0.3" />
//               <text x="100" y="105" fontFamily="'Playfair Display', serif" fontSize="18" fontWeight="bold" textAnchor="middle" fill="url(#goldGradient)">GlamAura</text>
//             </svg>

//             {/* Particle animation (optional or can move to SVG defs) */}
//           </div>
//         </div>
//       </div>

//       {/* Background glow circles */}
//       <div className="absolute top-10 left-10 w-32 h-32 bg-glam-gold opacity-5 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-10 right-10 w-40 h-40 bg-glam-gold opacity-5 rounded-full blur-3xl"></div>
//     </div>
//   );
// };

// export default HeroBanner;


import React from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-20 overflow-hidden">
      {/* Left Text Section */}
     {/* Left Text Section */}
<div className="w-full md:w-1/2 space-y-6 z-10 text-start md:text-left mx-auto">
  <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-snug opacity-0 animate-fade-in-left delay-200">
    <span className="shimmer-text block">Uncover Your</span>
    <span className="shimmer-text block">Signature Look</span>
    <span className="text-white block">
      with <span className="shimmer-text">AI Styling</span>
    </span>
  </h1>

  <p className="font-body text-gray-300 text-lg md:text-xl max-w-[580px] opacity-0 animate-fade-in-left delay-300">
    GlamAura’s smart styling engine understands your taste and preferences.
    Just answer a few simple questions, and get outfit suggestions crafted just for you.
    Discover fashion that truly fits your personality, mood, and lifestyle.
  </p>

  <div className="pt-4 opacity-0 animate-fade-in-left delay-400">
    <a
      href="/FitFinder"
      className="cta-button inline-block bg-glam-gold text-black font-body font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-glam-gold-light hover:shadow-[0_0_20px_rgba(250,204,21,0.6)] transform hover:scale-105"
    >
     <b>Discover Your Style</b> 
    </a>
  </div>
</div>


      {/* Right Side: Landscape Video */}
<div className="w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0 opacity-0 animate-bounce-in delay-500">
  <div className="w-[480px] h-[270px] md:w-[640px] md:h-[360px] rounded-xl overflow-hidden border-2 border-glam-gold bg-black shadow-lg">
    <video
      className="w-full h-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      src="GA_PROMO.mp4" // TEMP — replace this with your actual brand video link
    />
  </div>
</div>


      {/* Background glow circles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-glam-gold opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-glam-gold opacity-5 rounded-full blur-3xl"></div>
    </div>
  );
};

export default HeroBanner;
