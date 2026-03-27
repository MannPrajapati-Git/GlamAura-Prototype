// LookLenceBanner.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LookLenceBanner.css";

const cardsData = [
  {
    icon: "👤",
    title: "Body Shape Analyzer",
    description: "Discover your unique body proportions for perfect fits",
    delay: 100,
  },
  {
    icon: "🎨",
    title: "Skintone Detector",
    description: "Find your perfect color palette that complements you",
    delay: 300,
  },
  {
    icon: "👗",
    title: "Style Matcher",
    description: "Curated outfits based on your personal style profile",
    delay: 500,
  },
  {
    icon: "👤",
    title: "FaceShape Finder",
    description:
      "Use your camera to instantly detect your face shape and unlock personalized styling tips made just for you.",
    delay: 700,
  },
];

const LookLenceBanner = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const animateElementsInView = () => {
      document.querySelectorAll(".card").forEach((card) => {
        const rect = card.getBoundingClientRect();
        const delay = parseInt(card.getAttribute("data-delay")) || 0;
        if (rect.top <= window.innerHeight * 0.9) {
          setTimeout(() => card.classList.add("visible"), delay);
        }
      });

      document.querySelectorAll(".fade-in-up").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const delay = parseInt(el.getAttribute("data-delay")) || 0;
        if (rect.top <= window.innerHeight * 0.9) {
          setTimeout(() => el.classList.add("visible"), delay);
        }
      });
    };

    animateElementsInView();
    window.addEventListener("scroll", animateElementsInView);
    return () => window.removeEventListener("scroll", animateElementsInView);
  }, []);

  const handleExploreClick = () => {
    navigate("/looklence"); // 👈 ye hi navigation ka kaam karega
  };

  return (
    <div className="hero-container flex flex-wrap md:flex-nowrap">
      <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl card-grid">
          {cardsData.map((card, idx) => (
            <div className="card" data-delay={card.delay} key={idx}>
              <div className="p-6 flex flex-col items-center text-center">
                <div className="card-icon mb-4">{card.icon}</div>
                <h3 className="text-lg font-semibold mb-2 gold-text">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-300">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center relative z-10">
        <div className="max-w-lg">
          <div className="mb-2 fade-in-up" data-delay="100">
            <div className="inline-flex items-center">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-yellow-400 mr-3"></span>
              <span className="text-sm uppercase tracking-widest text-yellow-400">
                GlamAura Technology
              </span>
            </div>
          </div>
          <div className="mb-8 fade-in-up" data-delay="300">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 shimmer-text leading-tight">
              <span className="text-white">LookLence</span>: Decode Your Style
              DNA
            </h1>
          </div>
          <div className="mb-10 fade-in-up" data-delay="500">
            <p className="text-lg text-gray-300 leading-relaxed">
              Unleash the power of AI fashion tools that understand your body,
              your skin, and your personal aesthetic. GlamAura's LookLence makes
              personalized styling effortless with cutting-edge technology.
            </p>
          </div>
          {/* <div className="fade-in-up" data-delay="700">
            <button
              onClick={handleExploreClick}
              className="cta-button px-8 py-4 rounded-full text-black font-semibold text-lg flex items-center"
            >
              Explore LookLence
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div> */}
          <div className="fade-in-up" data-delay="700">
            <button
              onClick={handleExploreClick}
              className="cta-button px-10 py-4 rounded-full text-black font-bold text-lg flex items-center min-w-[220px]"
            >
              Explore LookLence
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 ml-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
          <div className="mt-12 fade-in-up" data-delay="900">
            <span className="text-sm text-yellow-400 font-medium">
              A GlamAura Technology
            </span>
          </div>
        </div>
      </div>

      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-400 opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-300 opacity-5 rounded-full blur-3xl"></div>
    </div>
  );
};

export default LookLenceBanner;

// LookLenceBanner.jsx
// import React, { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './LookLenceBanner.css';

// const cardsData = [
//   {
//     icon: '👤',
//     title: 'Body Shape Analyzer',
//     description: 'Discover your unique body proportions for perfect fits',
//     delay: 100,
//   },
//   {
//     icon: '🎨',
//     title: 'Skintone Detector',
//     description: 'Find your perfect color palette that complements you',
//     delay: 300,
//   },
//   {
//     icon: '👗',
//     title: 'Style Matcher',
//     description: 'Curated outfits based on your personal style profile',
//     delay: 500,
//   },
//   {
//     icon: '💍',
//     title: 'Accessory Guide',
//     description: 'Perfect jewelry and accessories for every occasion',
//     delay: 700,
//   },
// ];

// const LookLenceBanner = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const animateElementsInView = () => {
//       document.querySelectorAll('.card').forEach((card) => {
//         const rect = card.getBoundingClientRect();
//         const delay = parseInt(card.getAttribute('data-delay')) || 0;
//         if (rect.top <= window.innerHeight * 0.9) {
//           setTimeout(() => card.classList.add('visible'), delay);
//         }
//       });

//       document.querySelectorAll('.fade-in-up').forEach((el) => {
//         const rect = el.getBoundingClientRect();
//         const delay = parseInt(el.getAttribute('data-delay')) || 0;
//         if (rect.top <= window.innerHeight * 0.9) {
//           setTimeout(() => el.classList.add('visible'), delay);
//         }
//       });
//     };

//     animateElementsInView();
//     window.addEventListener('scroll', animateElementsInView);
//     return () => window.removeEventListener('scroll', animateElementsInView);
//   }, []);

//   const handleExploreClick = () => {
//     navigate('/looklence');
//   };

//   return (
//     <div className="hero-container flex flex-wrap md:flex-nowrap">
//       <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center relative z-10">
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl card-grid">
//           {cardsData.map((card, idx) => (
//             <div className="card" data-delay={card.delay} key={idx}>
//               <div className="p-6 flex flex-col items-center text-center">
//                 <div className="card-icon mb-4">{card.icon}</div>
//                 <h3 className="text-lg font-semibold mb-2 gold-text">{card.title}</h3>
//                 <p className="text-sm text-gray-300">{card.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center relative z-10">
//         <div className="max-w-lg">
//           <div className="mb-2 fade-in-up" data-delay="100">
//             <div className="inline-flex items-center">
//               <span className="h-px w-8 bg-gradient-to-r from-transparent to-yellow-400 mr-3"></span>
//               <span className="text-sm uppercase tracking-widest text-yellow-400">GlamAura Technology</span>
//             </div>
//           </div>
//           <div className="mb-8 fade-in-up" data-delay="300">
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 looklence-title leading-tight">
//               <span className="text-white">LookLence</span>: Decode Your Style DNA
//             </h1>
//           </div>
//           <div className="mb-10 fade-in-up" data-delay="500">
//             <p className="text-lg text-gray-300 leading-relaxed">
//               Unleash the power of AI fashion tools that understand your body, your skin, and your personal aesthetic. GlamAura's LookLence makes personalized styling effortless with cutting-edge technology.
//             </p>
//           </div>
//           <div className="fade-in-up" data-delay="700">
//             <button
//               onClick={handleExploreClick}
//               className="cta-button px-8 py-4 rounded-full text-black font-semibold text-lg flex items-center"
//             >
//               Explore LookLence
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path
//                   fillRule="evenodd"
//                   d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//             </button>
//           </div>
//           <div className="mt-12 fade-in-up" data-delay="900">
//             <span className="text-sm text-yellow-400 font-medium">A GlamAura Technology</span>
//           </div>
//         </div>
//       </div>

//       <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-400 opacity-5 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-300 opacity-5 rounded-full blur-3xl"></div>
//     </div>
//   );
// };

// export default LookLenceBanner;
